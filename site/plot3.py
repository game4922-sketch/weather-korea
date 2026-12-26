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
r=Path(sys.argv[1]);init=dt.datetime.strptime(sys.argv[2],'%Y%m%d%H')
proj=Proj('+proj=lcc +lat_1=30 +lat_2=60 +lon_0=125.6 +lat_0=39.2 +datum=WGS84 +units=km')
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
d=np.load(r/'korea.npz')
plt.rcParams.update({'font.family':['Liberation Sans','NanumGothic'],'hatch.linewidth':.65,'axes.linewidth':1.22,'path.simplify_threshold':.07})
W,H=1340,2560
fig=plt.figure(figsize=(13.4,25.6))
def say(x,y,msg,size=13,color='black',align='center',**kw):
 fig.text(x/W,1-y/H,msg,fontsize=size,color=color,ha=align,va='center',**kw)
def box(x,y,w,h,fc,ec='black',lw=.5,**kw):
 fig.add_artist(Rectangle((x/W,1-(y+h)/H),w/W,h/H,transform=fig.transFigure,facecolor=fc,edgecolor=ec,lw=lw,**kw))
box(20,4,566,65,'white',lw=2)
say(303,36,init.strftime('GDPS  %H UTC %d %b %Y').upper(),25,'#00137c')
say(1327,24,'3hr Accumulated Precipitation Forecast Chart',25,'black','right',family='Liberation Serif',weight='bold')
say(1327,64,'ECCC  GDPS (0.15°)',21,'#0028b3','right')
say(22,96,(init+dt.timedelta(hours=12)).strftime('VALID : %H KST %d %b %Y').upper()+(init+dt.timedelta(hours=96)).strftime(' - %H KST %d %b %Y').upper(),17,'#b8080c','left')
say(1327,98,'캐나다 기상청 GDPS  |  3시간 누적강수량 · 강수형태',13,'#002583','right')
levels=[.1,.25,1,2,3,4,5,6,8,10,12,15,18,20,25,30,40,50,60,70,80,100]
colors=['#DCD9FC','#b2aff7','#fffbc4','#ffef65','#ffd024','#efb700','#cdff85','#86e884','#39c554','#86e1ff','#33baff','#1687ee','#0d55ce','#dfb7ff','#c477f9','#a82ade','#680592','#ffb69d','#ff7955','#f54217','#ac140c','#00521b']
for j,(b,c) in enumerate(zip(levels,colors)):
 box(48+j*56,118,56,16,c,ec='#666',lw=.35)
 say(48+j*56,146,f'{b:g}',10)
say(1316,146,'mm',10,align='right')
say(26,174,'색상 = 총강수량 (0.1 mm 이상)',12,'#9b1214','left')
for x0,hatch,col,lab in [(352,'','#555','비'),(450,'---','#dd009d','눈'),(557,'xxx','#8d0088','비·눈 혼합'),(750,'///','#b40017','어는 비·얼음싸라기')]:
 box(x0,165,39,18,colors[0],ec=col,hatch=hatch)
 say(x0+48,174,lab,11,align='left')
say(1315,174,'해면기압 4 hPa 간격   |   KST',11,align='right')
lon,lat=np.meshgrid(np.arange(730,950)*.15,np.arange(790,940)*.15-90)
X,Y=proj(lon,lat)
t=init+dt.timedelta(hours=12)
for j in range(28):
 left=6+(j%4)*336;top=214+(j//4)*335
 a=fig.add_axes([left/W,1-(top+309)/H,320/W,309/H]);a.set(xlim=(-755,755),ylim=(-730,730),xticks=[],yticks=[])
 start=t+dt.timedelta(hours=3*j);end=start+dt.timedelta(hours=3)
 say(left+160,top-11,f'{start:%d%H} - {end:%d%H}',12)
 q=d['Precip'][j];sn=d['Snow'][j];ra=d['Rain'][j];ice=d['IcePellets'][j]+d['FreezingRain'][j]
 a.contourf(X,Y,q,levels+[1000],colors=colors,antialiased=False)
 for field,hatch,col in [(np.minimum(q-levels[0]+1e-6,sn-.9*q),'---','#d900ad'),(np.minimum.reduce([q-levels[0]+1e-6,sn-.1*q,ra-.1*q]),'xxx','#85008a'),(np.minimum(q-levels[0]+1e-6,ice-.1*q),'///','#c20014')]:
  if field.max()<=0:continue
  mask=a.contourf(X,Y,field,[1e-7,1000],colors='none',hatches=[hatch])
  mask.set_edgecolor(col);mask.set_linewidth(0)
 a.add_collection(LineCollection(grid,colors='#858585',linewidths=.35,linestyles=(0,(7,7)),zorder=3))
 p=gaussian_filter(d['Pressure'][j]/100,2.3)
 cc=a.contour(X,Y,p,np.arange(920,1090,4),colors='#343434',linewidths=.55,zorder=4)
 a.clabel(cc,inline_spacing=1,fmt='%d',fontsize=6.8)
 for lines,c,l in layers:a.add_collection(LineCollection(lines,colors=c,linewidths=l,zorder=5))
 for fl,lab,c in [(maximum_filter,'H','#0c22b1'),(minimum_filter,'L','#da1111')]:
  ii,jj=np.where((fl(p,23)==p)&(abs(X)<690)&(abs(Y)<638))
  for i,k in zip(ii,jj):
   a.text(X[i,k],Y[i,k],lab+'\n'+str(round(p[i,k])),fontsize=8.2,ha='center',va='center',weight='bold',color=c,zorder=6,linespacing=.95,bbox=dict(fc='white',ec='none',alpha=.67,pad=.25))
 for l in [120,125,130]:
  xx,yy=proj(l,33);a.text(xx,-714,str(l)+'E',fontsize=6,ha='center',color='#737373')
 for l in [35,40,45]:
  xx,yy=proj(133.8,l);a.text(746,yy,str(l)+'N',fontsize=6,ha='right',color='#737373')
say(10,2550,'Source: ECCC MSC Datamart  ·  Natural Earth     |     DDHH - DDHH (KST)     |     Snow as water equivalent',9,align='left')
say(1326,2550,'GDPS  +006 – +087 h',9,align='right')
from PIL import Image
buf=io.BytesIO();fig.savefig(buf,format='png',dpi=225);plt.close(fig);buf.seek(0)
Image.open(buf).convert('RGB').quantize(256,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(sys.argv[3],format='PNG',optimize=True)
