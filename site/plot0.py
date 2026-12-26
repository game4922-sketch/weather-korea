import sys,json
from pathlib import Path
levels=[250,300,400,500,600,700,800,850,925,950,1000]
import os,csv

os.environ['MPLCONFIGDIR']=os.path.abspath('.mpl')
from datetime import datetime,timedelta
import numpy as np, matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from PIL import Image
import metpy.calc as mp
from metpy.units import units
data=json.loads(Path(sys.argv[1]).read_text())
start=datetime.strptime(sys.argv[2],'%Y%m%d%H')
name,eng=sys.argv[4:6]
lat,lon,glat,glon=map(float,sys.argv[6:10])
x=np.arange(49);times=[start+timedelta(hours=int(h)+9) for h in x]
def field(key,init=None):
 return np.array([data[str(h)][key][0] if h or init is None else init for h in x],float)
temp=field('AirTemp_AGL-2m')-273.15
dew=field('DewPoint_AGL-2m')-273.15
sp=field('Pressure_Sfc')/100
msl=field('Pressure_MSL')/100
u,v,gust=[field('Wind'+k+'_AGL-10m') for k in ['U','V','Gust']]
speed=np.hypot(u,v);winddir=(270-np.degrees(np.arctan2(v,u)))%360
from scipy.interpolate import PchipInterpolator
from matplotlib.patches import Rectangle
from matplotlib.ticker import MaxNLocator
from matplotlib import font_manager

plt.rcParams.update({'font.family':['Liberation Sans','NanumGothic'],'axes.unicode_minus':False,'font.size':10,'hatch.linewidth':.45})
rh=field('RelativeHumidity_AGL-2m')
cloud=field('TotalCloudCover_Sfc')
pbl=field('PlanetaryBoundaryLayerHeight_Sfc')
depth=field('SnowDepth_Sfc')*100
prec,snow,rain,fz,ice=[field(k+'-Accum1h_Sfc',np.nan) for k in ['Precip','Snow','Rain','FreezingRain','IcePellets']]
wet=mp.wet_bulb_temperature(sp*units.hPa,temp*units.degC,dew*units.degC).to('degC').m
total=np.nancumsum(prec)
W,H=1360,1520
fig=plt.figure(figsize=(W/100,H/100))
def txt(l,t,s,size=12,c='black',align='left',**kw):
 fig.text(l/W,1-t/H,s,fontsize=size,color=c,ha=align,va='center',**kw)
txt(680,24,'FORECAST METEOGRAM',25,'black','center',family='Liberation Serif',weight='bold')
fig.add_artist(Rectangle((65/W,1-135/H),1230/W,88/H,transform=fig.transFigure,ec='black',fc='#ffffe6',lw=1.25))
txt(82,66,name+'   '+eng,17,'#1437ad',weight='bold')
txt(1277,66,'ECCC GDPS  (0.15°)     48 h',17,'#1437ad','right')
txt(82,96,start.strftime('Issued at %H UTC %d %b %Y'),16,'#c91515')
txt(1277,96,times[0].strftime('Valid  %H KST %d %b %Y')+times[-1].strftime('  –  %H KST %d %b %Y'),16,'#c91515','right')
txt(82,120,f'Point ({lat:.2f}°N, {lon:.2f}°E)     Grid ({glat:.2f}°N, {glon:.2f}°E)',12,weight='bold')
txt(1277,119,'초단기 시계열도     지상 1시간  /  상층 3시간',12,'black','right',weight='bold')
axs=[]
bounds=[(173,695),(730,829),(866,965),(1002,1077),(1114,1189),(1226,1327),(1364,1470)]
for i,(top,bot) in enumerate(bounds):
 a=fig.add_axes([88/W,1-bot/H,1184/W,(bot-top)/H]);axs.append(a)
 a.set_xlim(0,48);a.set_xticks(x[::3],[dt.strftime('%d%H') for dt in times[::3]])
 a.set_xticks(x,minor=True)
 a.tick_params(axis='x',labelbottom=i==6,labeltop=i==0,top=i==0,labelsize=12,pad=2)
 a.tick_params(axis='y',pad=6)
 a.set_axisbelow(True)
 a.grid(ls=(0,(5,4)),color='#96c99d',lw=.7)
 a.grid(which='minor',axis='x',ls=(0,(5,4)),color='#bedcc2',lw=.55)
 for q in [3,27]:a.axvline(q,color='#609477',lw=.9,alpha=.8)
 for e in a.spines.values():e.set_linewidth(1.1)
