import { WebGLRenderer, Scene, PerspectiveCamera, Texture, SRGBColorSpace,
  Group, Mesh, MeshBasicMaterial, BoxGeometry } from 'three';

export function mount(root, images, lost) {
  const canvas = root.querySelector('canvas');
  const renderer = new WebGLRenderer({canvas,alpha:true,antialias:true});
  const camera = new PerspectiveCamera(34,1,.1,50);
  const scene = new Scene(), group = new Group();
  scene.add(group);
  const shape = new BoxGeometry(3,3*9/16,.036);
  const edge = new MeshBasicMaterial({color:0x797671});
  const stack = images.map(image => {
    const map = new Texture(image);
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    map.needsUpdate = true;
    const face = new MeshBasicMaterial({map});
    const mesh = new Mesh(shape,[edge,edge,edge,edge,face,face]);
    group.add(mesh);
    return mesh;
  });
  let x=0,y=0,frame=0,index=0;
  const gx=root.querySelector('.gx'), gy=root.querySelector('.gy');
  function render() {
    frame=0;
    const dx=-.08-y*.28-group.rotation.x, dy=-.1+x*.36-group.rotation.y;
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
      card.rotation.z=.018-level*.09;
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
    camera.position.z=Math.max(4.95,6.15/camera.aspect);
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
