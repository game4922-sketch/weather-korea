"""Operational server-side GDPS chart generation. Run at repository root."""
import datetime as dt,sys,json,os,concurrent.futures as cf,time,subprocess,re
from pathlib import Path
import numpy as np,eccodes as ec
from PIL import Image
root=Path(__file__).resolve().parent
site=root/'site'
if not site.is_dir():site=root
cache=Path('.charts');cache.mkdir(exist_ok=True)
now=dt.datetime.now(dt.timezone.utc)
t=now-dt.timedelta(hours=5,minutes=30)
run=sys.argv[1] if len(sys.argv)>1 else t.replace(hour=t.hour//12*12).strftime('%Y%m%d%H')
assert re.fullmatch(r'\d{8}(00|12)',run)
stations=[('계룡','Gyeryong',36.3,127.21)]
levels=[250,275,300,350,400,450,500,550,600,650,700,750,800,850,875,900,925,950,970,985,1000]
surface='AirTemp_AGL-2m DewPoint_AGL-2m Pressure_Sfc Pressure_MSL WindU_AGL-10m WindV_AGL-10m WindGust_AGL-10m'.split()
upper=[f'{k}_IsbL-{p:04}' for p in levels for k in ['AirTemp','WindU','WindV','DewPointDepression']]
maps=['Pressure_MSL']+[k+'-Accum3h_Sfc' for k in ['Precip','Snow','Rain','IcePellets','FreezingRain']]
wtlevels=[700,500,300,1000,925,850]
wtkeys={f'{k}_IsbL-{l:04}':(l,k) for k in ['AirTemp','WindU','WindV','DewPointDepression','GeopotentialHeight'] for l in wtlevels}
high=[100,150,175,200,225]
extraUpper={f'{k}_IsbL-{l:04}' for l in high+levels for k in (['AirTemp','WindU','WindV','DewPointDepression','GeopotentialHeight'] if l in high else ['GeopotentialHeight'])}
def fields(h):
 ks=set()
 if h<=48:
  ks.update(surface+['TotalCloudCover_Sfc','RelativeHumidity_AGL-2m','PlanetaryBoundaryLayerHeight_Sfc','SnowDepth_Sfc'])
  if h:ks.update(k+'-Accum1h_Sfc' for k in ['Precip','Snow','Rain','IcePellets','FreezingRain'])
 if h%6==0 or h<=84 and h%3==0:
  ks.update(surface+upper);ks.update(extraUpper)
  if h:
   ks.add('ConvectivePrecip-Accum_Sfc')
   for n in (3,6):
    if (n==3 and h<=84) or (n==6 and h%6==0):ks.update(f'{v}-Accum{n}h_Sfc' for v in ('Precip','Snow'))
 if 6<=h<=87 and h%3==0:ks.update(maps)
 if h<=84 and h%3==0:ks.update(wtkeys)
 return sorted(ks)
pointkeys=set(surface+upper+[f'Precip-Accum{n}h_Sfc' for n in [1,3,6]]+[f'Snow-Accum{n}h_Sfc' for n in [1,3,6]])
extras=set('TotalCloudCover_Sfc RelativeHumidity_AGL-2m PlanetaryBoundaryLayerHeight_Sfc SnowDepth_Sfc Rain-Accum1h_Sfc IcePellets-Accum1h_Sfc FreezingRain-Accum1h_Sfc ConvectivePrecip-Accum_Sfc'.split())
def needed(h,k):
 if k in extras or k in extraUpper:return True
 return k in pointkeys and (not '-Accum' in k or int(k.split('Accum')[1][0])==(1 if h%3 else 3 if h<=84 else 6) or ('1h_' in k and h<=48) or ('6h_' in k and h%6==0))
def pointdir():
 return cache/run/'points'
def tiledata():
 dest=pointdir();dest.mkdir(parents=True,exist_ok=True)
 cols=[];rows=[]
 for h in range(241):
  keys=[k for k in fields(h) if needed(h,k)]
  if not keys:continue
  with np.load(cache/f'p{run}-{h}.npz') as src:
   for k in keys:
    cols.append(src[k]);rows.append([h,k])
 data=np.stack(cols,axis=-1).astype('<f4')
 for i in range(0,80,4):
  for j in range(0,80,4):
   data[i:i+4,j:j+4].tofile(dest/f'{i}-{j}.bin')
 (dest/'meta.json').write_text(json.dumps(dict(run=run,rows=rows,levels=levels,high=high),separators=(',',':')))
import threading,requests
client=threading.local()
class DownloadError(RuntimeError):pass

def fetch(task,attempts=7,offset=0):
 h,k=task
 nm=f'{run[:8]}T{run[8:]}Z_MSC_GDPS_{k}_LatLon0.15_PT{h:03}H.grib2'
 dst=cache/nm
 if dst.exists():return dst
 if not hasattr(client,'session'):client.session=requests.Session()
 for attempt in range(offset,offset+attempts):
  old=now.strftime('%Y%m%d')!=run[:8]
  base=['https://dd.weather.gc.ca/today',f'https://hpfx.collab.science.gc.ca/{run[:8]}/WXO-DD'][(attempt+int(old))%2]
  url=f'{base}/model_gdps/15km/{run[8:]}/{h:03}/{nm}'
  tmp=dst.with_suffix('.part')
  start=time.monotonic()
  try:
   with client.session.get(url,timeout=(15,60)) as response:
    raw=response.content
    if response.status_code==200 and raw.startswith(b'GRIB') and raw.endswith(b'7777'):
     tmp.write_bytes(raw)
     tmp.replace(dst)
     return dst
    reason=f'HTTP {response.status_code} bytes={len(raw)} type={response.headers.get("Content-Type")} GRIB={raw.startswith(b"GRIB")} end={raw.endswith(b"7777")}'
  except requests.RequestException as exc:
   reason=f'{type(exc).__name__}: {str(exc)[:350]}'
  print(f'GDPS {nm} server={base} attempt={attempt+1}/7 elapsed={time.monotonic()-start:.1f}s {reason}',flush=True)
  if attempt+1<offset+attempts:time.sleep([1,2,4,8,18,40][attempt])
 raise DownloadError(nm)

def fetch_batch(pool,tasks):
 # Keep successful files on disk until the full forecast hour is available.
 paths={}
 pending=list(tasks)
 for offset,count in [(0,3),(3,4)]:
  missing=[]
  if offset:
   print(f'Retrying {len(pending)} missing files only',flush=True)
   time.sleep(4)
  jobs={pool.submit(fetch,task,count,offset):task for task in pending}
  for job in cf.as_completed(jobs):
   try:paths[jobs[job]]=job.result()
   except DownloadError:
    missing.append(jobs[job])
    if len(missing)>=5:
     for other in jobs:other.cancel()
     break
  if not missing:return [paths[task] for task in tasks]
  if len(missing)>=5:raise DownloadError(f'At least five unresolved files: {missing[:5]}')
  pending=missing
 raise DownloadError(f'Files still unavailable: {pending}')

def decode(task,path):
 h,k=task
 with path.open('rb') as f:
  g=ec.codes_grib_new_from_file(f)
  try:
   def get(key):return ec.codes_get(g,key)
   assert [get(z) for z in 'dataDate dataTime endStep Ni Nj scanningMode latitudeOfFirstGridPointInDegrees longitudeOfFirstGridPointInDegrees iDirectionIncrementInDegrees jDirectionIncrementInDegrees'.split()]==[int(run[:8]),int(run[8:])*100,h,2400,1201,64,-90,0,.15,.15],path
   step=get('startStep')
   if 'Accum' in k:
    assert get('stepType')=='accum'
    assert step==(0 if k.startswith('Convective') else h-int(k.split('Accum')[1][0]))
    assert get('parameterCategory')==1 and get('parameterNumber')=={'Precip':8,'Rain':65,'Snow':66,'FreezingRain':67,'IcePellets':68,'ConvectivePrecip':10}[k.split('-')[0]]
   if k.startswith('Pressure_'):assert get('units')=='Pa'
   if k.startswith(('AirTemp_','DewPoint_')):assert get('units')=='K'
   if k.startswith(('WindU_','WindV_','WindGust_')):assert get('units')=='m s**-1'
   arr=ec.codes_get_values(g).reshape(1201,2400)
   if '_IsbL-' in k:
    assert get('level')==int(k[-4:]) and get('typeOfLevel')=='isobaricInhPa'
    if k.startswith('GeopotentialHeight'):assert get('units')=='gpm'
   if h and h%3==0 and k in ('Pressure_MSL','Precip-Accum3h_Sfc'):
    folder=cache/run
    folder.mkdir(exist_ok=True)
    if not (folder/f'east{h}.png').exists():
     patch=arr[550:1140,190:1370]
     assert np.isfinite(patch).all() and patch.min()>=0 and not (patch==get('missingValue')).any()
     np.save(folder/f'{h}-{k}.npy',patch/100 if k=='Pressure_MSL' else patch)
   if k in wtkeys and h<=84 and h%3==0:
    level,key=wtkeys[k]
    assert get('level')==level and get('typeOfLevel')=='isobaricInhPa'
    if key=='GeopotentialHeight':assert get('units')=='gpm'
    patch=arr[800:900,760:920].astype('float32')
    assert np.isfinite(patch).all() and not (patch==get('missingValue')).any()
    np.save(cache/f'{run}-{h}-{level}-{key}.npy',patch)
   if needed(h,k):
    q=arr[812:892,800:880].copy()
    q[q==get('missingValue')]=np.nan
    pointbuf[k]=q.astype('float32')
   vals=[float(arr[round((lat+90)/.15),round(lon/.15)]) for _,_,lat,lon in stations]
   assert all(np.isfinite(v) and v!=get('missingValue') for v in vals)
   if k in maps and h%3==0 and 6<=h<=87:
    a=arr[790:940,730:950].copy()
    assert np.isfinite(a).all() and a.min()>=0 and a.max()<(120000 if k=='Pressure_MSL' else 1000)
    np.save(cache/f'{run}-{h}-{k}.npy',a)
   return vals,step
  finally:ec.codes_release(g)
def pack(h):
 for l in wtlevels:
  path=cache/f'{run}-{h}-{l}.npz'
  parts={key:cache/f'{run}-{h}-{l}-{key}.npy' for level,key in wtkeys.values() if level==l}
  np.savez(path,**{key:np.load(f) for key,f in parts.items()})
  for f in parts.values():f.unlink()
def makewt(hours):
 out=cache/run
 missing=[h for h in hours if not (out/f'wt{h}.png').exists()]
 if missing:
  subprocess.run([sys.executable,root/'wtplot.py',cache,run,*map(str,missing)],check=True)
def backfill(hours):
 for h in hours:
  if (cache/run/f'wt{h}.png').exists() or all((cache/f'{run}-{h}-{l}.npz').exists() for l in wtlevels):continue
  tasks=[(h,k) for k in wtkeys]
  with cf.ThreadPoolExecutor(6) as pool:
   for task,path in zip(tasks,fetch_batch(pool,tasks)):
    decode(task,path);path.unlink()
  pack(h)
  print('WT input',h,flush=True)
 makewt(hours)
pointbuf={}
def collect(only=False):
 with cf.ThreadPoolExecutor(5) as pool:return collect_tasks(pool,only)
def collect_tasks(pool,only):
 db=cache/(run+('-point' if only else '')+'.json')
 d=json.loads(db.read_text()) if db.exists() else {}
 for h in range(241):
  pointbuf.clear()
  tasks=[(h,k) for k in fields(h) if (not only or needed(h,k)) and k not in d.setdefault(str(h),{})]
  if not tasks:continue
  paths=fetch_batch(pool,tasks)
  for task,path in zip(tasks,paths):
   try:d[str(h)][task[1]]=decode(task,path)
   except Exception:
    path.unlink(missing_ok=True)
    raise
  if pointbuf:
   part=cache/f'p{run}-{h}.npz'
   if part.exists():
    with np.load(part) as prev:pointbuf.update({k:prev[k] for k in prev if k not in pointbuf})
   np.savez(part,**pointbuf)
  if not only and h<=84 and h%3==0:pack(h)
  temp=db.with_suffix('.tmp');temp.write_text(json.dumps(d));temp.replace(db)
  for path in paths:path.unlink(missing_ok=True)
  print(run,h,flush=True)
 tiledata()
 return d
def draw(d):
 out=cache/run;out.mkdir(exist_ok=True)
 for name,cat in [('coastline','physical'),('admin_0_boundary_lines_land','cultural'),('admin_1_states_provinces_lines','cultural')]:
  p=cache/(name+'.zip')
  if not p.exists():subprocess.run(['curl','-fsSL','--retry','3',f'https://naturalearth.s3.amazonaws.com/10m_{cat}/ne_10m_{name}.zip','-o',str(p)],check=True)
 np.savez(cache/'korea.npz',**{k.split('_')[0].split('-')[0]:np.stack([np.load(cache/f'{run}-{h}-{k}.npy') for h in range(6,88,3)]) for k in maps})
 subprocess.run([sys.executable,root/'plot3.py',cache,run,out/'Korea-3.png'],check=True)
 for i,(name,en,lat,lon) in enumerate(stations):
  src=cache/(en+'.json')
  src.write_text(json.dumps({h:{k:[v[i],s] for k,(v,s) in row.items()} for h,row in d.items()}))
  for kind in range(3):
   subprocess.run([sys.executable,root/f'plot{kind}.py',src,run,out/f'{en}-{kind}.png',name,en,str(lat),str(lon),str(round(lat/.15)*.15),str(round(lon/.15)*.15)],check=True)
 for p in out.glob('*-*.png'):
  with Image.open(p) as im:im.verify()
 assert len(list(out.glob('*-*.png')))==4
 makewt(range(0,85,3))
 (out/'rain-v4').touch()
 (out/'ready').write_text(dt.datetime.now(dt.timezone(dt.timedelta(hours=9))).strftime('%m/%d %H:%M'))
def supplement():
 dest=pointdir()
 meta=json.loads((dest/'meta.json').read_text())
 if 'high' not in meta:return  # Keep completed legacy runs unchanged.
 have={(h,k) for h,k in meta['rows']}
 tasks=[(h,k) for h in range(241) for k in fields(h) if k in extras|extraUpper and (h,k) not in have]
 if not tasks:return
 cols=[]
 with cf.ThreadPoolExecutor(5) as pool:
  for n,(task,path) in enumerate(zip(tasks,pool.map(fetch,tasks))):
   h,k=task
   decode(task,path);path.unlink()
   cols.append(pointbuf.pop(k))
   if n%40==0:print('Additional fields',n,len(tasks),flush=True)
 extra=np.stack(cols,axis=-1)
 for i in range(0,80,4):
  for j in range(0,80,4):
   f=dest/f'{i}-{j}.bin'
   old=np.fromfile(f,dtype='<f4').reshape(4,4,len(meta['rows']))
   np.concatenate([old,extra[i:i+4,j:j+4]],axis=-1).astype('<f4').tofile(f.with_suffix('.new'))
 for f in dest.glob('*.new'):f.replace(f.with_suffix('.bin'))
 meta['rows'].extend(tasks)
 (dest/'meta.json').write_text(json.dumps(meta,separators=(',',':')))
def refresh_rain(folder):
 points=folder/'points'
 if not (points/'meta.json').exists() or (folder/'rain-v4').exists():return
 meta=json.loads((points/'meta.json').read_text())
 if not any(k=='TotalCloudCover_Sfc' for h,k in meta['rows']):return
 name,en,lat,lon=stations[0]
 i,j=round(lat/.15)-212,round(lon/.15)-800
 vals=np.fromfile(points/f'{i-i%4}-{j-j%4}.bin',dtype='<f4').reshape(16,-1)[i%4*4+j%4]
 assert len(vals)==len(meta['rows'])
 d={}
 for (h,k),v in zip(meta['rows'],vals):
  d.setdefault(str(h),{})[k]=[float(v),0]
 src=cache/'rain-point.json'
 src.write_text(json.dumps(d))
 for kind in range(3):
  subprocess.run([sys.executable,root/f'plot{kind}.py',src,folder.name,folder/f'{en}-{kind}.png',name,en,str(lat),str(lon),str(round(lat/.15)*.15),str(round(lon/.15)*.15)],check=True)
 (folder/'rain-v4').touch()
def export_points(src,dest):
 # Store unsigned differences of adjacent grid point bit patterns, byte planes first.
 import gzip,shutil
 dest.mkdir(exist_ok=True)
 shutil.copyfile(src/'meta.json',dest/'meta.json')
 for f in src.glob('*.bin'):
  x=np.fromfile(f,dtype='<u4').reshape(16,-1)
  x[1:]=x[1:]-x[:-1]
  planes=x.view('u1').reshape(16,-1,4).transpose(2,1,0)
  (dest/f.with_suffix('.pack').name).write_bytes(gzip.compress(planes.tobytes(),compresslevel=2,mtime=0))

def publish():
 import shutil
 if (cache/run/'ready').exists() and not (cache/run/'wt84.png').exists():
  backfill(range(0,85,3))
 if (cache/run/'ready').exists() and not (pointdir()/'meta.json').exists():
  collect(True)
 if (pointdir()/'meta.json').exists():supplement()
 dist=Path('public');dist.mkdir(exist_ok=True)
 for n in ['index.html','manifest.webmanifest','icon192.png','icon512.png','sw.js']:shutil.copyfile(site/n,dist/n)
 for name in ['point.js','places.json']:
  if (site/name).exists():shutil.copyfile(site/name,dist/name)
 # Refresh cached chart code whenever its contents change.
 import hashlib
 js=dist/'point.js'
 if js.exists():
  version=hashlib.sha256(js.read_bytes()).hexdigest()[:12]
  page=dist/'index.html'
  page.write_text(page.read_text(encoding='utf8').replace('src="point.js"',f'src="point.js?v={version}"'),encoding='utf8')
 available=[]
 rows=[]
 completed=sorted((p for p in cache.iterdir() if re.fullmatch(r'\d{10}',p.name) and p.is_dir() and (p/'ready').exists()),reverse=True)
 # Four 12-hour runs. Missing cycles must not extend the 48-hour window.
 cutoff=(dt.datetime.strptime(run,'%Y%m%d%H')-dt.timedelta(hours=48)).strftime('%Y%m%d%H')
 dirs=[p for p in completed if p.name>cutoff][:4]
 for folder in dirs:
  frames=[(h,folder/f'east{h}.png') for h in range(3,241,3)]
  if folder==dirs[0] and not all(p.is_file() for h,p in frames):
   subprocess.run([sys.executable,root/'east.py',folder.name],check=True)
  if all(p.is_file() for h,p in frames):
   for h,p in frames:
    name=f'{folder.name}-east{h}.png'
    shutil.copyfile(p,dist/name)
    rows.append(dict(run=folder.name,city='',kind=5,h=h,file=name,updated=(folder/'ready').read_text()))
 for folder in dirs:
  if (folder/'points'/'meta.json').exists():
   refresh_rain(folder)
   export_points(folder/'points',dist/f'points-{folder.name}')
   available.append(folder.name)
  for p in sorted(folder.glob('*-*.png'),key=lambda p:(not p.name.startswith('Gyeryong'),p.name)):
   en,kind=p.stem.split('-');city=next((s[0] for s in stations if s[1]==en),'')
   if en not in ('Gyeryong','Korea'):continue
   name=folder.name+'-'+p.name
   shutil.copyfile(p,dist/name)
   rows.append(dict(run=folder.name,city=city,kind=int(kind),file=name,updated=(folder/'ready').read_text()))
  if all((folder/f'wt{h}.png').exists() for h in range(0,85,3)):
   for h in range(0,85,3):
    name=f'{folder.name}-wt{h}.png'
    shutil.copyfile(folder/f'wt{h}.png',dist/name)
    rows.append(dict(run=folder.name,city='',kind=4,h=h,file=name,updated=(folder/'ready').read_text()))
 (dist/'point-runs.json').write_text(json.dumps(available))
 (dist/'images.json').write_text(json.dumps(rows,ensure_ascii=False),encoding='utf8')
 size=sum(f.stat().st_size for f in dist.rglob('*') if f.is_file())
 print('Published bytes:',size,'point runs:',available,flush=True)
 if size>1_000_000_000:raise ValueError('Pages size limit exceeded')
 for p in completed:
  if p not in dirs:shutil.rmtree(p)
 for p in cache.glob('*.npz'):p.unlink()
 for p in cache.glob('*.npy'):p.unlink()
 for p in cache.glob('*.json'):p.unlink()
def produce():
 if not (cache/run/'ready').exists():draw(collect())
 publish()

if __name__=='__main__':
 import traceback
 for attempt in range(3):
  try:
   produce()
   break
  except (DownloadError,subprocess.CalledProcessError,ValueError,AssertionError,OSError):
   if attempt==2:raise
   traceback.print_exc()
   delay=(90,240)[attempt]
   print(f'GDPS {run} retry {attempt+1}/2 in {delay}s; using saved files',flush=True)
   time.sleep(delay)
