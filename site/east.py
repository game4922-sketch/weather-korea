import numpy as np,eccodes as ec,matplotlib as mpl,shapefile,zipfile,io
mpl.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patheffects as pe
halo=[pe.withStroke(linewidth=1.45,foreground="white",alpha=.88)]
from matplotlib.collections import LineCollection
from scipy.ndimage import gaussian_filter,maximum_filter
from datetime import datetime,timedelta
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
import images as src

HOURS=range(3,241,3)
PRESSURE='Pressure_MSL'
TOTAL='Precip-Accum_Sfc'
RAIN='Precip-Accum3h_Sfc'

def read(path,h,k):
 with path.open('rb') as f:
  g=ec.codes_grib_new_from_file(f)
  try:
   pressure=k==PRESSURE
   start=h if pressure else h-3 if k==RAIN else 0
   keys='dataDate dataTime startStep endStep Ni Nj scanningMode latitudeOfFirstGridPointInDegrees longitudeOfFirstGridPointInDegrees iDirectionIncrementInDegrees jDirectionIncrementInDegrees discipline parameterCategory parameterNumber stepType typeOfLevel'
   expected=[int(src.run[:8]),int(src.run[8:])*100,start,h,2400,1201,64,-90,0,.15,.15,0]
   expected+=([3,1,'instant','meanSea'] if pressure else [1,8,'accum','surface'])
   actual=[ec.codes_get(g,key) for key in keys.split()]
   if actual!=expected or pressure and ec.codes_get(g,'units')!='Pa':raise ValueError((path,actual))
   data=ec.codes_get_values(g).reshape(1201,2400)[550:1140,190:1370].copy()
   if not np.isfinite(data).all() or data.min()<0 or (data==ec.codes_get(g,'missingValue')).any():raise ValueError(path)
   # WMO GRIB2 0/1/8: kg per square meter = mm water equivalent.
   return data/100 if pressure else data
  finally:ec.codes_release(g)

def pr(u,v):
 angle=np.radians(np.asarray(u)-126.07546)*.7189581
 rad=633.11168*(np.tan(np.radians(45-np.asarray(v)/2))/.520567)**.7189581
 return (502.09738+rad*np.sin(angle)-426.76)*6800/851.73,(315.36+249.7328-rad*np.cos(angle))*4760/596.2
mpl.rcParams.update({'font.family':'Liberation Sans' if __import__('os').name!='nt' else 'Arial','axes.linewidth':.65})
x,y=pr(*np.meshgrid(np.arange(190,1370)*.15,np.arange(550,1140)*.15-90))
layers=[]
for fn,c,lw in [('coastline','#242424',.44),('admin_0_boundary_lines_land','#777777',.29)]:
 z=zipfile.ZipFile(src.cache/(fn+'.zip'))
 sf=shapefile.Reader(shp=io.BytesIO(z.read(next(i for i in z.namelist() if i.endswith('.shp')))))
 paths=[]
 for s in sf.iterShapes(bbox=(-180,-8,180,81)):
  if not s.points:continue
  u,v=np.array(s.points).T[:2];u=np.where(u<-150,u+360,u);ix=np.r_[s.parts,len(u)]
  for i,j in zip(ix,ix[1:]):
   if ((u[i:j]>31)&(u[i:j]<205)&(v[i:j]<81)&(v[i:j]>-8)).any():paths.append(np.column_stack(pr(u[i:j],v[i:j])))
 layers.append((paths,c,lw))

