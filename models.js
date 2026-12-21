// Orthographic views of the studio print files. Depth buffer keeps overlapping shells in order.
function renderStudy(canvas, mesh, degrees, elevation){
 const [vertices,faces]=mesh, w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d');
 const img=ctx.createImageData(w,h), pixels=img.data,zbuf=new Float32Array(w*h).fill(-Infinity);
 const a=degrees*Math.PI/180,e=elevation*Math.PI/180,c=Math.cos(a),s=Math.sin(a),ce=Math.cos(e),se=Math.sin(e);
 const ext=[0,1,2].map(i=>{const vs=vertices.map(v=>v[i]);return [Math.min(...vs),Math.max(...vs)]});
 const [cx,cy,cz]=ext.map(([lo,hi])=>(lo+hi)/2);
 const scale=h*.76/Math.max(...ext.map(([lo,hi])=>hi-lo));
 const points=vertices.map(([x,y,z])=>{
  x-=cx;y-=cy;z-=cz;
  const d=x*s+y*c;
  return [w/2+scale*(x*c-y*s),h/2-scale*(z*ce+d*se),z*se-d*ce]
 });
 const colors=[[235,217,182],[203,139,89],[128,167,166]];
 for(const [i,j,k,p] of faces){
  const [x,y,z]=points[i],[xx,yy,zz]=points[j],[xxx,yyy,zzz]=points[k];
  const u=xx-x,v=yy-y,b=xxx-x,d=yyy-y,l=(zz-z)*scale,m=(zzz-z)*scale;
  const nz=u*d-v*b,nx=v*m-l*d,ny=l*b-u*m;
  if(Math.abs(nz)<.00001)continue;
  const light=.41+.61*Math.max(0,Math.sign(nz)*(-nx*.48-ny*.76+nz*.42)/Math.hypot(nx,ny,nz));
  const rgb=colors[p].map(col=>col*light);
  const top=Math.max(0,Math.ceil(Math.min(y,yy,yyy))),bottom=Math.min(h-1,Math.floor(Math.max(y,yy,yyy)));
  const left=Math.max(0,Math.ceil(Math.min(x,xx,xxx))),right=Math.min(w-1,Math.floor(Math.max(x,xx,xxx)));
  for(let row=top;row<=bottom;row++)for(let col=left;col<=right;col++){
   const q=((col-x)*d-(row-y)*b)/nz,r=((row-y)*u-(col-x)*v)/nz;
   if(q<-.000001||r<-.000001||q+r>1.000001)continue;
   const depth=z+q*(zz-z)+r*(zzz-z),index=row*w+col;
   if(depth<=zbuf[index])continue;
   zbuf[index]=depth;
   const t=index*4;pixels[t]=rgb[0];pixels[t+1]=rgb[1];pixels[t+2]=rgb[2];pixels[t+3]=255
  }
 }
 ctx.putImageData(img,0,0)
}
function modelPlate(id){
 const title=id==='pond'?'The Pond':'The Nautilus';
 return '<figure class="fabrication" data-model="'+id+'"><div class="modelStage"><canvas width="1200" height="820" role="img" aria-label="'+title+' scale model"></canvas><div class="modelLabel">'+title+' · '+(id==='pond'?'STL':'3MF')+'</div></div><div class="modelControls"><label>Rotate <input aria-label="Rotate '+title+'" type="range" min="-180" max="180" value="'+(id==='pond'?'24':'-44')+'"></label><button aria-pressed="false">Top view</button></div><figcaption>Interactive rendering from the studio print file · '+(id==='pond'?'Table form, 50.8 mm long':'Desk, side screens and segmented canopy')+'</figcaption></figure>'
}
function setupModels(){
 for(const plate of document.querySelectorAll('.fabrication')){
  const key=plate.dataset.model,canvas=plate.querySelector('canvas'),range=plate.querySelector('input'),button=plate.querySelector('button');
  let top=false,frame;
  const draw=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(plate.isConnected&&window[key+'Mesh'])renderStudy(canvas,window[key+'Mesh'],+range.value,top?90:26)})};
  range.oninput=draw;button.onclick=()=>{top=!top;button.textContent=top?'Angle view':'Top view';button.setAttribute('aria-pressed',String(top));draw()};
  if(window[key+'Mesh'])draw();else{
   const script=document.createElement('script');script.src=key+'.js';script.onload=draw;script.onerror=()=>plate.remove();document.head.append(script)
  }
 }
}
