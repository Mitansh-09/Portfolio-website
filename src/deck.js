import { WebGLRenderer, Scene, PerspectiveCamera, CanvasTexture, SRGBColorSpace,
  Group, Mesh, MeshBasicMaterial, BoxGeometry } from 'three';

// A different plotted cover for each case study. Keep texture generation off the scroll path.
function cover(project, i) {
  const sheet = document.createElement('canvas');
  sheet.width = 1200;
  sheet.height = 800;
  const c = sheet.getContext('2d');
  c.fillStyle = ['#ff580e','#f2efe5','#191919'][i];
  c.fillRect(0,0,1200,800);
  c.fillStyle = c.strokeStyle = i === 2 ? '#f5f2e8' : '#111';
  c.lineWidth = 3;
  c.strokeRect(32,32,1136,736);
  c.font = 'bold 102px Arial';
  c.fillText(project.name,64,156);
  c.font = '32px monospace';
  c.fillText('MD / 0' + (i+1),965,132);
  c.fillRect(64,202,1072,3);
  for (let j=0; j<60; j++) {
    const t = j/59;
    c.beginPath();
    if (i===0) c.ellipse(333+535*t,465+64*Math.sin(2*Math.PI*t),230,104,.9+Math.PI*t,0,Math.PI*2);
    if (i===1) c.roundRect(80+13*j,310+78*Math.sin(6*t),260,318,65);
    if (i===2) c.ellipse(600,471,465-215*t,68+.5*j,t*Math.PI,0,Math.PI*2);
    c.stroke();
  }
  for(let x=64;x<246;x+=9) c.fillRect(x,680,x%7+1,50);
  c.textAlign = 'right';
  c.fillText(project.type.toUpperCase(),1136,722);
  const map = new CanvasTexture(sheet);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function mount(root, projects, lost) {
  const canvas = root.querySelector('canvas');
  const renderer = new WebGLRenderer({canvas,alpha:true,antialias:true});
  const camera = new PerspectiveCamera(34,1,.1,50);
  const scene = new Scene(), group = new Group();
  scene.add(group);
  const shape = new BoxGeometry(3,2,.036);
  const edge = new MeshBasicMaterial({color:0x797671});
  const stack = projects.map((p,i) => {
    const face = new MeshBasicMaterial({map:cover(p,i)});
    const mesh = new Mesh(shape,[edge,edge,edge,edge,face,face]);
    group.add(mesh);
    return mesh;
  });
  let x=0,y=0,frame=0,index=0;
  const gx=root.querySelector('.gx'), gy=root.querySelector('.gy');
  function render() {
    frame=0;
    const dx=-.17-y*.32-group.rotation.x, dy=-.24+x*.42-group.rotation.y;
    group.rotation.x+=dx*.14;
    group.rotation.y+=dy*.14;
    renderer.render(scene,camera);
    if(Math.abs(dx)+Math.abs(dy)>.001) schedule();
  }
  function schedule() { if(!frame) frame=requestAnimationFrame(render); }
  function select(next) {
    index=next;
    stack.forEach((card,i)=>{
      const level=(i+3-index)%3;
      card.position.set(.04-level*.02,level*.22-.16,-level*.14);
      card.rotation.z=.085-level*.16;
    });
    group.rotation.y=-.46;
    schedule();
  }
  function move(e) {
    if(e.pointerType!=='mouse') return;
    const b=root.getBoundingClientRect();
    x=(e.clientX-b.left)/b.width-.5;
    y=(e.clientY-b.top)/b.height-.5;
    gx.style.transform='translateX('+Math.round(e.clientX-b.left)+'px)';
    gy.style.transform='translateY('+Math.round(e.clientY-b.top)+'px)';
    schedule();
  }
  function reset(){ x=y=0; schedule(); }
  const resize = new ResizeObserver(()=>{
    const {clientWidth:w,clientHeight:h}=canvas.parentElement;
    if(!w||!h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    camera.position.z=Math.max(5.65,6.7/camera.aspect);
    camera.updateProjectionMatrix();
    schedule();
  });
  resize.observe(canvas.parentElement);
  select(0);
  root.addEventListener('pointermove',move);
  root.addEventListener('pointerleave',reset);
  canvas.addEventListener('webglcontextlost',lost);
  return {select,dispose(){
    resize.disconnect();
    cancelAnimationFrame(frame);
    root.removeEventListener('pointermove',move);
    root.removeEventListener('pointerleave',reset);
    canvas.removeEventListener('webglcontextlost',lost);
    stack.forEach(({material:m})=>{m[4].map.dispose();m[4].dispose();});
    shape.dispose();edge.dispose();renderer.dispose();
  }};
}
