// ---------- blocky ragdoll player (same model as soccer) ----------
2
class Player{
3
 constructor(g,o){this.g=g;Object.assign(this,o);this.x=0;this.z=0;this.y=0;this.vx=0;this.vz=0;this.vy=0;this.yaw=0;this.phase=Math.random()*6;
4
  this.shootT=-1;this.flopT=0;this.flopMax=1;this.cd=0;this.stealT=0;this.stun=0;this.blockT=0;this.lock=0;this.sprint=false;this.hasBall=false;this.needsClear=false;this.build()}
5
 build(){const T=this.theme,jc=this.team==='blue'?T.bc:T.rc,sc=this.team==='blue'?T.bs:T.rs,cu=this.ctrl==='hero'||this.ctrl==='p1',sty=cu?this.g.save.look.hair:(this.idx+(this.team==='red'?1:0))%5;
6
  const M=(c,r=.55)=>new THREE.MeshStandardMaterial({color:c,roughness:r}),skin=M(cu?SKINS[this.g.save.look.skin]:0xfacc15),jm=M(jc,.5),sm=M(sc,.6),trim=M(0xf8fafc,.5),shoe=M(jc,.4),sole=M(0xf8fafc,.4),sock=M(0xe2e8f0,.7),hair=M([0x1c1917,0x7c2d12,0x0f172a,0x3b2f2f,0x111827][sty],.8);
7
  {const hx=cu?SKINH[this.g.save.look.skin]:'#facc15';this.fN=faceFor(false,hx);this.fD=faceFor(true,hx)}this.faceMat=new THREE.MeshStandardMaterial({map:this.fN,roughness:.5});this.hand=1;this.dribPh=Math.random();this.st=1;this.tired=false;this.dizzyT=0;this.hyaw=0;
8


  const box=(w,h,d,m)=>{const me=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);me.castShadow=true;return me},at=(m,x,y,z,q)=>{m.position.set(x,y,z);(q||this.body).add(m);return m};
9
  this.root=new THREE.Group();this.body=new THREE.Group();this.root.add(this.body);
10
  at(box(1.22,.62,.64,jm),0,2.2,0);at(box(1.05,.5,.58,jm),0,1.75,0);at(box(1.07,.1,.6,trim),0,1.47,0);at(box(1.12,.42,.64,sm),0,1.27,0);at(box(1.24,.1,.66,trim),0,2.52,0);at(box(.5,.1,.66,trim),0,2.5,0);at(box(.32,.2,.32,skin),0,2.6,0);
11
  for(const s of[-1,1]){at(box(.06,1,.66,trim),s*.62,1.95,0);at(box(.46,.3,.5,skin),s*.72,2.38,0)}
12
  const head=at(box(.78,.78,.78,[skin,skin,skin,skin,this.faceMat,skin]),0,2.97,0);
13
  at(box(.1,.2,.14,skin),-.43,0,0,head);at(box(.1,.2,.14,skin),.43,0,0,head);at(box(.12,.12,.1,skin),0,-.04,.42,head);
14
  if(sty===0){at(box(.82,.2,.82,hair),0,.5,0,head);at(box(.84,.12,.84,jm),0,.2,0,head)}
15
  else if(sty===1)at(box(1.05,.55,1.05,hair),0,.55,0,head);
16
  else if(sty===2){at(box(.22,.4,.84,hair),0,.55,0,head);at(box(.82,.12,.82,hair),0,.42,0,head)}
17
  else if(sty===3){at(box(.8,.1,.8,hair),0,.42,0,head);at(box(.06,.3,.8,hair),-.4,.25,0,head);at(box(.06,.3,.8,hair),.4,.25,0,head)}
18
  else{at(box(.82,.14,.82,hair),0,.45,0,head);for(let i=0;i<8;i++){const a=Math.PI+i/7*Math.PI;at(box(.1,.7,.1,hair),Math.cos(a)*.38,0,Math.sin(a)*.38-.02,head)}}
19
  const seg=(x,y,w,h,d,m1,h2,m2)=>{const top=new THREE.Group();top.position.set(x,y,0);at(box(w,h,d,m1),0,-h/2,0,top);const low=new THREE.Group();low.position.y=-h;at(box(w*.92,h2,d*.92,m2),0,-h2/2,0,low);top.add(low);this.body.add(top);return[top,low]};
20
  [this.armL,this.elbL]=seg(-.82,2.35,.42,.5,.42,skin,.55,skin);[this.armR,this.elbR]=seg(.82,2.35,.42,.5,.42,skin,.55,skin);
21
  [this.elbL,this.elbR].forEach((e,i)=>{at(box(.48,.16,.48,trim),0,-.43,0,e);const hg=new THREE.Group();hg.position.y=-.55;at(box(.38,.3,.38,skin),0,-.15,0,hg);e.add(hg);this[i?'handR':'handL']=hg});
22
  [this.legL,this.kneeL]=seg(-.32,1.25,.5,.6,.5,sm,.45,skin);[this.legR,this.kneeR]=seg(.32,1.25,.5,.6,.5,sm,.45,skin);
23
  [[this.legL,-1],[this.legR,1]].forEach(([l,s])=>at(box(.05,.55,.3,trim),s*.26,-.3,0,l));
24
  for(const k of[this.kneeL,this.kneeR]){at(box(.5,.14,.52,sock),0,-.04,0,k);at(box(.48,.22,.48,sock),0,-.3,0,k);at(box(.54,.2,.8,shoe),0,-.42,.12,k);at(box(.56,.08,.82,sole),0,-.52,.12,k);at(box(.22,.05,.4,trim),0,-.31,.2,k)}
25
  const nc=document.createElement('canvas');nc.width=nc.height=64;const nx=nc.getContext('2d'),num=String(this.idx+1+(this.team==='red'?10:0));nx.fillStyle='#fff';nx.strokeStyle='rgba(0,0,0,.45)';nx.lineWidth=5;nx.font='900 46px sans-serif';nx.textAlign='center';nx.strokeText(num,32,50);nx.fillText(num,32,50);
26
  const nm=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(nc),transparent:true}),bk=at(new THREE.Mesh(new THREE.PlaneGeometry(.8,.8),nm),0,2.0,-.34);bk.rotation.y=Math.PI;at(new THREE.Mesh(new THREE.PlaneGeometry(.5,.5),nm),0,2.0,.34);
