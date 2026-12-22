import numpy as np
import sys,os,datetime as dt,zipfile,io

os.environ['MPLCONFIGDIR']=os.path.abspath('.mpl')
import shapefile,numpy as np,matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.collections import LineCollection
from matplotlib.patches import Rectangle
from scipy.ndimage import gaussian_filter,maximum_filter,minimum_filter,zoom
from pyproj import Proj
from pathlib import Path
r=Path(sys.argv[1])
proj=Proj('+proj=lcc +lat_1=30 +lat_2=60 +lon_0=125.6 +lat_0=37.25 +datum=WGS84 +units=km')
def boundaries(name):
 z=zipfile.ZipFile(r/(name+'.zip'))
 f=shapefile.Reader(shp=io.BytesIO(z.read(next(q for q in z.namelist() if q.endswith('.shp')))))
 out=[]
 for sh in f.iterShapes(bbox=(112,30,139,48)):
  if not hasattr(sh,'bbox'):continue
  w,s,e,n=sh.bbox
  if w>139 or e<112 or s>48 or n<30:continue
  if name.startswith('admin_1') and (w<124 or e>130.9 or s<33 or n>42.9):continue
  pts=np.asarray(sh.points)
  ids=list(sh.parts)+[len(pts)]
  for st,en in zip(ids,ids[1:]):
   a=pts[st:en]
   keep=(a[:,0]>111)&(a[:,0]<140)&(a[:,1]>29)&(a[:,1]<50)
   for line in np.split(a[keep],np.where(np.diff(np.where(keep)[0])>1)[0]+1):
    if len(line)>1:out.append(np.column_stack(proj(*line.T)))
 return out
layers=[(boundaries(n),c,l) for n,c,l in [('admin_1_states_provinces_lines','#464646',.24),('admin_0_boundary_lines_land','#151515',.42),('coastline','#111111',.42)]]
grid=[]
for l in range(115,141,5):grid.append(np.column_stack(proj(np.full(80,l),np.linspace(29,50,80))))
for l in range(30,51,5):grid.append(np.column_stack(proj(np.linspace(110,141,100),np.full(100,l))))
from matplotlib.colors import ListedColormap
from scipy.interpolate import RegularGridInterpolator

from PIL import Image
run=sys.argv[2]
out=r/run
init=dt.datetime.strptime(run,"%Y%m%d%H")
def panel(level,h):
 with np.load(r/f"{run}-{h}-{level}.npz") as data:
  t=data['AirTemp']-273.15;d=data['DewPointDepression'];z=data['GeopotentialHeight']
  fig=plt.figure(figsize=(7,7.7));ax=fig.add_axes([.008,.06,.91,.91])
  x,y=proj(*np.meshgrid(np.arange(760,920)*.15,np.arange(800,900)*.15-90))
  c=ax.contourf(x,y,d,[0,1,2,3,4],cmap=ListedColormap(['#efb500','#ffdf18','#fff540','#fffc99']))
  cb=fig.colorbar(c,cax=fig.add_axes([.933,.06,.016,.91]),drawedges=True)
  cb.ax.tick_params(length=0,labelsize=9,pad=8);cb.outline.set_linewidth(.3);cb.dividers.set_linewidth(.3)
  ax.add_collection(LineCollection(grid,colors='#777',linestyles='--',linewidths=.5))
  for lines,col,w in layers:ax.add_collection(LineCollection(lines,colors=col,linewidths=w,zorder=3))
  for ar,col,step,style,letters in [(z,'blue',{700:30,500:60,300:120}.get(level,10),'-','HL'),(t,'red',1,'--','WC')]:
   a=gaussian_filter(ar,1.45)
   cs=ax.contour(x,y,a,np.arange(np.floor(a.min()/step)*step,np.ceil(a.max()/step)*step+1,step),colors=col,linewidths=.62,linestyles=style)
   ax.clabel(cs,fmt='%d',fontsize=8,inline_spacing=2)
   for sign,letter in zip([1,-1],letters):
    center_color={'H':'blue','L':'red','W':'red','C':'blue'}[letter]
    mask=(sign*a==maximum_filter(sign*a,21))&(abs(x)<555)&(abs(y)<610)
    used=[]
    for i,j in sorted(zip(*np.where(mask)),key=lambda ij:-sign*a[ij]):
     X,Y=x[i,j],y[i,j]
     if any(np.hypot(X-u,Y-v)<290 for u,v in used):continue
     used.append((X,Y))
     ax.text(X,Y,letter,ha='center',color=center_color,fontsize=14,family='Liberation Serif')
     ax.text(X,Y-31,str(round(a[i,j])),ha='center',color=center_color,fontsize=8)
     if len(used)>=3:break
  xx,yy=np.meshgrid(np.arange(-590,600,42),np.arange(-638,650,42))
  lo,la=proj(xx,yy,inverse=True)
  def wind(k):return RegularGridInterpolator((np.arange(800,900)*.15-90,np.arange(760,920)*.15),data[k])((la,lo))*1.943844
  uv=(wind('WindU')+1j*wind('WindV'))*np.exp(1j*np.radians(proj.get_factors(lo,la).meridian_convergence))
  ax.barbs(xx,yy,uv.real,uv.imag,length=4.55,linewidth=.45,color='#008000',sizes=dict(emptybarb=.06),pivot='middle')
  ax.set(xlim=(-605,605),ylim=(-666,666),xticks=[],yticks=[])
  for l in [120,125,130]:
   for k in [-1,1]:
    X=proj(l,37.25+k*6)[0];ax.text(X,k*646,str(l)+'°E',fontsize=7,color='blue',ha='center',va='center')
  for l in [35,40]:
   for k in [-1,1]:ax.text(k*572,proj(125.6+k*6.5,l)[1],str(l)+'°N',fontsize=7,color='blue',ha='center')
  def label(x,y,s,col='k',ha='left',head=False):
   fig.text(x,y,s,ha=ha,va='center',color=col,fontfamily='Liberation Serif' if head else 'Liberation Sans',weight='bold' if head else 'normal',fontsize=12 if head else 9.5)
  label(.008,.985,f'{level}hPa Height(m), Temp(°C), Wind(kt) and T-Td(°C)',head=True)
  label(.918,.985,'GDPS (0.15°)','k','right',True)

  valid=init+dt.timedelta(hours=h)
  def stamp(time,zone):
   return (time+dt.timedelta(hours=9 if zone=='KST' else 0)).strftime('%H '+zone+' %d %b %Y').upper()
  for y,zone,col in [(.047,'UTC','firebrick'),(.023,'KST','k')]:
   label(.008,y,('VALID : ' if zone=='UTC' else '')+stamp(valid,zone)+f' (+{h:03}h)',col)
   label(.918,y,('TIME : ' if zone=='UTC' else 'ECCC / MSC   ·   ')+stamp(init,zone),col,'right')
  fig.set_dpi(150)
  fig.canvas.draw()
  im=Image.fromarray(np.asarray(fig.canvas.buffer_rgba())).convert("RGB")
  plt.close(fig)
  return im
for h in map(int,sys.argv[3:]):
 sheet=Image.new('RGB',(3150,2310),'white')
 for i,level in enumerate([700,500,300,1000,925,850]):
  sheet.paste(panel(level,h),(1050*(i%3),1155*(i//3)))
 temp=out/f'wt{h}.tmp'
 sheet.quantize(256,method=Image.Quantize.FASTOCTREE).save(temp,format='PNG',compress_level=6)
 temp.replace(out/f'wt{h}.png')
 print('WT',h,flush=True)

