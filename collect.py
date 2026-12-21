"""GDPS 0.15 degree operational subset. Output axes field, latitude, longitude."""
from pathlib import Path
import datetime as dt,sys,os,gzip,json,time,subprocess,concurrent.futures as cf
import numpy as np,eccodes as ec
here=Path(__file__).resolve().parent
dest=here/'site/data'
cache=here/'.cache'
# filename, GRIB2 discipline 0 category, number, offset, multiplier, output bounds
spec=[
 ('Precip-Accum3h_Sfc',1,8,0,100,0,600),
 ('Rain-Accum3h_Sfc',1,65,0,100,0,600),
 ('Snow-Accum3h_Sfc',1,66,0,100,0,600),
 ('Pressure_MSL',3,1,0,.1,830,1100),
 ('AirTemp_AGL-2m',0,0,273.15,10,-95,65),
 ('DewPoint_AGL-2m',0,6,273.15,10,-110,65),
 ('WindU_AGL-10m',2,2,0,10,-150,150),
 ('WindV_AGL-10m',2,3,0,10,-150,150),
 ('WindGust_AGL-10m',2,22,0,10,0,200),
 ('RelativeHumidity_AGL-2m',1,1,0,10,0,115),
 ('TotalCloudCover_Sfc',6,1,0,10,0,101)]
import threading
lock=threading.Lock()
def decode(p,run,h,i):
 with lock:return decode_file(p,run,h,i)
def decode_file(p,run,h,i):
 k,c,n,b,s,lo,hi=spec[i]
 with p.open('rb') as f:
  g=ec.codes_grib_new_from_file(f)
  if g is None:raise ValueError(p)
  try:
   def val(key):return ec.codes_get(g,key)
   actual=[val(z) for z in 'edition discipline dataDate dataTime endStep Ni Nj scanningMode latitudeOfFirstGridPointInDegrees longitudeOfFirstGridPointInDegrees iDirectionIncrementInDegrees jDirectionIncrementInDegrees parameterCategory parameterNumber'.split()]
   if actual!=[2,0,int(run[:8]),int(run[8:])*100,h,2400,1201,64,-90,0,.15,.15,c,n]:raise ValueError((k,actual))
   if i<3 and (val('startStep')!=h-3 or val('stepType')!='accum'):raise ValueError(('accum',p))
   if i>=3 and val('stepType')!='instant':raise ValueError((k,val('stepType')))
   x=ec.codes_get_values(g).reshape(1201,2400)[800:921,760:921]-b
   if not (x.min()>=lo*(100 if i==3 else 1) and x.max()<=hi*(100 if i==3 else 1)):raise ValueError((k,x.min(),x.max()))
   return np.rint(x*s).astype('<i4')
  finally:ec.codes_release(g)
def get(run,h,i):
 k=spec[i][0];hr=run[8:]
 name=f'{run[:8]}T{hr}Z_MSC_GDPS_{k}_LatLon0.15_PT{h:03}H.grib2'
 out=cache/(name+'.bin')
 if out.exists() and out.stat().st_size==121*161*4:return np.fromfile(out,'<i4').reshape(121,161)
 p=cache/name
 for attempt in range(4):
  old=run[:8]!=dt.datetime.now(dt.timezone.utc).strftime('%Y%m%d')
  host=['https://dd.weather.gc.ca/today',f'https://hpfx.collab.science.gc.ca/{run[:8]}/WXO-DD'][(attempt+int(old))%2]
  url=f'{host}/model_gdps/15km/{hr}/{h:03}/{name}'
  if not subprocess.run(['curl','-fsSL','--max-time','100',url,'-o',str(p)]).returncode:
   try:
    x=decode(p,run,h,i);x.tofile(out);p.unlink();return x
   except ValueError:
    if attempt==3:raise
  if attempt<3:time.sleep([2,15,40][attempt])
 raise RuntimeError(name)
def build(run):
 dt.datetime.strptime(run,'%Y%m%d%H')
 assert run[8:] in ('00','12')
 folder=dest/run;folder.mkdir(exist_ok=True,parents=True);cache.mkdir(exist_ok=True)
 with cf.ThreadPoolExecutor(5) as pool:
  for h in range(3,85,3):
   f=folder/f'{h}.bin.gz'
   if f.exists() and len(gzip.decompress(f.read_bytes()))==121*161*len(spec)*4:continue
   fields=list(pool.map(lambda i:get(run,h,i),range(len(spec))))
   tmp=f.with_suffix('.tmp');tmp.write_bytes(gzip.compress(np.stack(fields).tobytes(),5,mtime=0));tmp.replace(f)
   print(run,h,flush=True)
 f=dest/'runs.json'
 runs=json.loads(f.read_text()) if f.exists() else []
 runs=[x for x in runs if x['id']!=run]+[dict(id=run,updated=dt.datetime.now(dt.timezone.utc).isoformat(timespec='seconds'))]
 runs.sort(key=lambda x:x['id'],reverse=True)
 tmp=f.with_suffix('.tmp');tmp.write_text(json.dumps(runs[:4]));tmp.replace(f)
if __name__=='__main__':
 now=dt.datetime.now(dt.timezone.utc)-dt.timedelta(hours=5,minutes=30)
 for run in sys.argv[1:] or [now.replace(hour=now.hour//12*12).strftime('%Y%m%d%H')]:build(run)

