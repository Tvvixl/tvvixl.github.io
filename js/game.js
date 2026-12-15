// ---------- audio ----------
const sfx={ctx:null,muted:false,
 init(){if(!this.ctx){const A=window.AudioContext||window.webkitAudioContext;if(A)this.ctx=new A()}if(this.ctx&&this.ctx.state==='suspended')this.ctx.resume()},
 tone(f0,f1,d,type='sine',v=.2){if(this.muted)return;this.init();const c=this.ctx;if(!c)return;const t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(1,f1),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02)},
 bounce(i=1){this.tone(150,60,.1,'sine',.22*i)},swish(){this.tone(950,320,.25,'triangle',.12)},rim(i=4){const n=performance.now();if(n-(this._r||0)<130)return;this._r=n;const v=Math.max(.01,Math.min(.05,.004*i));this.tone(780,740,.22,'sine',v);this.tone(1180,1100,.14,'sine',v*.6)},
 click(){this.tone(540,820,.07,'triangle',.05)},
 music(on){clearInterval(this._m);if(!on)return;let i=0;const n=[261.6,329.6,392,329.6,293.7,349.2,440,349.2];this._m=setInterval(()=>{if(this.muted||!this.ctx||this.ctx.state!=='running')return;const f=n[i++%8];this.tone(f,f*.99,.5,'triangle',.03);if(i%4===1)this.tone(f/2,f/2*.99,1.2,'sine',.05)},300)},
 amb(){if(this._amb)return;this.init();const c=this.ctx;if(!c)return;const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=b;s.loop=true;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=650;const g=c.createGain();g.gain.value=this.muted?0:.025;s.connect(f);f.connect(g);g.connect(c.destination);s.start();this._amb=g},
 roar(){if(this.muted||!this._amb)return;const g=this._amb.gain,t=this.ctx.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(.09,t);g.exponentialRampToValueAtTime(.025,t+2.5)},
 whistle(){this.tone(2800,2700,.3,'sine',.14)},oof(){this.tone(210,120,.2,'sawtooth',.14)},horn(){this.tone(220,200,.9,'sawtooth',.1);this.tone(277,250,.9,'sawtooth',.08)}
};
 
