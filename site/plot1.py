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
x=np.arange(0,85,3);times=[start+timedelta(hours=int(h)+9) for h in x]
def field(key,init=None):
 return np.array([data[str(h)][key][0] if h or init is None else init for h in x],float)
temp=field('AirTemp_AGL-2m')-273.15
dew=field('DewPoint_AGL-2m')-273.15
sp=field('Pressure_Sfc')/100
msl=field('Pressure_MSL')/100
u,v,gust=[field('Wind'+k+'_AGL-10m') for k in ['U','V','Gust']]
speed=np.hypot(u,v);winddir=(270-np.degrees(np.arctan2(v,u)))%360
rh=mp.relative_humidity_from_dewpoint(temp*units.degC,dew*units.degC).m*100
rain=field('Precip-Accum3h_Sfc',np.nan);sf=field('Snow-Accum3h_Sfc',np.nan)
total=np.nancumsum(rain)
cp0=field('ConvectivePrecip-Accum_Sfc',0)
assert all(data[str(h)]['ConvectivePrecip-Accum_Sfc'][1]==0 for h in x[1:])
cp=np.diff(cp0,prepend=np.nan)
P=np.array(levels)
def pl(k):
 n={'t':'AirTemp','d':'DewPointDepression','u':'WindU','v':'WindV'}[k]
 return np.array([field(f'{n}_IsbL-{p:04}') for p in P])
T=pl('t')-273.15;gap=np.maximum(0,pl('d'))
pw=[];cape=[]
for j,s in enumerate(sp):
 keep=(P<s-.1)&np.isfinite(gap[:,j])&np.isfinite(T[:,j])
 pr=np.r_[s,P[keep][::-1]]*units.hPa
 tt=np.r_[temp[j],T[keep,j][::-1]]*units.degC
 td=np.r_[dew[j],(T-gap)[keep,j][::-1]]*units.degC
 pw.append(mp.precipitable_water(pr,td).m)
 cape.append(mp.most_unstable_cape_cin(pr,tt,td)[0].m)
print('totals',total[-1],np.nansum(sf),np.nanmin(cp),'gust',max(gust),'cape',max(cape))
plt.rcParams.update({'font.family':'Liberation Sans','font.size':10,'axes.unicode_minus':False,'hatch.linewidth':.4})
from scipy.interpolate import PchipInterpolator
from matplotlib.font_manager import FontProperties
from matplotlib.ticker import MaxNLocator
from matplotlib.patches import Patch,Rectangle
ko=FontProperties(family='NanumGothic',weight='bold',size=16)
fig=plt.figure(figsize=(9.04,12.8),dpi=100)
def text(px,py,s,c='black',sz=11,**kw):
 fig.text(px/904,1-py/1280,s,color=c,fontsize=sz,**kw)
def title(px,py,s,sz):
 text(px,py,s,sz=sz,family='Liberation Serif',weight='bold')
text(452,25,'FORECAST METEOGRAM',sz=23,family='Liberation Serif',ha='center',weight='bold')
fig.add_artist(Rectangle((55/904,1-115/1280),814/904,81/1280,transform=fig.transFigure,ec='black',fc='#ffffe6',lw=1.25))
text(65,60,'POINT',sz=17)
text(205,60,name,'blue',fontproperties=ko)
text(860,60,'ECCC GDPS (0.15°)   84 h','blue',15,ha='right')
text(65,87,f'Issued at {start:%H}UTC {start:%d %b %Y}','#cf0000',14)
text(860,87,f'Valid : {times[0]:%H}KST {times[0]:%d %b %Y} - {times[-1]:%H}KST {times[-1]:%d %b %Y}','#cf0000',13,ha='right')
text(859,109,'3-hourly',sz=12,ha='right')
title(65,109,f'POSITION := Point({lat:.3f}, {lon:.3f}), Grid({glat:.2f}, {glon:.2f})',13)
axs=[]
for i,(top,bot) in enumerate([(152,659),(675,774),(789,888),(904,1003),(1019,1118),(1134,1233)]):
 a=fig.add_axes([68/904,1-bot/1280,792/904,(bot-top)/1280])
 axs.append(a)
 a.set_xlim(0,84)
 a.set_xticks(x[::2],[dt.strftime('%d%H') for dt in times[::2]])
 a.set_xticks(x,minor=True)
 a.tick_params(axis='x',labelbottom=i==5,labeltop=i==0,top=i==0,labelsize=11,pad=-1,length=4)
 a.tick_params(axis='y',pad=3,labelsize=9 if i else 10)
 a.set_axisbelow(True)
 a.grid(ls=(0,(5,4)),color='#a3cca3',alpha=.75,lw=.68)
 a.grid(which='minor',axis='x',ls=(0,(5,4)),color='#b6dcb8',lw=.62)
 for edge in a.spines.values():edge.set_linewidth(1.15)
a=axs[0]
a.set_ylim(1000,250)
a.fill_between(x,sp,1000,where=sp<1000,interpolate=True,color='#999999',zorder=8)
a.set_yticks([250,300,400,500,600,700,800,850,900,925,950,1000])
a.tick_params(axis='y',labelright=True,right=True,labelcolor='blue')
xx=np.linspace(0,84,337);yy=np.arange(250,1001,4)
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
a.barbs(x,P[1:],np.ma.masked_where(P[1:,None]>sp,pl('u')[1:]*1.94384),np.ma.masked_where(P[1:,None]>sp,pl('v')[1:]*1.94384),length=5.7,linewidth=.55,color='black',clip_on=True,barbcolor='black',pivot='middle')
def side(i,left,right='',lc='black',rc='#aa2727'):
 yc=axs[i].get_position().y0+axs[i].get_position().height/2
 for px,s,col in [(11,left,lc),(27,right,rc)]:
  fig.text(px/904,yc,s,color=col,rotation=90,ha='center',va='center',fontsize=9)
