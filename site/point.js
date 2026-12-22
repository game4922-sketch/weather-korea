(()=>{
const moist=[[-36.82, -37.44, -38.07, -38.71, -39.35, -40.0, -40.65, -41.31, -41.98, -42.64, -43.32, -44.0, -44.69, -45.38, -46.08, -46.79, -47.5, -48.22, -48.94, -49.67, -50.41, -51.15, -51.9, -52.66, -53.43, -54.2, -54.98, -55.77, -56.56, -57.37, -58.18, -59.0, -59.82, -60.66, -61.5, -62.36, -63.22, -64.09, -64.97, -65.86, -66.76, -67.67, -68.59, -69.52, -70.47, -71.42, -72.38, -73.36, -74.35, -75.35, -76.37, -77.4, -78.44, -79.49, -80.57, -81.65, -82.75, -83.87, -85.01, -86.16, -87.33, -88.52, -89.73, -90.96, -92.21, -93.48, -94.77, -96.09, -97.44, -98.81, -100.2, -101.63, -103.09, -104.58, -106.1, -107.66, -109.25, -110.89, -112.56, -114.28, -116.06, -117.88, -119.75, -121.69, -123.69, -125.76], [-31.8, -32.43, -33.06, -33.7, -34.35, -35.0, -35.66, -36.32, -36.99, -37.67, -38.35, -39.04, -39.73, -40.43, -41.14, -41.86, -42.58, -43.31, -44.04, -44.78, -45.53, -46.29, -47.05, -47.82, -48.6, -49.38, -50.18, -50.98, -51.79, -52.6, -53.43, -54.26, -55.11, -55.96, -56.82, -57.69, -58.57, -59.46, -60.36, -61.26, -62.18, -63.11, -64.05, -65.0, -65.97, -66.94, -67.93, -68.92, -69.93, -70.96, -71.99, -73.04, -74.11, -75.19, -76.28, -77.39, -78.52, -79.66, -80.82, -82.0, -83.2, -84.41, -85.65, -86.9, -88.18, -89.48, -90.8, -92.15, -93.53, -94.93, -96.35, -97.81, -99.3, -100.82, -102.38, -103.97, -105.6, -107.27, -108.99, -110.75, -112.56, -114.42, -116.34, -118.32, -120.36, -122.48], [-26.8, -27.43, -28.06, -28.7, -29.35, -30.0, -30.66, -31.32, -32.0, -32.67, -33.36, -34.05, -34.75, -35.45, -36.17, -36.89, -37.61, -38.35, -39.09, -39.84, -40.6, -41.36, -42.13, -42.91, -43.7, -44.5, -45.3, -46.12, -46.94, -47.77, -48.61, -49.46, -50.31, -51.18, -52.05, -52.94, -53.83, -54.74, -55.66, -56.58, -57.52, -58.47, -59.42, -60.39, -61.38, -62.37, -63.38, -64.39, -65.43, -66.47, -67.53, -68.6, -69.69, -70.79, -71.91, -73.04, -74.19, -75.36, -76.55, -77.75, -78.97, -80.22, -81.48, -82.76, -84.07, -85.4, -86.75, -88.13, -89.53, -90.96, -92.42, -93.91, -95.44, -96.99, -98.58, -100.21, -101.88, -103.59, -105.34, -107.14, -108.99, -110.89, -112.85, -114.88, -116.97, -119.13], [-21.84, -22.46, -23.08, -23.71, -24.35, -25.0, -25.65, -26.31, -26.98, -27.66, -28.34, -29.03, -29.73, -30.43, -31.15, -31.87, -32.59, -33.33, -34.08, -34.83, -35.59, -36.36, -37.14, -37.92, -38.72, -39.52, -40.33, -41.16, -41.99, -42.83, -43.68, -44.54, -45.4, -46.28, -47.17, -48.07, -48.98, -49.9, -50.83, -51.77, -52.73, -53.69, -54.67, -55.65, -56.66, -57.67, -58.69, -59.73, -60.79, -61.85, -62.93, -64.03, -65.14, -66.26, -67.4, -68.56, -69.74, -70.93, -72.14, -73.37, -74.62, -75.89, -77.18, -78.49, -79.83, -81.19, -82.57, -83.98, -85.41, -86.88, -88.37, -89.89, -91.45, -93.04, -94.67, -96.33, -98.03, -99.78, -101.57, -103.41, -105.3, -107.25, -109.26, -111.32, -113.46, -115.67], [-16.9, -17.51, -18.12, -18.74, -19.37, -20.0, -20.64, -21.29, -21.95, -22.61, -23.29, -23.97, -24.66, -25.36, -26.06, -26.78, -27.5, -28.23, -28.97, -29.72, -30.48, -31.25, -32.03, -32.82, -33.61, -34.42, -35.24, -36.06, -36.9, -37.74, -38.6, -39.46, -40.34, -41.23, -42.13, -43.04, -43.96, -44.89, -45.83, -46.79, -47.76, -48.74, -49.73, -50.73, -51.75, -52.78, -53.82, -54.88, -55.96, -57.04, -58.14, -59.26, -60.39, -61.54, -62.71, -63.89, -65.09, -66.31, -67.54, -68.8, -70.08, -71.38, -72.69, -74.04, -75.4, -76.79, -78.2, -79.64, -81.11, -82.61, -84.14, -85.69, -87.29, -88.91, -90.58, -92.28, -94.02, -95.81, -97.64, -99.52, -101.46, -103.45, -105.5, -107.62, -109.8, -112.06], [-12.01, -12.59, -13.18, -13.78, -14.39, -15.0, -15.62, -16.25, -16.89, -17.54, -18.19, -18.86, -19.53, -20.22, -20.91, -21.61, -22.32, -23.04, -23.77, -24.51, -25.26, -26.02, -26.79, -27.57, -28.36, -29.16, -29.97, -30.79, -31.63, -32.47, -33.33, -34.19, -35.07, -35.96, -36.87, -37.78, -38.71, -39.65, -40.6, -41.56, -42.54, -43.53, -44.54, -45.56, -46.59, -47.63, -48.69, -49.77, -50.86, -51.97, -53.09, -54.22, -55.38, -56.55, -57.74, -58.94, -60.17, -61.41, -62.68, -63.96, -65.27, -66.59, -67.94, -69.31, -70.71, -72.13, -73.57, -75.05, -76.55, -78.08, -79.64, -81.24, -82.87, -84.53, -86.24, -87.98, -89.76, -91.59, -93.47, -95.4, -97.38, -99.41, -101.51, -103.68, -105.92, -108.23], [-7.15, -7.7, -8.26, -8.83, -9.41, -10.0, -10.59, -11.2, -11.81, -12.43, -13.06, -13.7, -14.35, -15.01, -15.68, -16.35, -17.04, -17.74, -18.45, -19.17, -19.9, -20.64, -21.39, -22.15, -22.92, -23.71, -24.51, -25.32, -26.14, -26.97, -27.82, -28.68, -29.55, -30.44, -31.33, -32.25, -33.17, -34.11, -35.06, -36.03, -37.01, -38.01, -39.02, -40.04, -41.08, -42.14, -43.21, -44.3, -45.4, -46.53, -47.66, -48.82, -49.99, -51.18, -52.39, -53.62, -54.87, -56.14, -57.43, -58.74, -60.07, -61.43, -62.81, -64.21, -65.64, -67.09, -68.57, -70.08, -71.62, -73.19, -74.79, -76.42, -78.09, -79.8, -81.54, -83.33, -85.16, -87.03, -88.96, -90.93, -92.96, -95.05, -97.2, -99.42, -101.72, -104.09], [-2.32, -2.84, -3.37, -3.9, -4.45, -5.0, -5.56, -6.13, -6.71, -7.3, -7.89, -8.5, -9.11, -9.73, -10.37, -11.01, -11.67, -12.33, -13.01, -13.7, -14.39, -15.1, -15.83, -16.56, -17.3, -18.06, -18.83, -19.62, -20.41, -21.22, -22.05, -22.88, -23.74, -24.6, -25.48, -26.38, -27.29, -28.21, -29.16, -30.11, -31.09, -32.08, -33.08, -34.1, -35.14, -36.2, -37.28, -38.37, -39.48, -40.61, -41.76, -42.93, -44.11, -45.32, -46.55, -47.8, -49.07, -50.36, -51.67, -53.01, -54.37, -55.75, -57.16, -58.59, -60.05, -61.54, -63.06, -64.6, -66.18, -67.79, -69.43, -71.1, -72.82, -74.57, -76.36, -78.19, -80.07, -81.99, -83.97, -86.0, -88.08, -90.23, -92.44, -94.72, -97.07, -99.51], [2.5, 2.01, 1.52, 1.02, 0.51, 0.0, -0.52, -1.05, -1.59, -2.14, -2.69, -3.25, -3.83, -4.41, -5.0, -5.6, -6.22, -6.84, -7.47, -8.12, -8.77, -9.44, -10.12, -10.81, -11.51, -12.23, -12.96, -13.7, -14.45, -15.23, -16.01, -16.81, -17.62, -18.45, -19.3, -20.16, -21.04, -21.93, -22.85, -23.78, -24.72, -25.69, -26.67, -27.68, -28.7, -29.74, -30.8, -31.88, -32.99, -34.11, -35.26, -36.42, -37.61, -38.82, -40.06, -41.31, -42.6, -43.9, -45.23, -46.59, -47.97, -49.38, -50.81, -52.27, -53.77, -55.29, -56.84, -58.42, -60.04, -61.69, -63.37, -65.09, -66.85, -68.65, -70.49, -72.38, -74.31, -76.29, -78.32, -80.41, -82.55, -84.76, -87.04, -89.39, -91.81, -94.32], [7.3, 6.85, 6.4, 5.94, 5.47, 5.0, 4.52, 4.03, 3.54, 3.04, 2.52, 2.01, 1.48, 0.94, 0.4, -0.15, -0.72, -1.29, -1.87, -2.47, -3.07, -3.68, -4.31, -4.95, -5.6, -6.26, -6.93, -7.62, -8.32, -9.04, -9.76, -10.51, -11.27, -12.04, -12.83, -13.64, -14.46, -15.31, -16.17, -17.04, -17.94, -18.86, -19.8, -20.75, -21.73, -22.73, -23.76, -24.8, -25.87, -26.96, -28.08, -29.22, -30.39, -31.58, -32.8, -34.05, -35.32, -36.62, -37.95, -39.31, -40.7, -42.12, -43.57, -45.05, -46.56, -48.11, -49.69, -51.31, -52.96, -54.65, -56.38, -58.14, -59.95, -61.8, -63.7, -65.64, -67.63, -69.67, -71.77, -73.92, -76.14, -78.42, -80.77, -83.2, -85.7, -88.3], [12.1, 11.69, 11.28, 10.86, 10.43, 10.0, 9.56, 9.12, 8.66, 8.21, 7.74, 7.27, 6.79, 6.3, 5.81, 5.3, 4.79, 4.27, 3.74, 3.2, 2.66, 2.1, 1.53, 0.95, 0.37, -0.23, -0.85, -1.47, -2.1, -2.75, -3.41, -4.09, -4.78, -5.48, -6.2, -6.94, -7.69, -8.45, -9.24, -10.04, -10.87, -11.71, -12.57, -13.45, -14.36, -15.29, -16.24, -17.21, -18.21, -19.23, -20.29, -21.36, -22.47, -23.61, -24.77, -25.97, -27.2, -28.46, -29.75, -31.08, -32.44, -33.84, -35.27, -36.74, -38.25, -39.8, -41.39, -43.02, -44.69, -46.4, -48.16, -49.96, -51.81, -53.71, -55.66, -57.66, -59.71, -61.82, -63.98, -66.21, -68.51, -70.87, -73.31, -75.83, -78.43, -81.12], [16.92, 16.55, 16.17, 15.78, 15.39, 15.0, 14.6, 14.2, 13.78, 13.37, 12.95, 12.52, 12.08, 11.64, 11.19, 10.74, 10.28, 9.81, 9.33, 8.85, 8.35, 7.85, 7.34, 6.83, 6.3, 5.76, 5.22, 4.66, 4.09, 3.51, 2.92, 2.32, 1.71, 1.08, 0.44, -0.21, -0.88, -1.57, -2.26, -2.98, -3.71, -4.46, -5.23, -6.01, -6.82, -7.65, -8.5, -9.37, -10.26, -11.18, -12.13, -13.1, -14.1, -15.13, -16.19, -17.29, -18.41, -19.57, -20.77, -22.0, -23.28, -24.59, -25.95, -27.35, -28.79, -30.29, -31.83, -33.41, -35.05, -36.75, -38.49, -40.29, -42.15, -44.06, -46.04, -48.07, -50.17, -52.33, -54.56, -56.86, -59.24, -61.69, -64.22, -66.84, -69.55, -72.36], [21.76, 21.41, 21.07, 20.72, 20.36, 20.0, 19.64, 19.27, 18.89, 18.51, 18.13, 17.74, 17.35, 16.95, 16.54, 16.13, 15.71, 15.29, 14.86, 14.43, 13.98, 13.53, 13.08, 12.61, 12.14, 11.66, 11.18, 10.68, 10.18, 9.66, 9.14, 8.61, 8.06, 7.51, 6.95, 6.37, 5.78, 5.18, 4.57, 3.94, 3.31, 2.65, 1.98, 1.3, 0.59, -0.12, -0.86, -1.62, -2.39, -3.19, -4.01, -4.85, -5.72, -6.62, -7.54, -8.48, -9.46, -10.48, -11.52, -12.6, -13.72, -14.88, -16.08, -17.32, -18.61, -19.95, -21.34, -22.79, -24.3, -25.86, -27.49, -29.19, -30.95, -32.79, -34.7, -36.68, -38.75, -40.9, -43.14, -45.46, -47.88, -50.39, -53.0, -55.71, -58.52, -61.45], [26.62, 26.3, 25.98, 25.66, 25.33, 25.0, 24.67, 24.33, 23.98, 23.64, 23.29, 22.93, 22.57, 22.21, 21.84, 21.47, 21.09, 20.7, 20.32, 19.92, 19.52, 19.12, 18.7, 18.29, 17.86, 17.43, 17.0, 16.55, 16.1, 15.64, 15.18, 14.71, 14.22, 13.73, 13.23, 12.73, 12.21, 11.68, 11.14, 10.6, 10.04, 9.47, 8.88, 8.29, 7.68, 7.06, 6.42, 5.77, 5.1, 4.42, 3.72, 3.0, 2.26, 1.5, 0.72, -0.08, -0.91, -1.76, -2.64, -3.55, -4.48, -5.45, -6.46, -7.5, -8.58, -9.71, -10.87, -12.09, -13.36, -14.69, -16.07, -17.52, -19.04, -20.63, -22.31, -24.07, -25.93, -27.88, -29.94, -32.11, -34.39, -36.81, -39.35, -42.03, -44.85, -47.82], [31.5, 31.21, 30.91, 30.61, 30.31, 30.0, 29.69, 29.38, 29.06, 28.74, 28.42, 28.09, 27.76, 27.42, 27.09, 26.74, 26.4, 26.04, 25.69, 25.33, 24.96, 24.59, 24.22, 23.84, 23.45, 23.06, 22.67, 22.27, 21.86, 21.45, 21.03, 20.6, 20.17, 19.73, 19.28, 18.83, 18.37, 17.9, 17.42, 16.93, 16.44, 15.93, 15.42, 14.9, 14.36, 13.82, 13.26, 12.69, 12.11, 11.52, 10.92, 10.3, 9.66, 9.01, 8.35, 7.66, 6.96, 6.24, 5.5, 4.74, 3.96, 3.15, 2.31, 1.45, 0.56, -0.36, -1.31, -2.3, -3.33, -4.4, -5.52, -6.68, -7.9, -9.18, -10.51, -11.92, -13.41, -14.98, -16.64, -18.41, -20.29, -22.3, -24.44, -26.74, -29.22, -31.88], [36.41, 36.13, 35.85, 35.57, 35.29, 35.0, 34.71, 34.42, 34.12, 33.82, 33.52, 33.22, 32.91, 32.6, 32.28, 31.96, 31.64, 31.32, 30.99, 30.65, 30.31, 29.97, 29.63, 29.28, 28.92, 28.56, 28.2, 27.83, 27.46, 27.08, 26.69, 26.3, 25.91, 25.51, 25.1, 24.69, 24.27, 23.84, 23.41, 22.97, 22.52, 22.07, 21.61, 21.14, 20.66, 20.17, 19.68, 19.17, 18.66, 18.13, 17.59, 17.05, 16.49, 15.92, 15.34, 14.74, 14.13, 13.5, 12.87, 12.21, 11.54, 10.85, 10.14, 9.41, 8.65, 7.88, 7.08, 6.26, 5.41, 4.53, 3.61, 2.67, 1.68, 0.66, -0.41, -1.52, -2.69, -3.91, -5.2, -6.56, -7.99, -9.51, -11.13, -12.87, -14.73, -16.73], [41.33, 41.07, 40.81, 40.54, 40.27, 40.0, 39.73, 39.45, 39.17, 38.89, 38.6, 38.32, 38.03, 37.73, 37.43, 37.13, 36.83, 36.52, 36.22, 35.9, 35.58, 35.26, 34.94, 34.61, 34.28, 33.94, 33.6, 33.26, 32.91, 32.56, 32.2, 31.84, 31.47, 31.1, 30.72, 30.34, 29.95, 29.56, 29.16, 28.75, 28.34, 27.92, 27.5, 27.07, 26.63, 26.18, 25.73, 25.27, 24.8, 24.32, 23.83, 23.34, 22.83, 22.32, 21.79, 21.26, 20.71, 20.15, 19.58, 18.99, 18.4, 17.78, 17.16, 16.51, 15.85, 15.18, 14.48, 13.77, 13.03, 12.27, 11.49, 10.68, 9.85, 8.99, 8.09, 7.16, 6.2, 5.2, 4.15, 3.05, 1.91, 0.7, -0.56, -1.9, -3.32, -4.83]];
const canvas=$('chart'),c=canvas.getContext('2d'),buttons=[...document.querySelectorAll('.types button')],search=$('searchPlace'),lat=$('latitude'),lon=$('longitude'),run=$('cycles'),lead=$('lead'),msg=$('msg')
search.value='계룡';search.onfocus=()=>search.select()
let kind=1,places,selected='계룡',cacheKey='',fields,levels,serial=0,loaded=false,cur,choices=[],valid=false
const hours=[...Array.from({length:29},(_,i)=>i*3),...Array.from({length:26},(_,i)=>90+i*6)]
const stamp=h=>{let r=run.value;return new Date(Date.UTC(+r.slice(0,4),r.slice(4,6)-1,+r.slice(6,8),+r.slice(8)+9+h)).toISOString().slice(5,16).replace('-','/').replace('T',' ')}
async function get(url,bin=false){let res=await fetch(url,{cache:'no-store'});if(!res.ok)throw Error(url);return bin?res.arrayBuffer():res.json()}
function clear(){serial++;valid=false;$('pointSave').disabled=true;$('chartwrap').hidden=true;msg.textContent=''}
function choose(row){[selected,lat.value,lon.value]=row;search.value=selected;$('matches').replaceChildren();choices=[];generate()}
async function find(){
 let q=search.value.trim().replace(/\s/g,'');clear();selected='';choices=[];$('matches').replaceChildren()
 if(!q)return
 try{
 places??=get('places.json')
 let db=await places
 if(q!==search.value.trim().replace(/\s/g,''))return
 choices=db.filter(r=>r[0].replace(/\s/g,'').includes(q)).slice(0,50)
 if(!choices.length)msg.textContent='검색 결과가 없습니다. 지역 이름을 줄이거나 좌표를 입력하세요.'
 $('matches').replaceChildren(...choices.map(r=>{let b=document.createElement('button');b.type='button';b.textContent=r[0]+'  ·  '+r[1].toFixed(3)+', '+r[2].toFixed(3);b.onclick=()=>choose(r);return b}))
 }catch{places=null;msg.textContent='지역 목록을 불러올 수 없습니다. 좌표를 입력하세요.'}
}
search.oninput=find
lat.oninput=lon.oninput=()=>{search.value=selected='';choices=[];$('matches').replaceChildren();clear()}
$('location').onsubmit=e=>{e.preventDefault();if(search.value.trim()!==selected){if(choices.length===1||choices[0]?.[0]===search.value.trim()||choices[0]?.[0].replace(/특별자치시$|광역시$|특별시$/,'')===search.value.trim()||choices.filter(r=>r[0].split(' ').pop().startsWith(search.value.trim())).length===1&&choices[0][0].split(' ').pop().startsWith(search.value.trim()))choose(choices[0]);else msg.textContent='검색 목록에서 지역을 선택하세요.'}else generate()}
function setTime(){let old=lead.value;lead.replaceChildren(...hours.map(h=>new Option(stamp(h)+' KST  (+'+h+'h)',h)));lead.value=old||'0'}
async function generate(){
 clear()
 if(!run.value||!$('location').reportValidity())return
 if(search.value.trim()!==selected){msg.textContent='검색 목록에서 지역을 선택하세요.';return}
 let id=serial,i=Math.round(+lat.value/0.15)-212,j=Math.round(+lon.value/0.15)-800
 let key=run.value+'/'+i+'/'+j,dir='points-'+run.value+'/'
 msg.textContent='선택한 지점의 예보를 불러오는 중…'
 try{
 if(cacheKey!==key){
 let [meta,buf]=await Promise.all([get(dir+'meta.json'),get(dir+(i-i%4)+'-'+(j-j%4)+'.bin',true)])
 if(id!==serial)return
 if(meta.run!==run.value||buf.byteLength!==64*meta.rows.length)throw Error()
 let values=new Float32Array(buf),start=(i%4*4+j%4)*meta.rows.length
 let d={}
 meta.rows.forEach(([h,k],n)=>{(d[h]??={})[k]=values[start+n]})
 fields=d;levels=meta.levels;cacheKey=key
 }
 cur={name:selected||'입력 지점',lat:+lat.value,lon:+lon.value,glat:(i+212)*.15,glon:(j+800)*.15}
 draw()
 }catch(e){if(id===serial)msg.textContent='자료를 표시할 수 없습니다. 초기시각을 확인하고 다시 생성하세요.'}
}
function pick(k){kind=k;buttons.forEach((b,i)=>b.classList.toggle('on',i===k));$('soundingTime').hidden=k!==3;if(valid)draw();else if(loaded&&search.value.trim()===selected)generate()}
buttons.forEach((b,k)=>b.onclick=()=>pick(k))
run.onchange=()=>{setTime();generate()}
lead.onchange=()=>{if(valid)draw();else generate()}
for(let [name,delta] of [['earlier',-1],['later',1]])$(name).onclick=()=>{lead.selectedIndex=(lead.selectedIndex+delta+hours.length)%hours.length;lead.onchange()}
$('custom').onclick=async()=>{
 if(!$('finder').hidden){select(mode,true);return}
 halt();seq++;document.body.classList.remove('wt','big');document.body.classList.add('custom');$('custom').classList.add('on');$('custom').setAttribute('aria-expanded','true');$('finder').hidden=false
 tabs.forEach(b=>b.classList.remove('on'))
 if(!loaded){
 try{let runs=await get('point-runs.json');if(!runs.length)throw Error()
 run.replaceChildren(...runs.map(r=>new Option(r.slice(0,4)+'.'+r.slice(4,6)+'.'+r.slice(6,8)+' '+r.slice(8)+'Z',r)));setTime();loaded=true}
 catch{msg.textContent='지점 자료 준비 중입니다. 잠시 후 다시 열어 주세요.';return}
 }
 pick(kind)
}
canvas.onclick=()=>{canvas.style.width=canvas.style.width==='235%'?'100%':'235%'}
$('pointSave').onclick=()=>{if(!valid)return;let a=document.createElement('a');a.download='GDPS_'+run.value+'_'+cur.name+'_'+cur.lat.toFixed(3)+'_'+cur.lon.toFixed(3)+'_'+(kind===3?'SkewT_'+lead.value:buttons[kind].textContent)+'.png';a.href=canvas.toDataURL();a.click()}
const blue='#123bb3',red='#cd1829',green='#008149',ink='#132a3f',gray='#b8c6c6'
function text(x,y,s,size=15,color=ink,align='left',weight=400){c.font=weight+' '+size+'px Arial, sans-serif';c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)}
function line(points,color=ink,w=1,dash=[]){c.beginPath();let first=true;for(let [x,y] of points){if(!isFinite(x+y)){first=true;continue}if(first)c.moveTo(x,y);else c.lineTo(x,y);first=false}c.setLineDash(dash);c.strokeStyle=color;c.lineWidth=w;c.stroke();c.setLineDash([])}
function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function barb(x,y,u,v,len=23){
 if(!isFinite(u+v))return
 c.save();c.translate(x,y);c.rotate(Math.atan2(v,-u))
 let n=Math.round(Math.hypot(u,v)*1.943844/5)
 if(!n){c.beginPath();c.arc(0,0,2,0,7);c.strokeStyle=ink;c.stroke();c.restore();return}
 line([[0,0],[len,0]],ink,1.4)
 let a=len
 while(n>=10){c.beginPath();c.moveTo(a,0);c.lineTo(a+2,10);c.lineTo(a-5,0);c.fillStyle=ink;c.fill();a-=6;n-=10}
 while(n>=2){line([[a,0],[a+4,10]],ink,1.4);a-=3;n-=2}
 if(n)line([[a,0],[a+2,5]],ink,1.3)
 c.restore()
}
function at(h,k){return fields[h]?.[k]??NaN}
function profile(h){
 let ps=at(h,'Pressure_Sfc')/100
 let rows=[[ps,at(h,'AirTemp_AGL-2m')-273.15,at(h,'DewPoint_AGL-2m')-273.15,at(h,'WindU_AGL-10m'),at(h,'WindV_AGL-10m')]]
 for(let p of [...levels].reverse()){
 if(p>=ps)continue
 let f=k=>at(h,k+'_IsbL-'+String(p).padStart(4,'0')),t=f('AirTemp')-273.15
 rows.push([p,t,t-Math.max(0,f('DewPointDepression')),f('WindU'),f('WindV')])
 }
 return rows
}
function draw(){
 let h=+lead.value,step=[1,3,6][kind],end=[48,84,240][kind]
 let loc=cur.name+'  '+cur.lat.toFixed(3)+'°N, '+cur.lon.toFixed(3)+'°E    →    GDPS '+cur.glat.toFixed(2)+'°N, '+cur.glon.toFixed(2)+'°E'
 let when=stamp(kind===3?h:0)+(kind===3?' (+'+h+'h)':' – '+stamp(end))+' KST'
 canvas.width=2400;canvas.height=kind===3?1990:2480;c.scale(2,2);rect(0,0,1200,canvas.height/2,'white')
 text(600,28,kind===3?'Skew T – Log P DIAGRAM':'FORECAST METEOGRAM',32,'#111','center',700)
 rect(38,52,1124,81,'#fffde7');c.strokeStyle=ink;c.strokeRect(38,52,1124,81)
 text(52,76,loc,loc.length>66?15:18,ink,'left',700);text(1145,76,'ECCC GDPS 0.15°',19,blue,'right',700)
 text(52,110,'INIT   '+run.options[run.selectedIndex].text,18,blue);text(1145,110,'VALID   '+when,19,red,'right',700)
 if(kind===3)skew(h);else meteogram(step,end)
 msg.textContent=loc+' · '+when
 valid=true;$('chartwrap').hidden=$('finder').hidden;$('pointSave').disabled=false
}
function meteogram(step,end){
 let hs=Array.from({length:end/step+1},(_,i)=>i*step),up=hs.filter(h=>h%3===0)
 const X=h=>84+h/end*1040,Y=p=>180+(p-250)*.64
 function times(y,labels){
 for(let h of hs){let x=X(h),major=h%(step*(step===1?4:step===3?2:3))===0
 line([[x,y],[x,y+labels]],major?'#adbfbd':'#d6e5e2',1,[4,4])
 if(major&&y===180){text(x,162,stamp(h).replace('/','').slice(2,7).replace(' ',''),15,ink,'center');text(x,1180,stamp(h).slice(3,8).replace(' ',''),15,ink,'center')}
 }}
 times(180,500)
 for(let p of levels){line([[84,Y(p)],[1124,Y(p)]],gray,1,[4,4]);for(let x of [56,1150])text(x,Y(p),p,14,blue,'center')}
 let prof=up.map(h=>profile(h).reverse())
 c.save();c.beginPath();c.rect(84,180,1040,500);c.clip()
 // Interpolate temperature and dew point between adjacent model pressures.
 function sample(a,p){
 let j=a.findIndex(r=>r[0]>=p)
 if(j<0)return [NaN,NaN]
 if(!j)return a[0].slice(1,3)
 let r=a[j],l=a[j-1],w=(p-l[0])/(r[0]-l[0])
 return [1,2].map(i=>l[i]*(1-w)+r[i]*w)
 }
 for(let i=1;i<up.length;i++){
 let x=X(up[i-1]),dx=X(up[i])-x
 let last
 for(let p=250;p<=1030;p+=5){
 let now=[sample(prof[i-1],p),sample(prof[i],p)]
 if(last){
 let val=[...last,...now.slice().reverse()],xy=[[x,Y(p-5)],[x+dx,Y(p-5)],[x+dx,Y(p)],[x,Y(p)]]
 if(val.every(v=>isFinite(v[0]+v[1]))){
 let q=val.map(v=>v[0]-v[1])
 for(let a=0;a<8;a++){let w=(a+.5)/8,g=((q[0]+q[3])*(1-w)+(q[1]+q[2])*w)/2
 if(g<4)rect(x+dx*a/8,Y(p-5),dx/8+.25,3.4,g<2?'#8ddb91':'#d3f4c3')}
 let v=val.map(r=>r[0])
 for(let temp=Math.ceil(Math.min(...v)/2)*2;temp<=Math.max(...v);temp+=2){
 let pts=[]
 for(let b=0;b<4;b++){let n=(b+1)%4;if((v[b]<temp)===(v[n]<temp))continue
 let w=(temp-v[b])/(v[n]-v[b]);pts.push(xy[b].map((j,k)=>j+w*(xy[n][k]-j)))}
 if(pts.length>=2){line(pts.slice(0,2),red,temp===0?2.4:1.1)
 if(i%10===4&&temp%4===0&&pts.some(a=>a[0]===x))text(x,Y(p)-5,temp,12,red,'center')}
 if(pts.length===4)line(pts.slice(2),red)
 }
 }
 }
 last=now
 }
 }
 c.restore()
 prof.forEach((rows,i)=>rows.slice(0,-1).forEach(([p,t,d,u,v])=>barb(X(up[i]),Y(p),u,v,20)))
 c.strokeStyle=ink;c.strokeRect(84,180,1040,500)
 text(84,699,'hPa    |    기온 2℃ 간격',16,red);text(340,699,'습수 2 / 4℃ 미만',16,green);text(630,699,'바람깃 kt  ·  상층 '+(step===6?6:3)+'시간 간격',16)
 const arr=k=>hs.map(h=>at(h,k)),tc=arr('AirTemp_AGL-2m').map(v=>v-273.15),td=arr('DewPoint_AGL-2m').map(v=>v-273.15)
 let rain=arr('Precip-Accum'+step+'h_Sfc'),snow=arr('Snow-Accum'+step+'h_Sfc'),total=0
 const rh=tc.map((t,i)=>Math.min(100,100*Math.exp(17.67*(td[i]/(td[i]+243.5)-t/(t+243.5)))))
 function plot(n,title,series,zero=false){
 let y=738+n*92;times(y,69)
 text(84,y-11,title,15,ink,'left',700)
 c.strokeStyle=ink;c.strokeRect(84,y,1040,69)
 series.forEach(([vals,col,bars],j)=>{
 let v=vals.filter(Number.isFinite),mn=zero?0:Math.floor(Math.min(...v)-1),mx=Math.ceil(Math.max(...v)+1)
 if(n===3){mn=Math.floor(Math.min(...tc,...td)-1);mx=Math.ceil(Math.max(...tc,...td)+1)}
 let yy=a=>y+69-69*(a-mn)/(mx-mn),x=j?1133:75
 for(let z of [mn,mx])text(x,yy(z),z,14,col,j?'left':'right')
 let pts=hs.map((h,i)=>[X(h),yy(vals[i])])
 if(bars)pts.forEach(([x,b])=>{if(isFinite(b))rect(x-1040/hs.length*.7,b,1040/hs.length*.63,y+69-b,col)})
 else line(pts,col,2)
 pts.forEach(([x,b],i)=>{if(!isFinite(b))return
 if(!bars)rect(x-2,b-2,4,4,col)
 if((!j&&i%2===0&&!bars)||(bars&&vals[i]>=.05))text(x-(bars?10:0),Math.max(y+7,b-8),vals[i].toFixed(1),12,col,'center')})
 })
 }
 plot(0,'해면기압 hPa (청색)  /  상대습도 % (녹색)',[[arr('Pressure_MSL').map(x=>x/100),blue],[rh,green]])
 plot(1,step+'시간 강수 mm (청색)  /  초기부터 누적 mm (적색)   ·   기간 강설 수분환산 '+snow.slice(1).reduce((a,b)=>a+b,0).toFixed(1)+' mm',[[rain,blue,true],[rain.map((x,i)=>i?total+=x:0),red]],true)
 plot(2,'10 m 풍속 (청색)  /  돌풍 (적색)   m/s',[[hs.map(h=>Math.hypot(at(h,'WindU_AGL-10m'),at(h,'WindV_AGL-10m'))),blue],[arr('WindGust_AGL-10m'),red]],true)
 plot(3,'2 m 기온 (청색)  /  이슬점 (녹색)   ℃',[[tc,blue],[td,green]])
 text(600,1216,'일·시 (KST)    |    ECCC GDPS  ·  0.15°',18,ink,'center',700)
}
function skew(h){
 let rows=profile(h),[ps,t,td]=rows[0],gold='#a69060'
 const y=p=>164+748*Math.log(p/200)/Math.log(1050/200),x=(v,p)=>354+(v+42+34*Math.log(1000/p))*7.9
 c.save();c.beginPath();c.rect(354,164,708,748);c.clip()
 for(let a=-120;a<=60;a+=10){
 line([[x(a,1050),y(1050)],[x(a,200),y(200)]],a===0?blue:'#ceb885',a===0?1.6:1)
 }
 let pp=Array.from({length:86},(_,i)=>1050-i*10)
 for(let a=240;a<=480;a+=10)line(pp.map(p=>[x(a*(p/1000)**.2854-273.15,p),y(p)]),'#d9bd9a')
 for(let a of moist)line(pp.map((p,i)=>[x(a[i],p),y(p)]),'#87be99',1.2)
 for(let w of [.4,1,2,4,8,12,16,20,24]){
 line(pp.filter(p=>p>=500).map(p=>{let e=p*w/(622+w),f=Math.log(e/6.112);return [x(243.5*f/(17.67-f),p),y(p)]}),'#54ab7e',1,[6,6])}
 for(let p of [200,...levels])line([[354,y(p)],[1062,y(p)]],gold)
 line([[354,y(ps)],[1062,y(ps)]],blue,1.5,[8,3])
 for(let j of [1,2])line(rows.map(r=>[x(r[j],r[0]),y(r[0])]),red,3,j===1?[]:[8,5])
 c.restore();c.strokeStyle=gold;c.strokeRect(354,164,708,748)
 for(let p of [200,...levels])text(346,y(p),p,14,ink,'right')
 for(let a=-40;a<=40;a+=10)text(x(a,1050),931,a,15)
 for(let [p,t,d,u,v] of rows)barb(1134,y(p),u,v,45)
 text(1130,150,'kt',15,ink,'center')
 text(42,177,'PREDICTION ANALYSIS',20,ink,'left',700)
 text(42,212,'지상기압   '+ps.toFixed(1)+' hPa',17,blue)
 text(42,243,'2 m 기온   '+t.toFixed(1)+' ℃',17,red)
 text(42,274,'이슬점     '+td.toFixed(1)+' ℃',17,red)
 text(42,315,'hPa',15);text(126,315,'T',15);text(190,315,'Td',15);text(246,315,'° / kt',15)
 rows.forEach(([p,t,d,u,v],i)=>{
 let b=345+i*32;line([[35,b-16],[304,b-16]],gray)
 text(42,b,i?String(p):'SFC',15);text(155,b,t.toFixed(1),15,red,'right');text(220,b,d.toFixed(1),15,red,'right')
 let speed=Math.hypot(u,v)*1.943844
 text(301,b,(speed<.5?'–':Math.round((270-Math.atan2(v,u)*180/Math.PI)%360))+'/'+Math.round(speed),14,ink,'right')
 })
 text(42,758,'실선  기온  /  파선  이슬점',16,red)
 text(42,791,'건조단열선 · 등온선',16,'#946831')
 text(42,824,'습윤단열선 · 등포화혼합비선',16,green)
 text(42,857,'지상기압 · 0℃ 등온선',16,blue)
 text(42,898,'지상 아래 등압면 제외',15)
 text(600,970,'기온 (℃)  ·  기압 (hPa)   |   지상 및 250 hPa까지의 GDPS 등압면 예측값',17,ink,'center')
}
})()

