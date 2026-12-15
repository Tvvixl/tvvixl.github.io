// ---------- textures ----------
2
function faceTex(dizzy,bg='#facc15'){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,128,128);x.lineCap='round';
3
 if(!dizzy){x.fillStyle='#fff';[[42,54],[86,54]].forEach(([a,b])=>{x.beginPath();x.ellipse(a,b,13,15,0,0,7);x.fill()});x.fillStyle='#1e293b';[[45,57],[89,57]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,7,0,7);x.fill()});
4
  x.strokeStyle='#92400e';x.lineWidth=6;x.beginPath();x.moveTo(26,30);x.lineTo(56,26);x.moveTo(72,26);x.lineTo(102,30);x.stroke();
5
  x.fillStyle='#7f1d1d';x.beginPath();x.moveTo(40,84);x.quadraticCurveTo(64,114,88,84);x.closePath();x.fill();x.fillStyle='#fff';x.fillRect(48,84,32,8)}
6
 else{x.strokeStyle=x.fillStyle='#1e293b';x.lineWidth=6;[[44,52],[84,52]].forEach(([a,b])=>{x.beginPath();x.moveTo(a-9,b-9);x.lineTo(a+9,b+9);x.moveTo(a+9,b-9);x.lineTo(a-9,b+9);x.stroke()});x.beginPath();x.arc(64,92,12,Math.PI,0);x.stroke()}
7
 return new THREE.CanvasTexture(c)}
8
const FACE_N=faceTex(false),FACE_D=faceTex(true),FC={};function faceFor(d,bg){const k=d+bg;return FC[k]||(FC[k]=faceTex(d,bg))}
9


function courtTex(){const CL=L+6,CW=W+5,S=2048/CL,c=document.createElement('canvas');c.width=2048;c.height=Math.round(CW*S);const x=c.getContext('2d'),X=v=>(v+CL/2)*S,Z=v=>(v+CW/2)*S,pw=.5*S,rn=n=>Math.abs((Math.sin(n*127.1)*43758.5453)%1);
10
 for(let i=0;i*pw<c.height;i++){x.fillStyle=`hsl(33,${50+rn(i)*8}%,${58+rn(i+9)*8}%)`;x.fillRect(0,i*pw,c.width,pw+1);x.fillStyle='rgba(120,70,30,.1)';for(let k=0;k<4;k++)x.fillRect(rn(i*7+k)*c.width,i*pw+rn(i*3+k)*pw,rn(k+i)*300,2);x.fillStyle='rgba(90,50,20,.35)';x.fillRect(0,i*pw,c.width,2);x.fillRect(rn(i*5)*c.width,i*pw,3,pw)}
11
 x.fillStyle='rgba(15,23,42,.62)';x.beginPath();x.rect(0,0,c.width,c.height);x.rect(X(-L/2),Z(-W/2),L*S,W*S);x.fill('evenodd');
12
 x.strokeStyle='#fff';x.lineWidth=7;x.lineCap='round';x.strokeRect(X(-L/2),Z(-W/2),L*S,W*S);x.beginPath();x.moveTo(X(0),Z(-W/2));x.lineTo(X(0),Z(W/2));x.stroke();
13
 x.fillStyle='rgba(194,65,12,.6)';x.beginPath();x.arc(X(0),Z(0),2.4*S,0,7);x.fill();x.stroke();
14
 x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font='900 '+.62*S+'px sans-serif';x.fillText("TWIXL'S",X(0),Z(-.35));x.font='900 '+.36*S+'px sans-serif';x.fillText('BASKETBALL',X(0),Z(.55));
15
 x.fillStyle='rgba(251,146,60,.92)';x.font='900 '+1.1*S+'px sans-serif';x.fillText("TWIXL'S BASKETBALL",X(0),Z(-W/2-1.25));x.fillText("TWIXL'S BASKETBALL",X(0),Z(W/2+1.25));
16
 [-1,1].forEach(s=>{const bx=s*L/2,hx=s*HX,kx=bx-s*7,a=Math.asin(8.2/ARC),ex=hx-s*ARC*Math.cos(a),kw=Math.abs(X(kx)-X(bx)),kl=Math.min(X(bx),X(kx)),a0=s<0?-Math.PI/2:Math.PI/2;
17
  x.fillStyle=s<0?'rgba(29,78,216,.62)':'rgba(185,28,28,.62)';x.fillRect(kl,Z(-3),kw,6*S);x.strokeRect(kl,Z(-3),kw,6*S);
18
  x.beginPath();x.arc(X(kx),Z(0),2.4*S,a0,a0+Math.PI);x.stroke();x.setLineDash([14,12]);x.beginPath();x.arc(X(kx),Z(0),2.4*S,a0+Math.PI,a0+2*Math.PI);x.stroke();x.setLineDash([]);
19
  x.beginPath();if(s<0)x.arc(X(hx),Z(0),ARC*S,-a,a);else x.arc(X(hx),Z(0),ARC*S,Math.PI-a,Math.PI+a);x.stroke();
20
  [-8.2,8.2].forEach(zz=>{x.beginPath();x.moveTo(X(bx),Z(zz));x.lineTo(X(ex),Z(zz));x.stroke()});
21
  x.beginPath();x.arc(X(hx),Z(0),1.6*S,a0,a0+Math.PI);x.stroke();
22
  x.beginPath();for(const d of[2,3.6,5.2]){const px=X(bx-s*d);[-3,3].forEach(zz=>{x.moveTo(px,Z(zz));x.lineTo(px,Z(zz>0?zz+.5:zz-.5))})}x.moveTo(X(hx+s*1.15),Z(-1.9));x.lineTo(X(hx+s*1.15),Z(1.9));x.stroke()});
23
 const tx=new THREE.CanvasTexture(c);tx.anisotropy=8;return tx}
24
function nameSprite(label,color){const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.fillStyle='rgba(15,23,42,.75)';x.beginPath();if(x.roundRect)x.roundRect(18,10,220,44,14);else x.rect(18,10,220,44);x.fill();
25
 x.font=(label.length<3?'900 34px':'900 22px')+' sans-serif';x.fillStyle=color;x.textAlign='center';x.textBaseline='middle';x.fillText(label,128,33);
26
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false}));s.scale.set(2.8,.7,1);return s}
27
function starTex(){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.beginPath();for(let i=0;i<10;i++){const r=i%2?12:28,a=-Math.PI/2+i*Math.PI/5;x.lineTo(32+Math.cos(a)*r,34+Math.sin(a)*r)}x.closePath();x.fillStyle='#fde047';x.fill();x.lineWidth=4;x.strokeStyle='#f59e0b';x.stroke();return new THREE.CanvasTexture(c)}
28
const STAR_T=starTex();
29
