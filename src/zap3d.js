/* Truco mineiro. © 2026 Igor (Igorms27). Todos os direitos reservados. Veja LICENSE.txt */
/* Cena 3D do zap. Gera o zap3d.js: npm i three esbuild && npx esbuild src/zap3d.js --bundle --minify --format=iife --global-name=Zap3D --outfile=zap3d.js
   Tudo é função do tempo (pose(t)), então dá pra parar em qualquer instante. */
import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,InstancedMesh,Points,Sprite,SpriteMaterial,PointsMaterial,MeshStandardMaterial,MeshBasicMaterial,SphereGeometry,CylinderGeometry,ConeGeometry,CapsuleGeometry,BoxGeometry,PlaneGeometry,RingGeometry,TorusGeometry,IcosahedronGeometry,BufferGeometry,BufferAttribute,CanvasTexture,SRGBColorSpace,Vector3,Quaternion,Matrix4,Euler,Color,Fog,HemisphereLight,DirectionalLight,SpotLight,PointLight,PCFShadowMap,AdditiveBlending,DoubleSide,RepeatWrapping} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

export const BATE=1.72, DURA=3.9;
const V3=(x=0,y=0,z=0)=>new Vector3(x,y,z),lerp=(a,b,k)=>a+(b-a)*k,lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),
  passo=(a,b,t)=>{const k=lim((t-a)/(b-a));return k*k*(3-2*k)},sai=(a,b,t)=>1-(1-lim((t-a)/(b-a)))**3,entra=(a,b,t)=>lim((t-a)/(b-a))**3;
const rng=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};
const mat=(c,o={})=>new MeshStandardMaterial({color:c,roughness:.78,...o});
const add=(p,g,m,x=0,y=0,z=0,s)=>{const o=new Mesh(g,m);o.position.set(x,y,z);if(s)o.scale.set(...s);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const bola=new SphereGeometry(1,28,20);
const tela=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t};
const imagem=svg=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(tela(640,896,x=>x.drawImage(i,0,0,640,896)));i.onerror=no;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="640" height="896" '))});