side(0,'Pressure(hPa:B), Temp(C:R), Wind(kts), T-Td (G)','T-Td ≤ 4: Shade (1–4°C),  4: Bold,  8: Line',rc='#008c18')
def second(i):
 b=axs[i].twinx()
 b.tick_params(axis='y',colors='#942626',pad=5,labelsize=9)
 b.yaxis.set_major_locator(MaxNLocator(nbins=4))
 return b
def limits(a,y,step):
 lo=np.floor((min(y)-.1)/step)*step;hi=np.ceil((max(y)+.1)/step)*step
 a.set_yticks(np.arange(lo,hi+step*.1,step));a.set_ylim(lo,hi)
def line(a,y,col='blue',dot='red',fill=None):
 if fill:a.fill_between(x,a.get_ylim()[0],y,color=fill,alpha=.5)
 a.plot(x,y,color=col,lw=1.3,marker='o',ms=3.4,mec='none',mfc=dot,clip_on=False)
def nums(a,y,fmt='.1f',base=False,col='#902323',zero=True):
 lo,hi=a.get_ylim()
 for j,(h,vv) in enumerate(zip(x,y)):
  if not np.isfinite(vv) or (not zero and vv==0):continue
  if base:
   height=lo+(hi-lo)*(.065 if j%2==0 else -.075)
  else:
   height=vv+(hi-lo)*(.085 if vv<lo+.87*(hi-lo) else -.10)
  a.text(h,height,format(vv,fmt),ha='center',va='center',color=col,fontsize=8.4,clip_on=False)
a=axs[1];b=second(1);a.set_zorder(2);a.patch.set_visible(False);side(1,'MSLP (hPa)','RH (%)')
limits(a,msl,3);b.set_ylim(0,105);b.set_yticks([0,25,50,75,100])
a.tick_params(axis='y',labelsize=8);line(a,msl);line(b,rh,'green','magenta','#fffca7');nums(b,rh,'.0f');nums(b,msl,base=True,col='black')
a=axs[2];b=second(2);a.set_zorder(2);a.patch.set_visible(False);side(2,'PW 250 (mm)','MUCAPE (J/kg)')
a.set_ylim(0,max(4,np.ceil(max(pw)/4)*4));a.yaxis.set_major_locator(MaxNLocator(nbins=4))
line(a,pw);nums(a,pw,base=True,col='black')
if 'cape' in globals():
 b.set_ylim(0,max(4,max(cape)*1.22));line(b,cape,'green','magenta','#88ed95');nums(b,cape,'.0f',zero=False)
 if max(cape)==0:b.text(.5,.21,'MUCAPE = 0 J/kg',ha='center',transform=b.transAxes,color='#902323')
else:b.set_yticks([])
a=axs[3];b=second(3);side(3,'3h precip (mm)','Total (mm)')
amount=rain
period=3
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
 for shift,series,color,lab in [(-1,sf,'#ff9700','SF'),(1,cp,'#24bfe6','CP'),(0,amount,'#6552c8','TP')]:
  shown=wet&(series>=.1)
  a.bar(x[shown]+shift*period*.29,series[shown],width=period*.27,clip_on=False,color=color,edgecolor='#202088',linewidth=.5,label=lab)
 if wet.any():a.legend(loc='upper left',fontsize=7,labelspacing=.05,borderpad=.18,handlelength=.7,edgecolor='black',fancybox=False)
 b.plot(x,np.where(total>=.1,total,np.nan),color='green',lw=1.3)
 for j in range(1,len(x)):
  if wet[j]:
   a.text(x[j],0,f'{amount[j]:.1f}',va='top',ha='center',fontsize=6.6 if period==6 else 7.5,clip_on=False)
  if total[j]>=.1 and (wet[j] or j==len(x)-1 and not wet[j-1]):
   b.plot(x[j],total[j],'o',ms=3,color='red',clip_on=False)
   b.annotate(f'{total[j]:.1f}',(x[j],total[j]),xytext=(0,5 if j%2 or period!=6 else 11),textcoords='offset points',ha='center',va='bottom',fontsize=7,color='#932222',bbox=dict(fc='white',ec='none',alpha=.8,pad=.1))
a=axs[4];b=second(4);side(4,'Sfc wind (m/s)','Gust (m/s)')
a.set_ylim(0,np.ceil(max(max(gust)*1.45,max(speed)*1.7)));a.yaxis.set_major_locator(MaxNLocator(nbins=5,integer=True))
b.set_ylim(0,a.get_ylim()[1]);line(b,gust,"green","magenta","#fffba3");nums(b,gust);a.set_zorder(2);a.patch.set_visible(False)
line(a,speed,fill='#79e3ea');nums(a,speed,base=True,col='black')
a.barbs(x,np.full(len(x),a.get_ylim()[1]*.86),u*1.94384,v*1.94384,length=5.3,linewidth=.8,clip_on=False)
a=axs[5];side(5,'Temp (C)')
limits(a,temp,3);a.tick_params(axis='y',labelright=True,right=True,labelcolor='blue')
line(a,temp,fill='#ffdda7');nums(a,temp,col='black')
text(452,1276,'Time ( KST )',sz=16,family='Liberation Serif',weight='bold',ha='center')
text(860,1270,'ECCC MSC Datamart',sz=9,ha='right')
import io
buf=io.BytesIO();fig.savefig(buf,format='png',dpi=200);plt.close(fig);buf.seek(0)
Image.open(buf).convert('RGB').quantize(256,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE).save(sys.argv[3],format='PNG',optimize=True)