27
  this.stars=new THREE.Group();this.stars.visible=false;this.root.add(this.stars);for(let i=0;i<5;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:STAR_T,transparent:true,depthTest:false}));s.scale.set(.55,.55,1);this.stars.add(s)}
28
  this.sh=new THREE.Mesh(new THREE.CircleGeometry(.95,20),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.3,depthWrite:false}));this.sh.rotation.x=-Math.PI/2;this.g.scene.add(this.sh);
29
  this.head=head;this.g.scene.add(this.root);this.refreshLabel()}
30
 refreshLabel(){const T=this.theme;this.label=this.ctrl==='p1'?'⭐ '+((this.g.save&&this.g.save.name)||'P1'):this.ctrl==='p2'?'⭐ P2':this.num?String(this.num):(this.team==='blue'?T.b:T.r)+' '+(this.idx+1);
31
  if(this.tag){this.g.scene.remove(this.tag);this.tag.material.map.dispose();this.tag.material.dispose()}
32
  this.tag=nameSprite(this.label,this.team==='blue'?T.bt:T.rt);this.g.scene.add(this.tag)}
33
 setDizzy(d){const m=d?this.fD:this.fN;if(this.faceMat.map===m)return;this.faceMat.map=m;this.faceMat.needsUpdate=true}
34
 flop(d=1.5){if(this.flopT<=.1)sfx.oof();this.flopT=this.flopMax=d;this.shootT=-1;this.setDizzy(true);if(this.hasBall)this.g.dropBall()}