fullsp=sp.copy();sp=sp[::3];x=x[::3]
P=np.array(levels)
def pl(k):
 n={'t':'AirTemp','d':'DewPointDepression','u':'WindU','v':'WindV'}[k]
 return np.array([field(f'{n}_IsbL-{p:04}') for p in P])
T=pl('t')-273.15;gap=np.maximum(0,pl('d'))
a=axs[0]
a.set_ylim(1000,250)
a.fill_between(x,sp,1000,where=sp<1000,interpolate=True,color='#999999',zorder=8)
a.set_yticks([250,300,400,500,600,700,800,850,900,925,950,1000])
a.tick_params(axis='y',labelright=True,right=True,labelcolor='blue')
xx=np.linspace(0,48,289);yy=np.arange(250,1001,4)
def smooth(z):
 z=z.copy()
 for j in range(len(x)):
  good=(P<=sp[j])&np.isfinite(z[:,j])
  z[:,j]=np.interp(P,P[good],z[good,j])
 surface=PchipInterpolator(x,sp)(xx)
 return np.ma.masked_where(yy[:,None]>surface,PchipInterpolator(P,PchipInterpolator(x,z,axis=1)(xx),axis=0)(yy))

gg=smooth(gap)
a.contourf(xx,yy,gg,[-100,1,2,3,4],colors=['#3ec048','#76d677','#aee8ac','#dcf6da'],antialiased=False)
hatch=a.contourf(xx,yy,gg,[-1,2,4],colors='none',hatches=['++++','---'])
hatch.set_edgecolor('#1fa826');hatch.set_linewidth(0)
lvs=[1,2,3,4,8];lcols=['#006012','#007c15','#24962c','#009600','#44ad42']
c=a.contour(xx,yy,gg,lvs,colors=lcols,linewidths=[.85,1.15,.65,1.65,.75])
placed=[]
for t in a.clabel(c,fmt='%d',fontsize=8,inline=True,inline_spacing=1):
 placed.append((t.get_text().strip(),)+tuple(t.get_position()))