/* ---------- bichos ---------- */
const PELO=['#f7f3ea','#ee7b27','#a86a35','#f4b03c','#f7f3ea','#8d8f99','#5d6879'];
function cabeca(a){
  const g=new Group(),p=mat(PELO[a]),b=mat('#fffdf5',{roughness:.3}),pr=mat('#160b08',{roughness:.2}),esc=mat('#2a1209'),creme=mat('#fff4e2'),B=(m,x,y,z,s)=>add(g,bola,m,x,y,z,s);
  B(p,0,0,0,a===2?[1,.95,1.02]:a===5?[.86,1.05,.92]:[1,.95,.95]);
  let boca=[0,-.52,.86],oy=.2;
  if(a===0){const v=mat('#e02b20');add(g,new ConeGeometry(.3,.75,20),mat('#f5a614'),0,-.06,1.2).rotation.x=Math.PI/2;B(v,-.13,-.62,.92,[.14,.3,.13]);B(v,.13,-.62,.92,[.14,.3,.13]);for(let i=0;i<4;i++)B(v,0,1.02+Math.sin(i*1.1)*.16,.42-i*.3,[.13,.34,.24]);boca=[0,-.34,.98]}
  if(a===1){add(g,new ConeGeometry(.42,1,24),creme,0,-.24,1.12).rotation.x=Math.PI/2;B(creme,-.5,-.3,.55,[.42,.38,.4]);B(creme,.5,-.3,.55,[.42,.38,.4]);B(pr,0,-.2,1.62,[.13,.11,.11]);for(const s of[-1,1]){const e=add(g,new ConeGeometry(.36,.95,4),p,s*.72,.98,-.1);e.rotation.z=-s*.35;add(g,new ConeGeometry(.2,.6,4),esc,s*.71,.95,.08).rotation.z=-s*.35}boca=[0,-.58,1]}
  if(a===2){const f=mat('#7b4a22');add(g,new RoundedBoxGeometry(1.25,.95,1.1,5,.32),f,0,-.3,.78);B(esc,-.24,-.02,1.32,[.1,.13,.06]);B(esc,.24,-.02,1.32,[.1,.13,.06]);for(const s of[-1,1])B(f,s*.78,.82,-.1,[.25,.27,.16]);boca=[0,-.62,1.2];oy=.32}
  if(a===3){for(const s of[-1,1]){B(p,s*.76,.78,-.1,[.36,.36,.2]);B(esc,s*.76,.78,.07,[.2,.2,.08]);B(creme,s*.25,-.36,.88,[.34,.28,.3]);const d=add(g,new ConeGeometry(.07,.28,10),b,s*.24,-.68,1.02);d.rotation.x=Math.PI}B(mat('#d1495b'),0,-.16,1.14,[.18,.12,.1]);
    [[-.5,.66,.52],[0,.8,.52],[.5,.66,.52],[-.85,.1,.42],[.85,.1,.42],[-.82,-.28,.42],[.82,-.28,.42],[-.25,.62,.72],[.25,.62,.72],[-.9,.3,-.1],[.9,.3,-.1]].forEach(([x,y,z])=>B(esc,x,y,z,[.12,.09,.09]))}
  if(a===4){const r=mat('#f2a0a0'),n=mat('#2f2a2a');add(g,new RoundedBoxGeometry(1.3,.8,.9,5,.34),r,0,-.42,.8);B(esc,-.28,-.28,1.24,[.1,.13,.06]);B(esc,.28,-.28,1.24,[.1,.13,.06]);B(n,-.45,.26,.42,[.52,.6,.56]);for(const s of[-1,1]){const e=B(s<0?n:p,s*1.12,.38,-.1,[.42,.2,.14]);e.rotation.z=s*.25;const c=add(g,new ConeGeometry(.15,.62,14),mat('#f3e2b8'),s*.55,1.08,-.05);c.rotation.z=-s*.35}boca=[0,-.74,1.12];oy=.3}
  if(a===5){const c=mat('#e4e2df'),e2=mat('#55565f');add(g,new RoundedBoxGeometry(1.05,.95,1.15,5,.36),c,0,-.45,.78);B(esc,-.2,-.24,1.34,[.09,.12,.05]);B(esc,.2,-.24,1.34,[.09,.12,.05]);for(const s of[-1,1]){const o=B(p,s*.62,1.35,-.15,[.21,.8,.15]);o.rotation.z=-s*.22;const i=B(mat('#e8b4b0'),s*.62,1.32,-.03,[.12,.6,.08]);i.rotation.z=-s*.22}for(let i=0;i<4;i++)B(e2,0,.98-i*.02,.35-i*.32,[.18,.3,.24]);boca=[0,-.8,1.12];oy=.32}
  if(a===6){const c=mat('#eef1f5'),e2=mat('#3f4857');add(g,new ConeGeometry(.46,1.1,24),c,0,-.24,1.14).rotation.x=Math.PI/2;B(p,0,-.02,1,[.26,.2,.5]);B(pr,0,-.16,1.68,[.15,.12,.12]);
    for(const s of[-1,1]){B(c,s*.52,-.34,.52,[.44,.4,.42]);for(let i=0;i<3;i++){const f=add(g,new ConeGeometry(.3,.55,5),i?c:p,s*(.92-i*.1),-.12-i*.27,.12+i*.08);f.rotation.z=-s*(1.75+i*.25)}
      const e=add(g,new ConeGeometry(.36,1.1,4),e2,s*.74,1.04,-.1);e.rotation.z=-s*.3;add(g,new ConeGeometry(.2,.7,4),mat('#d9a3a0'),s*.73,1,.08).rotation.z=-s*.3;const d=add(g,new ConeGeometry(.06,.24,10),b,s*.2,-.62,1.16);d.rotation.x=Math.PI}boca=[0,-.62,1]}
  const sob=mat(a===0||a===4?'#5a3a2a':'#2a1209');g.userData.pup=[];
  for(const s of[-1,1]){B(b,s*.35,oy,.8,[.23,.23,.18]);g.userData.pup.push(B(pr,s*.31,oy-.02,.96,[.1,.12,.06]));const q=add(g,new RoundedBoxGeometry(.52,.15,.16,3,.06),sob,s*.35,oy+.24,.95);q.rotation.z=s*.42}
  const m=new Group();m.position.set(...boca);g.add(m);add(m,bola,mat('#5a0f12'),0,0,0,[.34,.3,.16]);add(m,bola,mat('#e4576a'),0,-.14,.06,[.2,.1,.12]);add(m,new BoxGeometry(.4,.08,.06),b,0,.17,.12);g.userData.boca=m;
  if(a){const h=new Group(),pa=mat('#e9c267',{roughness:.95});add(h,new CylinderGeometry(1.5,1.56,.09,40),pa);add(h,new CylinderGeometry(.68,.86,.72,32),pa,0,.36);add(h,bola,pa,0,.7,0,[.68,.2,.68]);g.userData.fita=add(h,new CylinderGeometry(.82,.88,.2,32),mat('#a3201a'),0,.16);h.position.set(0,a===5?.86:.82,-.22);h.rotation.x=-.2;g.add(h)}
  return g;
}