35
 update(dt,inp){const g=this.g;
36
  for(const k of['cd','stealT','stun','lock','blockT','mvCd','openT','dashT','dizzyT','passT'])if(this[k]>0)this[k]-=dt;
37
  if(this.shootT>=0)this.shootT+=dt;
38
  if(this.flopT>0){this.flopT-=dt;if(this.flopT<=0){this.flopT=0;this.setDizzy(false)}const f=Math.pow(.04,dt);this.vx*=f;this.vz*=f}
39
  else{const mag=Math.min(1,Math.hypot(inp.mx,inp.mz));this.sprint=!!inp.sprint&&mag>.1&&!this.tired;if(this.sprint){this.st-=dt*.2;if(this.st<=0){this.st=0;this.tired=true}}else{this.st=Math.min(1,this.st+dt*.12);if(this.tired&&this.st>.25)this.tired=false}
40
   const top=(this.sprint?12.5:9.5)*(this.stun>0?.35:1)*(this.shootT>=0?.3:1);
41
   if(this.dashT>0){}else if(mag>.05){const nx=inp.mx/mag,nz=inp.mz/mag,k=Math.min(1,16*dt);this.vx+=(nx*top*mag-this.vx)*k;this.vz+=(nz*top*mag-this.vz)*k;
42
    let d=Math.atan2(nx,nz)-this.yaw;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;this.yaw+=d*Math.min(1,14*dt)}
43
   else{const f=Math.pow(.003,dt);this.vx*=f;this.vz*=f}}
44
  if(this.vy!==0||this.y>0){this.vy-=28*dt;this.y+=this.vy*dt;if(this.y<=0){this.y=0;this.vy=0;this.land=.18}}
45
  if(this.spinT>0){this.spinT-=dt;this.yaw+=dt*16}this.x=clamp(this.x+this.vx*dt,g.minX,g.maxX);this.z=clamp(this.z+this.vz*dt,-g.maxZ,g.maxZ);
46
  // animation
47
  const sp=Math.hypot(this.vx,this.vz),run=sp>.8&&this.flopT<=0,k=Math.min(1,dt*13),W=this.w||(this.w={}),wt=(n,on)=>(W[n]=(W[n]||0)+((on?1:0)-(W[n]||0))*k),b=g.ball,bh=b.holder,gt=g.t;
48
  this.phase+=dt*(run?7+sp*.6:2.2);if(this.land>0)this.land-=dt;
49
  const A=this.sprint?1.1:.8,c=Math.cos(this.phase),sw=run?Math.sin(this.phase)*A:0,br=Math.sin(gt*2.6+this.idx)*.04;
50
  const Z={aL:0,aR:0,eL:0,eR:0,kL:0,kR:0,lean:0,zL:0,zR:0,hL:0,hR:0,roll:0,tw:0,bob:0,hd:0,lL:0,lR:0,lzL:0,lzR:0},mix=(p,q,w)=>{if(w<.003)return p;const o={};for(const n in p)o[n]=p[n]+((q[n]===undefined?p[n]:q[n])-p[n])*w;return o};
51
  let P={...Z,aL:-sw*.9+br*3,aR:sw*.9-br*3,eL:run?-.55-Math.max(0,sw)*.4:-.15,eR:run?-.55-Math.max(0,-sw)*.4:-.15,kL:run?Math.max(0,-c)*1.4*A:0,kR:run?Math.max(0,c)*1.4*A:0,lean:this.sprint?.16:run?.07:0,tw:run?Math.sin(this.phase)*.09:0,bob:run?Math.abs(c)*.09:br,hL:run?-.3:0,hR:run?-.3:0,lL:sw,lR:-sw,zL:run?-.08:0,zR:run?.08:0};
52
  const u=(this.dribPh||0)%1,yb=.5+1.55*Math.pow(Math.abs(Math.cos(Math.PI*u)),.8),r=clamp((yb-1.3)/.7,0,1),R=this.hand>0,s2=R?1:-1,q=Math.min(1,Math.max(0,this.shootT)/.3),air=this.y>0,flick=Math.min(1,Math.max(0,this.shootT-.26)*18),sl=1-Math.max(0,this.stealT)/.3,ps=1-Math.max(0,this.passT||0)/.28;
53
  const celeb=g.cel&&g.freeze>0,defC=!this.hasBall&&this.flopT<=0&&bh&&bh.team!==this.team&&Math.hypot(bh.x-this.x,bh.z-this.z)<7;
54
  P=mix(P,{aL:-.7,aR:-.7,eL:-.9,eR:-.9,zL:-1,zR:1,kL:.65,kR:.65,lean:.12,bob:-.14+Math.abs(Math.sin(gt*5))*.03,lzL:-.2,lzR:.2,roll:Math.sin(this.phase*.5)*.05},wt('df',defC));
55
  P=mix(P,{aR:R?-.1-r*.5:-.6,eR:R?-.15-r:-1,aL:R?-.6:-.1-r*.5,eL:R?-1:-.15-r,kL:Math.max(P.kL,.5),kR:Math.max(P.kR,.5),lean:Math.max(P.lean,.22),tw:P.tw+s2*.1,bob:P.bob-(1-r)*.05,hR:R?.4-r*.9:0,hL:R?0:.4-r*.9,zL:.12,zR:-.12},wt('dr',this.hasBall&&this.shootT<0));
56
  P=mix(P,{aL:-1.3-q*1.6,aR:-1.3-q*1.6,eR:-.9+q*.85,eL:-.8+q*.5,kL:air?.25:.7*(1-q),kR:air?.25:.7*(1-q),lean:-.05,hR:-.2+flick,hL:-.1+flick*.4,lL:air?-.3:0,lR:air?-.1:0,bob:-.1*(1-q),zL:0,zR:0,tw:0},wt('sh',this.shootT>=0));
57
  P=mix(P,{aR:-.8-sl*1.3,eR:-.3,aL:-1.1,eL:-.6,lean:.3,kL:.7,kR:.5,zR:-.3,hR:-.4},wt('sl',this.stealT>0));
58
  P=mix(P,{aL:-1.5,aR:-1.5,eL:-1.3+ps*1.2,eR:-1.3+ps*1.2,lean:.08+ps*.1,hL:-.5+ps,hR:-.5+ps,zL:0,zR:0},wt('pa',this.passT>0));
59
  P=mix(P,{aL:-3,aR:-3,eL:0,eR:0,kL:.4,kR:.9,lean:-.1,lL:-.2,lR:.5,zL:0,zR:0},wt('bk',this.blockT>0&&this.shootT<0));
60
  P=mix(P,{aL:-2.8+Math.sin(gt*10)*.3,aR:-2.8-Math.sin(gt*10)*.3,eL:-.3,eR:-.3,zL:-.3,zR:.3,bob:Math.abs(Math.sin(gt*8))*.35,kL:.3,kR:.3,lean:-.1},wt('ce',celeb&&g.cel===this.team));
61
  P=mix(P,{aL:-2.6,aR:-2.6,eL:-2.2,eR:-2.2,lean:.3,kL:.15,kR:.15,hd:.5,zL:0,zR:0},wt('lo',celeb&&g.cel!==this.team));
62
  P=mix(P,{aL:-1.2+Math.sin(gt*17)*.5,aR:-1.4+Math.sin(gt*15+1)*.5,eL:-.4,eR:-.4,kL:.5+Math.sin(gt*13)*.3,kR:.3+Math.sin(gt*11)*.3,zL:-.6,zR:.6,lzL:-.3,lzR:.3},wt('fl',this.flopT>0));
63
  if(this.land>0){P.kL=P.kR=Math.max(P.kL,.75);P.bob=-.12}
64
  const yv=(this.yaw-(this.pyaw===undefined?this.yaw:this.pyaw))/Math.max(dt,.001);this.pyaw=this.yaw;
65
  P.roll+=clamp(-yv*.02,-.22,.22)+((this.dizzyT>0||this.stun>.3)?Math.sin(gt*9)*.2:0)-(this.dashT>0?(this.dl||1)*.3*this.dashT/.28:0);
66
  let to=Math.atan2(b.x-this.x,b.z-this.z)-this.yaw;while(to>Math.PI)to-=6.2832;while(to<-Math.PI)to+=6.2832;this.hyaw+=((this.flopT>0?0:clamp(to,-.9,.9)*.85)-this.hyaw)*Math.min(1,dt*8);
67
  const f=this.flopT>0?Math.min(1,this.flopT*5,(this.flopMax-this.flopT)*8):0,hdb=run?Math.sin(this.phase*2)*.05:br;
68
  this.legL.rotation.set(P.lL,0,P.lzL);this.legR.rotation.set(P.lR,0,P.lzR);this.kneeL.rotation.x=P.kL;this.kneeR.rotation.x=P.kR;this.armL.rotation.set(P.aL,0,P.zL);this.armR.rotation.set(P.aR,0,P.zR);this.elbL.rotation.x=P.eL;this.elbR.rotation.x=P.eR;this.handL.rotation.x=P.hL;this.handR.rotation.x=P.hR;this.head.rotation.set(hdb+P.hd,this.hyaw,0);
69
  this.body.rotation.set(f>0?-1.45*f:P.lean,f>0?0:P.tw,f>0?0:P.roll);this.body.position.y=.55*f+P.bob;
70
  {const s=clamp(this.vy*.012,-.08,.08)+(this.land>0?-.05:0);this.root.scale.set(1-s*.5,1+s,1-s*.5)}
71
  const dz=this.dizzyT>0||this.flopT>0;this.stars.visible=dz;this.setDizzy(dz);if(dz){this.stars.position.set(0,4.1-2.5*f,-2.7*f);this.stars.children.forEach((s,i)=>{const a=gt*6+i*1.2566;s.position.set(Math.cos(a)*.85,Math.sin(a*2)*.12,Math.sin(a)*.85)})}
72
  this.root.position.set(this.x,this.y,this.z);this.root.rotation.y=this.yaw;this.sh.position.set(this.x,.03,this.z);{const q=Math.max(.5,1-this.y*.25);this.sh.scale.set(q,q,1)}
73
  this.tag.position.set(this.x,this.y+4.4,this.z)}
74
 destroy(){this.g.scene.remove(this.sh);this.g.scene.remove(this.root);this.g.scene.remove(this.tag)}
75
}
76