xspan=xx[-1]-xx[0];yspan=750.0
for lv,col,segs in zip(lvs,lcols,c.allsegs):
 if lv not in (1,2,3,4) or not segs:continue
 key=str(lv)
 for seg in sorted(segs,key=len,reverse=True):
  if len(seg)<(4 if lv in (1,2) else 10):continue
  if any(k==key and abs(px-seg[len(seg)//2][0])/xspan<.12 and abs(py-seg[len(seg)//2][1])/yspan<.14 for k,px,py in placed):continue
  pt=None
  for idx in (len(seg)//2,len(seg)//3,2*len(seg)//3,0):
   px,py=float(seg[idx][0]),float(seg[idx][1])
   if py<270 or py>985:continue
   if all(abs(px-ox)/xspan>.032 or abs(py-oy)/yspan>.032 for _,ox,oy in placed):pt=(px,py);break
  if pt is None and lv in (1,2) and not any(k==key for k,_,_ in placed):
   px,py=float(seg[len(seg)//2][0]),float(seg[len(seg)//2][1]);pt=(px,py)
  if pt is not None:
   a.text(pt[0],pt[1],key,color=col,fontsize=8,ha='center',va='center',zorder=7)
   placed.append((key,pt[0],pt[1]))
   if sum(1 for k,_,_ in placed if k==key)>=(4 if lv in (1,2) else 3):break
ct=a.contour(xx,yy,smooth(T),np.arange(-68,36,2),colors='#da2525',linewidths=.76,linestyles='solid')
a.clabel(ct,ct.levels[::2],fmt='%d',fontsize=9,inline_spacing=2)
a.barbs(x,P,np.ma.masked_where(P[:,None]>sp,pl('u')*1.94384),np.ma.masked_where(P[:,None]>sp,pl('v')*1.94384),length=6.2,linewidth=.55,color='black',clip_on=False,barbcolor='black',pivot='middle')
x=np.arange(49)
blue='#123ac6';green='#008033';red='#c72821'
a.set_ylim(1015,229);a.tick_params(axis='y',pad=9);a.tick_params(axis='y',labelsize=9)
def legend(i,labels):
 l=88
 for label,c,advance in labels:
  txt(l,bounds[i][0]-17,label,11,c,weight='bold')
  l+=advance
legend(1,[('해면기압  (hPa)',blue,185),('상대습도  (%)',green,170)])
legend(2,[('전운량  (%)',blue,185),('경계층 높이  (m)',green,200)])
legend(3,[('1시간 강수량  (mm)',blue,185),('비','#1970d6',48),('눈','#e07808',48),('어는 비','#bc2190',85),('얼음싸라기','#7045ac',140),('누적강수량  (mm)',green,170)])
legend(4,[('적설 깊이  (cm)','#cb6400',185)])
legend(5,[('10m 풍속  (m/s)',blue,185),('돌풍  (m/s)',green,150),('바람깃  (kt)','black',120)])
legend(6,[('기온  (°C)',blue,185),('이슬점  (°C)',green,150),('습구온도  (°C)','#8848ab',130)])
txt(29,433,'기압 (hPa)     /     기온 (°C)     /     이슬점차 (°C)     /     바람깃 (kt)',11,'black','center',rotation=90)
txt(1342,433,'습수 4°C 이하 채색 (1·2·3·4°C)   /   8°C 선만   /   2°C 이하 격자',11,green,'center',rotation=90)
def twin(i,ylim,c=green):
 a=axs[i];b=a.twinx();a.set_zorder(2);a.patch.set_visible(False)
 b.set_ylim(*ylim);b.yaxis.set_major_locator(MaxNLocator(nbins=4));b.tick_params(axis='y',colors=c)
 a.tick_params(axis='y',colors=blue);a.yaxis.set_major_locator(MaxNLocator(nbins=4))
 return a,b
def line(a,y,c=blue,shade=None):
 if shade:a.fill_between(x,a.get_ylim()[0],y,color=shade,alpha=.48)
 a.plot(x,y,color=c,lw=1.35,marker='o',ms=3.3,mec='none',mfc=red if c==blue else '#ce02ae',clip_on=False)
def labels(a,y,fmt='.1f',c='black',base=False,every=1):
 lo,hi=a.get_ylim()
 for j in range(0,len(y),every):
  q=y[j]
  py=lo+(.06 if j%2==0 else .043)*(hi-lo) if base else q+(.10 if q<lo+.86*(hi-lo) else -.12)*(hi-lo)
  a.text(j,py,format(q,fmt),ha='center',va='center',fontsize=8.3,color=c,clip_on=False)
a,b=twin(1,(0,105));a.set_ylim(np.floor(min(msl))-3,np.ceil(max(msl))+1)
line(a,msl);line(b,rh,green,'#fff698');labels(a,msl,base=True,every=2);labels(b,rh,'.0f','#942727')
a,b=twin(2,(0,np.ceil(max(pbl)*1.25/100)*100));a.set_ylim(0,105)
line(a,cloud);line(b,pbl,green,'#ceefb3');labels(b,pbl,'.0f','#7d2727',every=2)
a,b=twin(3,(0,1))
amount=prec
period=1
wet=amount>=.1
def rain_axis(ax,peak):
 tick=max(1,int(np.ceil(peak*1.35*10/4)))/10
 ax.set_ylim(0,4*tick)
 ax.set_yticks(np.arange(5)*tick,labels=[f'{j*tick:.1f}' for j in range(5)])
rain_peak=max(np.nanmax(amount),np.nanmax(total))
for ax in (a,b): rain_axis(ax,rain_peak)
for j in range(1,len(x)):
 if float(np.float32(.01))<=amount[j]<.1:
  a.text(x[j],0,'0.0',va='top',ha='center',fontsize=6.6 if period==6 else 7.5,color='#505b65',clip_on=False)
if not wet.any() and total[-1]<.1:
 a.text(.5,.5,'No Rain' if total[-1]==0 else 'No precipitation ≥ 0.1 mm',transform=a.transAxes,ha='center',va='center',color='blue',fontsize=12)
else:
 acc=np.zeros(len(x))
 for q,col in zip([rain,snow,fz,ice],['#1970d6','#e07808','#bc2190','#7045ac']):
  a.bar(x[wet],q[wet],bottom=acc[wet],width=.78,clip_on=False,color=col);acc[wet]+=q[wet]
 b.plot(x,np.where(total>=.1,total,np.nan),color='green',lw=1.3)
 for j in range(1,len(x)):
  if wet[j]:
   a.text(x[j],0,f'{amount[j]:.1f}',va='top',ha='center',fontsize=6.6 if period==6 else 7.5,clip_on=False)
  if total[j]>=.1 and (wet[j] or j==len(x)-1 and not wet[j-1]):
   b.plot(x[j],total[j],'o',ms=3,color='red',clip_on=False)
   b.annotate(f'{total[j]:.1f}',(x[j],total[j]),xytext=(0,5 if j%2 or period!=6 else 11),textcoords='offset points',ha='center',va='bottom',fontsize=7,color='#932222',bbox=dict(fc='white',ec='none',alpha=.8,pad=.1))
a=axs[4]
a.tick_params(axis='y',colors='#cb6400')
show=np.isfinite(depth)&(depth>0)
rain_axis(a,max(depth[show],default=0))
if np.all(depth==0):
 a.text(.5,.5,'적설 깊이 0 cm',transform=a.transAxes,ha='center',va='center',color='#cb6400',fontsize=13,backgroundcolor='white')
else:
 a.bar(x[show],depth[show],width=.74,clip_on=False,color='#e07808',zorder=2)
 for j in np.flatnonzero(show):
  label='<0.1' if depth[j]<.1-1e-7 else f'{depth[j]:.1f}'
  a.text(x[j],0,label,va='top',ha='center',fontsize=min(7.5,29/len(label)),clip_on=False)
hi=np.ceil(max(gust)*1.6)
a,b=twin(5,(0,hi));a.set_ylim(0,hi)
line(a,speed,blue,'#9aeaea');line(b,gust,green,'#fff698');labels(a,speed,base=True,every=2);labels(b,gust,c='#882222')
a.barbs(x,np.full(49,hi*.86),u*1.94384,v*1.94384,length=5,linewidth=.7,clip_on=False)
a=axs[6];a.set_ylim(np.floor(min(dew))-2,np.ceil(max(temp))+4);a.yaxis.set_major_locator(MaxNLocator(nbins=5))
a.tick_params(axis='y',labelright=True,right=True,labelcolor=blue)
a.axhline(0,color='#7494c2',lw=.8);line(a,temp,blue,'#ffdfae');labels(a,temp)
a.plot(x,dew,color=green,lw=1.4);a.plot(x,wet,color='#8848ab',lw=1.35,ls='--')
txt(680,1508,'Time ( KST )',15,'black','center',family='Liberation Serif',weight='bold')
txt(88,1507,'가로축  일·시   |   2003 = 20일 03시',10)
txt(1272,1507,'ECCC  /  MSC Datamart',10,'black','right')
import io
buf=io.BytesIO();fig.savefig(buf,format='png',dpi=180);plt.close(fig);buf.seek(0)
Image.open(buf).convert('RGB').quantize(256,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(sys.argv[3],format='PNG',optimize=True)