def draw(h,pressure,r,out):
 p=gaussian_filter(pressure,1.8)
 init=datetime.strptime(src.run,'%Y%m%d%H')
 valid=init+timedelta(hours=h)
 stamp=lambda t,z:t.strftime('%H'+z+' %d %b %Y').upper()
 delta=f' (+{h:03}h)'
 fig=plt.figure(figsize=(12.72,9.06),dpi=144)
 a=fig.add_axes([.001,.059,.93,.914]);a.set(xlim=(-3400,3400),ylim=(-2380,2380),xticks=[],yticks=[])
 colors=['#b5b5ff','#919fef','#7eb6da','#7bc7b9','#7fe895','#7cfc69','#a6ff81','#d3ff91','#ffffb4','#fff286','#ffdf62','#ffce40','#ffbd23','#ffa200','#ff8a00','#ff7100','#ff5400','#ff3800','#ff1a00','#ee0000']
 lev=[.1]+list(range(5,101,5))
 a.contourf(x,y,gaussian_filter(r,.38),lev+[500],colors=colors+[colors[-1]])
 a.contour(x,y,gaussian_filter(r,.38),[.1,5,10,20,30,50],colors='#126188',linewidths=.32)
 for paths,c,lw in layers:
  a.add_collection(LineCollection(paths,colors=c,linewidths=lw,zorder=2))
 for lon in range(40,201,10):
  xx,yy=pr([lon]*100,np.linspace(-9,81,100));a.plot(xx,yy,'--',lw=.56,color='#444')
  for k in [-1,1]:
   u=np.interp(2338*k,yy,xx)
   if abs(u)<3270:a.text(u,2338*k,f'{lon}째E',ha='center',va='center',color='blue',fontsize=6.7)
 for lat in range(10,71,10):
  xx,yy=pr(np.linspace(22,210,300),[lat]*300);a.plot(xx,yy,'--',lw=.56,color='#444')
  for k in [-1,1]:
   v=np.interp(3300*k,xx,yy)
   if abs(v)<2260:a.text(3300*k,v,f'{lat}째N',ha='center',va='center',color='blue',fontsize=6.7)
 for n,w in [(2,.46),(0,1.02)]:
  cs=a.contour(x,y,p,np.arange(880+n,1100,4),colors='black',linewidths=w)
  if not n:
   labels=a.clabel(cs,fmt='%d',fontsize=10.5,inline_spacing=2)
   coords=[l.get_position() for l in labels]
   for line in cs.get_paths():
    vertices=line.vertices
    for u,v in vertices[::65]:
     if abs(u)>3160 or abs(v)>2180 or any((u-i)**2+(v-j)**2<900**2 for i,j in coords):continue
     coords.append((u,v))
   if len(coords)>len(labels):a.clabel(cs,fmt='%d',fontsize=10.5,inline_spacing=2,manual=coords[len(labels):])
 for sign,f,tag,col,dist in [(1,p,'H','blue',855),(-1,p,'L','red',770),(1,r,'','black',534)]:
  field=sign*f;seen=[]
  for i,j in sorted(zip(*np.where((field==maximum_filter(field,39))&(abs(x)<3220)&(abs(y)<2200))),key=lambda ij:-field[ij]):
   u,v=x[i,j],y[i,j]
   if any(np.hypot(u-b,v-c)<dist for b,c in seen):continue
   if not tag and field[i,j]<1.5:continue
   if tag and (field[i,j]-field[i-17:i+18,j-17:j+18].mean()<.85):continue
   seen.append((u,v))
   if tag:a.text(u,v+82,tag,fontsize=21,family='Liberation Serif',ha='center',va='center',color=col,path_effects=halo if tag else [])
   a.text(u,v-86 if tag else v,str(round(f[i,j])),fontsize=13.5 if tag else 12,ha='center',va='center',color=col,path_effects=halo if tag else [])
   if len(seen)>=(7 if tag else 30):break
 cb=fig.add_axes([.952,.059,.012,.914]);cb.imshow(np.arange(20)[:,None],extent=[0,1,0,100],origin='lower',aspect='auto',cmap=mpl.colors.ListedColormap(colors),interpolation='nearest')
 cb.set(xticks=[],yticks=range(0,101,5));cb.yaxis.tick_right();cb.tick_params(labelsize=10.5,length=0,pad=6);cb.spines[:].set_linewidth(.35)

 for u,align,t1,t2,t3 in [
  (.001,'left',f'MSLP(hPa) and Accum. Precipitation(mm) [{h-3:03} - {h:03}]','VALID : '+stamp(valid,'UTC')+delta,stamp(valid+timedelta(hours=9),'KST')+delta),
  (.931,'right','ECCC GDPS (0.15°)','TIME : '+stamp(init,'UTC'),stamp(init+timedelta(hours=9),'KST'))]:
  fig.text(u,.978,t1,ha=align,fontsize=14,family='Liberation Serif',weight='bold')
  fig.text(u,.036,t2,ha=align,fontsize=12,color='red')
  fig.text(u if align=="right" else .055,.008,t3,ha=align,fontsize=12)

 fig.canvas.draw()
 im=Image.fromarray(np.asarray(fig.canvas.buffer_rgba())).convert('RGB')
 plt.close(fig)
 temp=out.with_suffix('.tmp')
 im.quantize(256,method=Image.Quantize.FASTOCTREE).save(temp,format='PNG',compress_level=5)
 temp.replace(out)

def generate():
 folder=src.cache/src.run
 tasks=set()
 for h in HOURS:
  if (folder/f'east{h}.png').exists():continue
  tasks.add((h,PRESSURE))
  if h<=168:tasks.add((h,RAIN))
  else:tasks.update([(h-3,TOTAL),(h,TOTAL)])
 if not tasks:return
 jobs=sorted(tasks)
 def acquire(task):
  h,k=task
  f=folder/f'{h}-{k}.npy'
  if not f.exists():
   path=src.fetch(task)
   np.save(f,read(path,h,k))
   path.unlink()
  return f
 with ThreadPoolExecutor(5) as pool:
  refs={task:pool.submit(acquire,task) for task in jobs}
  def get(h,k):return np.load(refs[h,k].result())
  for h in HOURS:
   out=folder/f'east{h}.png'
   if out.exists():continue
   pressure=get(h,PRESSURE)
   if h<=168:r=get(h,RAIN)
   else:
    r=get(h,TOTAL)-get(h-3,TOTAL)
    if r.min() < -.1:print('Accumulation decrease',h,r.min(),flush=True)
    r=np.maximum(r,0)
   draw(h,pressure,r,out)
   print('East Asia',src.run,h,flush=True)
 for ref in refs.values():ref.result().unlink(missing_ok=True)
if __name__=='__main__':generate()