/* ---------- cenário ---------- */
let R,cena,cam,div,q={},pronta,texs={},cur=null;
const CW=1.36,CH=1.9,ALVO=V3(-.1,.03,-.45);
function cartao(frente,verso){
  const g=new Group(),e=mat('#fffdf6'),f=new Mesh(new PlaneGeometry(CW,CH),mat('#fff',{map:frente,roughness:.45})),v=new Mesh(new PlaneGeometry(CW,CH),mat('#fff',{map:verso,roughness:.45}));
  add(g,new BoxGeometry(CW,.03,CH),e);f.rotation.x=-Math.PI/2;f.position.y=.017;v.rotation.x=Math.PI/2;v.position.y=-.017;f.receiveShadow=true;g.add(f,v);g.userData.f=f;return g;
}
function rachadura(){
  const r=rng(77);return (cor,w)=>tela(1024,1024,x=>{const r2=rng(77);x.strokeStyle=x.fillStyle=cor;x.lineCap='round';x.lineJoin='round';
    const ramo=(px,py,a,l,g,n)=>{x.beginPath();x.moveTo(px,py);let k=0;const seg=26;while(k<l){a+=(r2()-.5)*.95;px+=Math.cos(a)*seg;py+=Math.sin(a)*seg;k+=seg;x.lineWidth=Math.max(1,g*(1-k/l)*w);x.lineTo(px,py);x.stroke();x.beginPath();x.moveTo(px,py);if(n&&r2()<.3)ramo(px,py,a+(r2()<.5?-1:1)*(.5+r2()*.6),l*.4*(1-k/l*.5),g*.55*(1-k/l*.6),n-1),x.beginPath(),x.moveTo(px,py)}};
    for(let i=0;i<13;i++)ramo(512+Math.cos(i/13*6.28)*70,512+Math.sin(i/13*6.28)*70,i/13*6.28+(r2()-.5)*.3,250+r2()*230,15,2)});
}
function monta(){
  cena=new Scene();cena.background=tela(8,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a1140');g.addColorStop(.42,'#8c2a3a');g.addColorStop(.62,'#f0792a');g.addColorStop(.74,'#ffc65a');x.fillStyle=g;x.fillRect(0,0,w,h)});cena.fog=new Fog('#c4552f',16,46);
  cam=new PerspectiveCamera(42,16/9,.1,90);
  q.ceu=new HemisphereLight('#ffd9b0','#5a2f1c',1.5);q.sol=new DirectionalLight('#ff8a3c',3.2);q.sol.position.set(5,5,-11);
  q.foco=new SpotLight('#fff0d0',190,30,.62,.55,1.6);q.foco.position.set(3.2,8.5,6);q.foco.target.position.set(-.3,1.2,-2.4);q.foco.castShadow=true;q.foco.shadow.mapSize.set(1024,1024);q.foco.shadow.bias=-.0006;q.foco.shadow.normalBias=.03;q.foco.shadow.camera.near=2;q.foco.shadow.camera.far=22;
  q.raio=new PointLight('#ffb020',0,14,1.4);cena.add(q.ceu,q.sol,q.foco,q.foco.target,q.raio);
  // chão, celeiro, árvores, cerca e sol
  const ch=add(cena,new CylinderGeometry(40,40,.2,48),mat('#a5532f'),0,-3.2,0);ch.castShadow=false;const gr=add(cena,new RingGeometry(13,42,48),mat('#4f7a2c',{side:DoubleSide}),0,-3.07,0);gr.rotation.x=-Math.PI/2;gr.castShadow=false;
  const ce=new Group(),vm=mat('#a02a1e'),br=mat('#ffe9d0');add(ce,new BoxGeometry(8,5.4,5),vm,0,2.7);const te=add(ce,new CylinderGeometry(3.6,3.6,8.5,4,1),mat('#6b1c15'),0,5.3);te.rotation.set(Math.PI/4*0,0,Math.PI/2);te.scale.set(.62,1,1);add(ce,new BoxGeometry(2.6,3.4,.1),br,0,1.7,2.52);add(ce,new BoxGeometry(2.3,3.1,.12),vm,0,1.6,2.54);ce.position.set(-11,-3.1,-15);ce.rotation.y=.45;cena.add(ce);
  const r=rng(5);for(const[x,z,s]of[[7,-14,1.5],[11,-11,1.2],[-4,-19,1.7],[2.5,-20,1.4],[15,-16,1.8],[-17,-9,1.4]]){add(cena,new CylinderGeometry(.3*s,.42*s,2.6*s,8),mat('#5e3418'),x,-3.1+1.3*s,z);for(let i=0;i<4;i++)add(cena,new IcosahedronGeometry(1.25*s,1),mat('#3f6f27',{flatShading:true}),x+(r()-.5)*1.9*s,-3.1+(3+r()*1.4)*s,z+(r()-.5)*1.6*s)}
  for(let i=-7;i<8;i++){add(cena,new BoxGeometry(.28,1.8,.28),mat('#8a5a34'),i*2.6,-2.3,-10.5);if(i<7)for(const y of[-2.4,-1.8])add(cena,new BoxGeometry(2.7,.18,.12),mat('#9c693d'),i*2.6+1.3,y,-10.5)}
  const brilho=tela(256,256,x=>{const g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,225,150,.75)');g.addColorStop(1,'rgba(255,150,40,0)');x.fillStyle=g;x.fillRect(0,0,256,256)});
  const sp=(map,o={})=>{const s=new Sprite(new SpriteMaterial({map,blending:AdditiveBlending,depthWrite:false,transparent:true,fog:false,...o}));cena.add(s);return s};
  const sl=sp(brilho,{opacity:.9});sl.position.set(6,2.6,-34);sl.scale.setScalar(20);
  // mesa
  q.mesa=new Group();cena.add(q.mesa);const tp=tela(1024,1024,x=>{const g=x.createLinearGradient(0,0,1024,1024);g.addColorStop(0,'#ffd84a');g.addColorStop(1,'#f7b413');x.fillStyle=g;x.fillRect(0,0,1024,1024);x.fillStyle='#ffffff22';x.beginPath();x.moveTo(0,520);x.lineTo(520,0);x.lineTo(700,0);x.lineTo(0,700);x.fill();
    x.fillStyle='#fff3cf';x.beginPath();x.ellipse(512,512,300,206,0,0,7);x.fill();x.fillStyle='#d63a1e';x.beginPath();x.ellipse(512,512,284,190,0,0,7);x.fill();x.fillStyle='#fff3cf';x.textAlign='center';x.font='400 128px Chango,sans-serif';x.fillText('Truco',512,545);x.font='800 42px "Baloo 2",sans-serif';x.fillStyle='#ffc41f';x.fillText('bem gelado, uai',512,612)});
  add(q.mesa,new RoundedBoxGeometry(7.2,.46,7.2,5,.2),mat('#fff3cf'),0,-.27);const to=new Mesh(new PlaneGeometry(6.6,6.6),mat('#fff',{map:tp,roughness:.5}));to.rotation.x=-Math.PI/2;to.position.y=-.034;to.receiveShadow=true;q.mesa.add(to);
  for(const x of[-2.8,2.8])for(const z of[-2.8,2.8])add(q.mesa,new CylinderGeometry(.24,.18,2.8,12),mat('#b87d00'),x,-1.85,z);
  const rc=rachadura(),pl=(m,s,y)=>{const o=new Mesh(new PlaneGeometry(s,s),m);o.rotation.x=-Math.PI/2;o.position.set(ALVO.x,y,ALVO.z);q.mesa.add(o);return o};
  q.racha=pl(new MeshBasicMaterial({map:rc('#3a1605',1),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),6,-.028);q.brasa=pl(new MeshBasicMaterial({map:rc('#ff7a18',.55),transparent:true,depthWrite:false,blending:AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-3}),6,-.024);
  q.onda=[0,1].map(()=>{const o=new Mesh(new RingGeometry(.8,1,72),new MeshBasicMaterial({color:'#fff0c0',transparent:true,depthWrite:false,blending:AdditiveBlending,side:DoubleSide,fog:false}));o.rotation.x=-Math.PI/2;o.position.set(ALVO.x,.12,ALVO.z);cena.add(o);return o});
  // caneca e pão de queijo pulam junto
  const cn=new Group();add(cn,new CylinderGeometry(.36,.3,.62,28),mat('#fdf6e6',{roughness:.3}),0,.31);add(cn,new CylinderGeometry(.31,.31,.02,28),mat('#3a1a0a',{roughness:.2}),0,.6);const as=add(cn,new TorusGeometry(.19,.055,10,24),mat('#fdf6e6'),.4,.32);as.rotation.y=0;
  const pq=new Group();add(pq,new CylinderGeometry(.72,.5,.12,32),mat('#fdf6e6',{roughness:.3}),0,.06);for(const[x,z,y]of[[-.22,.12,.3],[.24,.1,.3],[0,-.26,.3],[.02,.02,.58]])add(pq,bola,mat('#f0c06a'),x,y,z,[.27,.23,.27]);
  q.pula=[[cn,V3(2.45,-.03,-2),.9,2.4],[pq,V3(-2.55,-.03,-2.2),.55,-1.2]];q.pula.forEach(([o])=>q.mesa.add(o));
  // cartas dos outros
  q.outras=[0,1,2].map(i=>{const c=cartao(texs.verso,texs.verso);q.mesa.add(c);return c});
  // jogador
  q.xadrez=tela(256,256,()=>{});q.xadrez.wrapS=q.xadrez.wrapT=RepeatWrapping;q.xadrez.repeat.set(4,3);q.pano=mat('#fff',{map:q.xadrez});q.pele=mat('#fff');
  q.corpo=new Group();q.corpo.position.set(0,-1.2,-4.15);cena.add(q.corpo);add(q.corpo,new CapsuleGeometry(1.12,1.1,10,28),q.pano,0,1.25,0,[1.08,1,.82]);const len=add(q.corpo,new TorusGeometry(.62,.17,12,28),mat('#ffc41f'),0,2.5,.08);len.rotation.x=Math.PI/2;
  q.cab=new Group();q.cab.position.set(0,3.35,.12);q.corpo.add(q.cab);q.cabs=[];
  const mao=()=>{const g=new Group();add(g,new RoundedBoxGeometry(.74,.26,.7,4,.12),q.pele,0,.1,-.05);for(let i=0;i<4;i++){const d=add(g,new CapsuleGeometry(.1,.42,6,12),q.pele,-.27+i*.18,.1,.5-(i===3?.08:i===0?.05:0));d.rotation.x=Math.PI/2}const p=add(g,new CapsuleGeometry(.11,.32,6,12),q.pele,.45,.08,.12);p.rotation.set(Math.PI/2,0,-.6);cena.add(g);return g};
  const osso=(a,b,m)=>{const o=new Mesh(new CylinderGeometry(a,b,1,20),m);o.castShadow=o.receiveShadow=true;cena.add(o);return o},junta=(r,m)=>add(cena,bola,m,0,0,0,[r,r,r]);
  q.br=[-1,1].map(s=>({s,mao:mao(),cima:osso(.36,.42,q.pano),baixo:osso(.24,.3,q.pele),cot:junta(.37,q.pano),omb:junta(.46,q.pano),pun:junta(.25,q.pele)}));
  q.br[1].mao.scale.x=-1;
  q.zap=cartao(texs.zap,texs.verso);cena.add(q.zap);
  // raios atrás da carta, brilho e poeira
  const rt=tela(512,512,x=>{x.translate(256,256);for(let i=0;i<20;i++){x.rotate(Math.PI/10);const g=x.createLinearGradient(0,0,250,0);g.addColorStop(0,'rgba(255,220,120,.9)');g.addColorStop(1,'rgba(255,170,40,0)');x.fillStyle=g;x.beginPath();x.moveTo(20,0);x.lineTo(250,i%2?-17:-30);x.lineTo(250,i%2?17:30);x.fill()}});
  q.raios=sp(rt);q.halo=sp(brilho);q.clarao=sp(brilho,{depthTest:false});
  const N=90,g=new BufferGeometry();q.po=[];const rr=rng(31),pos=new Float32Array(N*3);for(let i=0;i<N;i++)q.po.push([rr()*6.28,1.2+rr()*4.2,rr()*1.6]);g.setAttribute('position',new BufferAttribute(pos,3));
  q.poeira=new Points(g,new PointsMaterial({map:tela(64,64,x=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,.7)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}),color:'#e8b984',size:1.3,transparent:true,depthWrite:false}));q.poeira.frustumCulled=false;cena.add(q.poeira);
  const L=110;q.lascas=new InstancedMesh(new BoxGeometry(1,1,1),mat('#fff'),L);q.lascas.castShadow=true;q.lascas.frustumCulled=false;cena.add(q.lascas);q.lv=[];const co=['#ffc41f','#e89a10','#fff3cf','#8a5a34','#5e3418'].map(c=>new Color(c));
  for(let i=0;i<L;i++){const a=rr()*6.28,v=1.4+rr()*5.4;q.lv.push({a,v,u:3.5+rr()*7.5,r:V3(rr()*9-4.5,rr()*9-4.5,rr()*9-4.5),s:[.05+rr()*.13,.03+rr()*.06,.12+rr()*.36],o:.3+rr()*.8});q.lascas.setColorAt(i,co[i%5])}
}
const _a=V3(),_b=V3(),_c=V3(),_m=new Matrix4(),_q=new Quaternion(),_e=new Euler(),_s=V3(),CIMA=V3(0,1,0);
const liga=(o,a,b)=>{o.position.copy(a).add(b).multiplyScalar(.5);_c.copy(b).sub(a);o.scale.set(1,_c.length(),1);o.quaternion.setFromUnitVectors(CIMA,_c.normalize())};
function braco(b,alvo,rx,rz,polo){ // ombro -> cotovelo -> punho, esticando um pouco se faltar braço
  const o=q.corpo.localToWorld(_a.set(b.s*1.12,2.02,.05)).clone(),L=1.62,pu=V3(0,.1,-.42).applyEuler(_e.set(rx,0,rz)).add(alvo),d=pu.distanceTo(o),l=Math.max(L,d/2*1.02),h=Math.sqrt(Math.max(0,l*l-d*d/4)),n=_b.copy(pu).sub(o).normalize(),p=polo.clone().addScaledVector(n,-polo.dot(n)).normalize(),c=o.clone().add(pu).multiplyScalar(.5).addScaledVector(p,h);
  b.omb.position.copy(o);b.cot.position.copy(c);b.pun.position.copy(pu);liga(b.cima,o,c);liga(b.baixo,c,pu);b.mao.position.copy(alvo);b.mao.rotation.set(rx,0,rz);
}
const CAM=[[0,[3.4,1.7,5.2],[0,1.5,-3.4],44],[.85,[2,.75,3.6],[-.5,3,-3.9],46],[1.5,[1.35,.6,3],[-.75,4.15,-3.9],50],[BATE,[2.3,2.5,4.4],[-.1,.7,-1.9],60],[2.2,[1.9,2.3,3.9],[-.1,.7,-1.9],52],[2.75,[.75,3.5,2.3],[-.1,.1,-1.25],48],[DURA,[-.35,3.2,2],[-.1,.1,-1.25],44]];
function camera(t,ret){
  let i=0;while(i<CAM.length-2&&t>CAM[i+1][0])i++;const A=CAM[i],B=CAM[i+1],k=i===2?entra(A[0],B[0],t):i===5?sai(A[0],B[0],t):passo(A[0],B[0],t),f=j=>A[1].map((x,n)=>lerp(A[j][n],B[j][n],k)),u=t-BATE,tr=u>0?Math.exp(-u*3.6)*.42:passo(1.05,1.6,t)*.018;
  const p=f(1),l=f(2);cam.position.set(p[0]+Math.sin(t*71)*tr,p[1]+Math.sin(t*93+1)*tr,p[2]+Math.sin(t*57+2)*tr*.6);if(ret){cam.position.sub(_c.set(...l)).multiplyScalar(t>2.4?1.12:1.45).add(_c);cam.position.y=Math.max(cam.position.y,1.2)}
  cam.up.set(Math.sin(t*63)*tr*.16,1,0);cam.lookAt(...l);cam.fov=lerp(A[3],B[3],k);cam.updateProjectionMatrix();
}
const bez=(a,b,c,k,o)=>o.set(...[0,1,2].map(i=>(1-k)**2*a[i]+2*k*(1-k)*b[i]+k*k*c[i]));
function pose(t){
  const u=t-BATE,ue=passo(.15,1.05,t),des=entra(1.5,BATE,t),bateu=u>=0,volta=passo(2.2,2.65,t);
  // corpo e cabeça
  q.corpo.rotation.x=lerp(lerp(.05,-.2,ue),.5,des)-volta*.32+(bateu?Math.sin(u*30)*Math.exp(-u*8)*.05:0);q.corpo.rotation.y=lerp(0,-.22,ue)*(1-des)+des*.16*(1-volta);
  q.cab.rotation.x=lerp(lerp(.1,.02,ue),-.28,des)+volta*.2;q.cab.rotation.y=lerp(0,.3,ue)*(1-des);q.cab.rotation.z=Math.sin(t*42)*.02*passo(.9,1.5,t)*(1-des);
  const c=q.cabs[q.av];if(c){const ab=lerp(.12,.35,ue)+des*.95-passo(2.1,2.5,t)*.9;c.userData.boca.scale.set(1,Math.max(.08,ab),1)}
  q.corpo.updateMatrixWorld(true);
  // mão da carta
  const m=_s.clone(),H0=[-1.05,.75,-2.35],H1=[-1.35,4.35,-3.75],H2=[ALVO.x-.05,.14,ALVO.z-.82];let rx;
  if(t<1.5){bez(H0,[-2.6,2.4,-2.6],H1,ue,m);const z=passo(1.05,1.5,t);m.y+=z*.42;m.z-=z*.35;rx=lerp(-.7,-2.05,ue)-z*.3;m.x+=Math.sin(t*50)*.018*z}
  else if(!bateu){bez([H1[0],H1[1]+.42,H1[2]-.35],[-1,5.3,-.9],H2,des,m);rx=lerp(-2.35,0,des)}
  else{m.set(...H2);m.y+=Math.abs(Math.sin(u*26))*Math.exp(-u*9)*.16+volta*1.5;m.z-=volta*1.9;m.x-=volta*1.2;rx=-volta*.5}
  braco(q.br[0],m,rx,0,V3(-1,.15,-.35));braco(q.br[1],V3(1.75,.02+(bateu?Math.exp(-u*7)*Math.abs(Math.sin(u*20))*.2:0),-2.5),0,-.12,V3(1,.5,-.6));
  // carta: presa na palma, verso pra câmera; quando bate, fica de cara pra cima
  if(!bateu){_e.set(rx,0,0);q.zap.position.copy(V3(0,-.06,.82).applyEuler(_e)).add(m);q.zap.rotation.set(rx,0,0)}
  else{q.zap.position.copy(ALVO);q.zap.position.y=.005+Math.abs(Math.sin(u*24))*Math.exp(-u*10)*.09;q.zap.rotation.set(0,-.1*sai(0,.25,u),0)}
  // mesa, coisas pulando
  const gol=bateu?Math.exp(-u*6.5)*Math.sin(u*34):0;q.mesa.position.y=-gol*.16;q.mesa.rotation.set(gol*.022,0,gol*.014);
  const pulo=(o,p,h,g,i)=>{const T=.42+h*.32,k=u/T;let y=0,r=0;if(k>0&&k<1){y=4*h*k*(1-k);r=k}else if(k>=1){const k2=(k-1)/.45;y=k2<1?h*.5*k2*(1-k2):0;r=1}o.position.set(p.x+r*i*.22,p.y+y,p.z);return r};
  q.pula.forEach(([o,p,h,g],i)=>{const r=pulo(o,p,h,g,i?.6:1);o.rotation.set(Math.sin(r*Math.PI)*.35,r*g,Math.sin(r*Math.PI)*-.3)});
  [[-.95,1.95,.15],[2.35,-.15,Math.PI/2],[-2.4,.2,-Math.PI/2]].forEach(([x,z,ry],i)=>{const o=q.outras[i],r=pulo(o,V3(x,-.01,z),[1.1,.25,1.3][i],0,[.2,.6,-1][i]);o.rotation.set(Math.sin(r*Math.PI)*.7,ry+(i-1)*.12+r*(.35-i*.3),Math.sin(r*Math.PI)*(i%2?.6:-.5))});
  // efeitos
  const es=passo(.55,1.35,t)*(1-des);q.raios.position.copy(q.zap.position).add(_c.set(0,.1,-.7));q.raios.scale.setScalar(5.2+Math.sin(t*9)*.25);q.raios.material.rotation=t*.9;q.raios.material.opacity=es*.75;q.halo.position.copy(q.raios.position);q.halo.scale.setScalar(4.2);q.halo.material.opacity=es*.55;
  q.raio.position.copy(q.zap.position).add(_c.set(.3,.8,.9));q.raio.intensity=es*34+(bateu?95*Math.exp(-u*5):0);
  q.ceu.intensity=lerp(1.5,.72,passo(.4,1.3,t))+(bateu?Math.min(.55,u*.9):0);q.foco.intensity=lerp(lerp(190,250,ue),115,passo(BATE,BATE+.5,t));
  q.clarao.position.set(ALVO.x,.35,ALVO.z);q.clarao.scale.setScalar(bateu?3+u*26:0.01);q.clarao.material.opacity=bateu?Math.max(0,1-u*3.6):0;
  q.racha.material.opacity=bateu?1:0;q.racha.visible=q.brasa.visible=bateu;q.racha.scale.setScalar(.35+.65*sai(0,.16,u));q.brasa.scale.copy(q.racha.scale);q.brasa.material.opacity=bateu?Math.exp(-u*1.15)*(.85+Math.sin(t*23)*.15):0;
  q.onda.forEach((o,i)=>{const k=lim((u-i*.09)/.6);o.visible=bateu&&k<1&&k>0;o.scale.setScalar(.6+k*(9-i*2.5));o.material.opacity=(1-k)**1.6*.9});
  q.poeira.visible=bateu;if(bateu){const a=q.poeira.geometry.attributes.position,k=1-Math.exp(-u*3.4);q.po.forEach(([g,d,h],i)=>a.setXYZ(i,ALVO.x+Math.cos(g)*(.5+d*k),.1+h*k*.8+u*.12,ALVO.z+Math.sin(g)*(.5+d*k)));a.needsUpdate=true;q.poeira.material.opacity=.5*Math.exp(-u*1.7)}
  q.lascas.visible=bateu;if(bateu){q.lv.forEach((l,i)=>{let x=ALVO.x+Math.cos(l.a)*(l.o+l.v*u),z=ALVO.z+Math.sin(l.a)*(l.o+l.v*u),y=.05+l.u*u-8.6*u*u,w=u;const den=u0=>Math.abs(ALVO.x+Math.cos(l.a)*(l.o+l.v*u0))<3.4&&Math.abs(ALVO.z+Math.sin(l.a)*(l.o+l.v*u0))<3.4,cai=l.u/8.6;
    if(u>cai&&den(cai)){w=cai;x=ALVO.x+Math.cos(l.a)*(l.o+l.v*w);z=ALVO.z+Math.sin(l.a)*(l.o+l.v*w);y=0}else y=Math.max(y,-3);
    _q.setFromEuler(y===0?_e.set(0,l.r.y*w,0):_e.set(l.r.x*w*2,l.r.y*w*2,l.r.z*w*2));q.lascas.setMatrixAt(i,_m.compose(_a.set(x,y,z),_q,_b.set(...l.s)))});q.lascas.instanceMatrix.needsUpdate=true}
}
function letreiro(t){
  const u=t-BATE,k=sai(.55,.8,u),b=q.el;b.faixa.forEach((f,i)=>f.style.transform=`translateY(${(i?1:-1)*(1-passo(0,.3,t))*100}%)`);
  b.flash.style.opacity=u>=0&&u<.3?(1-u/.3)**2*.95:0;b.tit.style.opacity=u>.55?1:0;b.tit.style.transform=`perspective(900px) translateY(${(1-k)*-20}px) rotateX(${(1-k)*50+8}deg) rotateZ(${-5+Math.sin(t*50)*(1-sai(.7,1.1,u))*1.6*(u>.7?1:0)}deg) scale(${lerp(4,1,k)})`;b.sub.style.opacity=sai(.85,1.1,u);b.sub.style.transform=`translateY(${(1-sai(.85,1.1,u))*30}px)`;
  div.style.opacity=Math.min(passo(0,.18,t),1-passo(DURA-.35,DURA,t));
}
function tamanho(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;q.ret=w<h}
export function quadro(t){pose(t);camera(t,q.ret);letreiro(t);R.render(cena,cam)}
export function prepara(o){
  return pronta||=(async()=>{
    [texs.zap,texs.verso]=await Promise.all([imagem(o.zap),imagem(o.verso)]);try{await document.fonts?.load('400 60px Chango')}catch{}
    div=document.createElement('div');div.id='zap3d';div.style.cssText='position:fixed;inset:0;z-index:70;background:#1a0705;opacity:0;visibility:hidden;overflow:hidden';
    div.innerHTML='<canvas style="width:100%;height:100%;display:block"></canvas><i></i><i></i><b></b><div style="position:absolute;left:0;right:0;top:8%;text-align:center;pointer-events:none"><h2>ZAP!</h2></div><p></p>';document.body.append(div);
    const[f1,f2]=div.querySelectorAll('i'),fl=div.querySelector('b'),ti=div.querySelector('h2'),su=div.querySelector('p');for(const[i,f]of[[0,f1],[1,f2]])f.style.cssText=`position:absolute;left:0;right:0;height:7%;background:#0b0302;${i?'bottom':'top'}:0`;fl.style.cssText='position:absolute;inset:0;background:#fff7dc;opacity:0';
    ti.style.cssText='margin:0;font:400 clamp(90px,19vw,250px)/.95 Chango,"Arial Black",sans-serif;color:#ffc41f;letter-spacing:.01em;text-shadow:0 .012em 0 #ffe9a0,0 .03em 0 #d5301f,0 .05em 0 #c02a1a,0 .07em 0 #a82416,0 .09em 0 #8c1c11,0 .11em 0 #6f150d,0 .16em .12em #000a';
    su.style.cssText='position:absolute;left:0;right:0;bottom:1.3%;margin:0;text-align:center;pointer-events:none;font:800 clamp(17px,3.6vh,34px)/1.2 "Baloo 2",Inter,sans-serif;color:#fff;text-shadow:0 3px 0 #000a,0 0 14px #000';q.el={faixa:[f1,f2],flash:fl,tit:ti,sub:su};
    R=new WebGLRenderer({canvas:div.querySelector('canvas'),antialias:true,powerPreference:'high-performance'});div.querySelector('canvas').addEventListener('webglcontextlost',()=>o.caiu?.());R.shadowMap.enabled=true;R.shadowMap.type=PCFShadowMap;R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
    monta();vestir(0,'#1b5fc2');tamanho();quadro(BATE+.1);div.style.opacity=0; // desenha uma vez escondido: compila tudo antes da hora
    return true;
  })();
}
function vestir(av,cor){
  q.av=av;for(const c of q.cabs)if(c)c.visible=false;if(!q.cabs[av]){q.cabs[av]=cabeca(av);q.cab.add(q.cabs[av])}q.cabs[av].visible=true;q.pele.color.set(PELO[av]);
  const x=q.xadrez.image.getContext('2d');x.fillStyle=cor;x.fillRect(0,0,256,256);x.fillStyle='#0003';x.fillRect(0,0,110,256);x.fillRect(0,0,256,110);x.fillStyle='#fff6';x.fillRect(170,0,14,256);x.fillRect(0,170,256,14);q.xadrez.needsUpdate=true;
}
/* o: {av, cor, sub, cartas:[{k: 1..3 posição a partir de quem bateu, svg}], n, bate(), quase(): a cena vai sumir} */
export async function cenaDe(o){
  vestir(o.av,o.cor);q.el.sub.textContent=o.sub||'';q.outras.forEach(c=>c.visible=false);
  await Promise.all((o.cartas||[]).map(async c=>{const i=o.n===2?0:{1:2,2:0,3:1}[c.k],g=q.outras[i];if(!g)return;const t=c.svg?await imagem(c.svg):texs.verso,f=g.userData.f.material;if(f.map!==texs.verso&&f.map!==t)f.map.dispose();f.map=t;f.needsUpdate=true;g.visible=true}));
}
export async function toca(o){
  await prepara(o);await cenaDe(o);tamanho();const eu=cur={},i0=performance.now();div.style.visibility='visible';let foi=0,n=0,ult=i0;o.comeca?.();
  return new Promise(ok=>{const fim=()=>{if(cur!==eu)return ok();cur=null;div.style.visibility='hidden';div.style.opacity=0;ok()},seg=setTimeout(fim,DURA*1000+400);
    const roda=()=>{if(cur!==eu)return;const a=performance.now(),t=(a-i0)/1000;if(t>=DURA){clearTimeout(seg);return fim()}
      if(++n===14&&(a-ult)/13>42)R.setPixelRatio(.7),tamanho();if(!foi&&t>=BATE){foi=1;o.bate?.()}if(foi<2&&t>=DURA-.4){foi=2;o.quase?.()}quadro(t);requestAnimationFrame(roda)};roda()});
}
addEventListener('resize',()=>{if(cur)tamanho()});
