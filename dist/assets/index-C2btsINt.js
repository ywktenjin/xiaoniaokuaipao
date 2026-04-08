(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const d of o.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&n(d)}).observe(document,{childList:!0,subtree:!0});function s(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(a){if(a.ep)return;a.ep=!0;const o=s(a);fetch(a.href,o)}})();const Et=420,Z=720,x={x:110,width:48,height:34,gravity:1880,maxFallSpeed:900,flapRotation:-24,fallRotation:82},f={width:78,gapSize:182,speed:168,spacing:220,minHeight:90,spawnOffset:150},j={groundHeight:118,skylineSpeed:38,floorSpeed:f.speed,pipeCount:4},Kt={classic:"/audio/classic-flowerbed.ogg",sunset:"/audio/desert-travel.ogg"},Ut={mecha:{oscillator:"sawtooth",accent:"triangle",notes:[220,277.18,329.63,392,329.63,277.18],noteDuration:.28,accentOffset:.14,accentGain:.32},sakura:{oscillator:"sine",accent:"triangle",notes:[392,440,523.25,587.33,523.25,440],noteDuration:.38,accentOffset:.19,accentGain:.2},lava:{oscillator:"square",accent:"sawtooth",notes:[164.81,196,220,164.81,246.94,220],noteDuration:.24,accentOffset:.12,accentGain:.34}};function _t(t=.38){const e={volume:t,started:!1,currentTheme:null,htmlAudio:null,context:null,masterGain:null,schedulerId:0,nextNoteTime:0,noteIndex:0};function s(){const l=window.AudioContext||window.webkitAudioContext;return l?(e.context||(e.context=new l,e.masterGain=e.context.createGain(),e.masterGain.gain.value=e.volume,e.masterGain.connect(e.context.destination)),e.context):null}function n(){e.schedulerId&&(window.clearInterval(e.schedulerId),e.schedulerId=0)}function a(){e.htmlAudio&&(e.htmlAudio.pause(),e.htmlAudio.currentTime=0)}function o(l,r,u,N){if(!e.masterGain)return;const L=l.createOscillator(),B=l.createGain();L.type=r.oscillator,L.frequency.setValueAtTime(N,u),B.gain.setValueAtTime(1e-4,u),B.gain.exponentialRampToValueAtTime(.055,u+.015),B.gain.exponentialRampToValueAtTime(1e-4,u+r.noteDuration),L.connect(B),B.connect(e.masterGain),L.start(u),L.stop(u+r.noteDuration+.02);const q=l.createOscillator(),G=l.createGain(),O=u+r.accentOffset;q.type=r.accent,q.frequency.setValueAtTime(N*2,O),G.gain.setValueAtTime(1e-4,O),G.gain.exponentialRampToValueAtTime(.055*r.accentGain,O+.01),G.gain.exponentialRampToValueAtTime(1e-4,O+r.noteDuration*.6),q.connect(G),G.connect(e.masterGain),q.start(O),q.stop(O+r.noteDuration*.62)}function d(l){const r=s(),u=Ut[l];if(!r||!u)return;n(),e.nextNoteTime=r.currentTime+.04,e.noteIndex=0;const N=()=>{for(;e.nextNoteTime<r.currentTime+.24;){const L=u.notes[e.noteIndex%u.notes.length];o(r,u,e.nextNoteTime,L),e.nextNoteTime+=u.noteDuration,e.noteIndex+=1}};N(),e.schedulerId=window.setInterval(N,120)}function p(l){e.volume=l,e.htmlAudio&&(e.htmlAudio.volume=l),e.masterGain&&(e.masterGain.gain.value=l)}function v(l){if(e.currentTheme=l,!e.started){p(e.volume);return}a(),n();const r=Kt[l];if(r){const u=e.htmlAudio??new Audio;u.src=r,u.loop=!0,u.preload="auto",u.volume=e.volume,e.htmlAudio=u,u.play().catch(()=>{});return}e.htmlAudio&&(e.htmlAudio.removeAttribute("src"),e.htmlAudio.load()),(l==="mecha"||l==="sakura"||l==="lava")&&d(l)}function b(l){e.started=!0;const r=s();r&&r.state==="suspended"&&r.resume().catch(()=>{}),v(l)}return{ensurePlayback:b,setVolume:p,switchTheme:v}}function nt(t,e,s){return Math.max(e,Math.min(s,t))}function lt(t){return x.x+t.dashOffset}function Jt(t){return x.width*t.scale}function Mt(t){return x.height*t.scale}function Ot(t){const n=lt(t),a=Jt(t),o=Mt(t),d=Math.max(1.5,6*t.scale),p=Math.max(1.5,5*t.scale);return{left:n+d,right:n+a-d,top:t.y+p,bottom:t.y+o-p}}function it(t,e){return t.left<e.right&&t.right>e.left&&t.top<e.bottom&&t.bottom>e.top}function Pt(t,e){const s=f.minHeight,n=t-f.gapSize-s,a=s+(n-s)/2,o=(n-s)*(.22+e.obstacleTightness*.74),d=Math.max(s,a-o/2),p=Math.min(n,a+o/2);return d+Math.random()*Math.max(1,p-d)}function Qt(t,e,s,n,a){const o=a>0?.28:1;t.velocityY=nt(t.velocityY+x.gravity*s*o*e,-515*1.6,x.maxFallSpeed*Math.max(1,s*.9)),a>0&&(t.velocityY=Math.min(t.velocityY,-130)),t.y+=t.velocityY*e,t.rotation=nt(t.rotation+(t.velocityY>0?220:-350)*e,x.flapRotation,x.fallRotation),t.y<0&&(t.y=0,t.velocityY=0);const d=Mt(t);return t.y+d>=n?(t.y=n-d,!0):!1}const Ct=[{id:"classic",name:"经典草地"},{id:"mecha",name:"机甲都市"},{id:"sunset",name:"落日沙海"},{id:"sakura",name:"樱空之城"},{id:"lava",name:"熔岩工厂"}],E=[{id:"classic",name:"经典黄羽",title:"圆润原版",desc:"金黄色小鸟，轻松卡通。"},{id:"mecha",name:"机甲银翼",title:"机械装甲",desc:"冷光金属外壳和科技感高光。"},{id:"sunset",name:"暮光铜羽",title:"落日铜鸟",desc:"暖橙色机身，像夕阳镀层。"},{id:"sakura",name:"樱粉轻羽",title:"樱花少女",desc:"粉白主色，轻盈柔和。"},{id:"lava",name:"熔岩战鸟",title:"重装火翼",desc:"炽热装甲与熔炉核心。"}],ot={jet:{label:"喷射",size:50,duration:1.1,svg:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3l6 6-5 2-3 6-3-3-4 1 1-4-3-3 6-3 2-5z"/></svg>'},boost:{label:"变小",size:50,duration:2,svg:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h10l-3-3 2-2 7 7-7 7-2-2 3-3H4v-4zm0 8h8v3H4v-3zm0-11h6v3H4V5z"/></svg>'},shield:{label:"免死一次",size:50,svg:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l7 3v6c0 5-3.4 9.6-7 11-3.6-1.4-7-6-7-11V5l7-3zm0 4.2L8 7.9v3c0 3.6 2.1 6.7 4 7.8 1.9-1.1 4-4.2 4-7.8v-3l-4-1.7z"/></svg>'}},$t=document.querySelector("#app");if(!$t)throw new Error("App root not found");$t.innerHTML=`
  <main class="page-shell">
    <div class="launch-screen visible" data-launch-screen>
      <div class="launch-panel">
        <p class="launch-tag">准备起飞</p>
        <h2>小鸟快跑！</h2>
        <p>点击开始游戏，穿过管道、保持节奏，看看你能飞多远。</p>
        <button class="launch-button" type="button" data-launch-button>点击开始游戏</button>
      </div>
    </div>
    <section class="game-card">
      <div class="game-shell">
        <div class="game-titlebar">
          <p class="game-theme-name" data-theme-kicker>落日沙海</p>
        </div>
        <div class="game-frame" data-frame>
          <div class="backdrop aura"></div>
          <div class="backdrop orb"></div>
          <div class="backdrop ring ring-a"></div>
          <div class="backdrop ring ring-b"></div>
          <div class="backdrop spark spark-a"></div>
          <div class="backdrop spark spark-b"></div>
          <div class="backdrop spark spark-c"></div>
          <div class="backdrop horizon-grid"></div>
          <div class="backdrop skyline skyline-back"></div>
          <div class="backdrop skyline skyline-front"></div>
          <div class="backdrop ridge ridge-back"></div>
          <div class="backdrop ridge ridge-front"></div>
          <div class="backdrop cloud cloud-a"></div>
          <div class="backdrop cloud cloud-b"></div>
          <div class="backdrop cloud cloud-c"></div>
          <div class="backdrop petal petal-a"></div>
          <div class="backdrop petal petal-b"></div>
          <div class="backdrop ember ember-a"></div>
          <div class="backdrop ember ember-b"></div>
          <div class="backdrop cockpit cockpit-left"></div>
          <div class="backdrop cockpit cockpit-right"></div>
          <div class="backdrop floor-glow"></div>

          <div class="menu-wrap">
            <button class="menu-button" type="button" data-open-menu>菜单</button>
          </div>

          <div class="pipe-layer" data-pipes></div>
          <div class="powerup-layer" data-powerups></div>

          <div class="bird" data-bird>
            <div class="bird-eye"></div>
            <div class="bird-beak"></div>
            <div class="bird-wing"></div>
          </div>

          <div class="ground" data-ground></div>

          <div class="scoreboard">
            <span class="score-label">得分</span>
            <strong class="score-value" data-score>0</strong>
          </div>
          <div class="status-bar" data-status-bar></div>

          <div class="overlay visible" data-overlay>
            <div class="panel">
              <p class="panel-tag" data-panel-tag>点击开始</p>
              <h2 data-panel-title>让小鸟继续飞</h2>
              <p data-panel-text>点击、轻触或按空格键起飞，穿过管道就能得分。</p>
            </div>
          </div>

          <div class="settings-modal" data-menu-modal hidden>
            <div class="settings-backdrop" data-close-menu></div>
            <div class="menu-panel">
              <p class="settings-kicker">游戏菜单</p>
              <h3>选择操作</h3>
              <div class="menu-list">
                <button class="menu-list-item" type="button" data-menu-action="continue">继续</button>
                <button class="menu-list-item" type="button" data-menu-action="difficulty">难度</button>
                <button class="menu-list-item" type="button" data-menu-action="music">音乐</button>
                <button class="menu-list-item" type="button" data-menu-action="theme">主题</button>
                <button class="menu-list-item" type="button" data-menu-action="skin">皮肤</button>
              </div>
            </div>
          </div>

          <div class="settings-modal" data-difficulty-modal hidden>
            <div class="settings-backdrop" data-close-difficulty></div>
            <div class="settings-panel difficulty-panel">
              <div class="settings-head">
                <div>
                  <p class="settings-kicker">难度设置</p>
                  <h3>拖动滑块调整挑战强度</h3>
                </div>
                <button class="close-button" type="button" data-close-difficulty>关闭</button>
              </div>
              <div class="difficulty-group">
                <div class="difficulty-labels"><span>阻碍物高度变化</span><strong data-obstacle-value>50%</strong></div>
                <input class="difficulty-slider" type="range" min="0" max="100" value="50" data-obstacle-slider />
              </div>
              <div class="difficulty-group">
                <div class="difficulty-labels"><span>重力下降速度</span><strong data-gravity-value>50%</strong></div>
                <input class="difficulty-slider" type="range" min="0" max="100" value="50" data-gravity-slider />
              </div>
              <div class="difficulty-group">
                <div class="difficulty-labels"><span>弹跳高度</span><strong data-jump-value>50%</strong></div>
                <input class="difficulty-slider" type="range" min="0" max="100" value="50" data-jump-slider />
              </div>
              <div class="difficulty-group">
                <div class="difficulty-labels"><span>阻碍物之间的间距</span><strong data-spacing-value>50%</strong></div>
                <input class="difficulty-slider" type="range" min="0" max="100" value="50" data-spacing-slider />
              </div>
            </div>
          </div>

          <div class="settings-modal" data-music-modal hidden>
            <div class="settings-backdrop" data-close-music></div>
            <div class="settings-panel difficulty-panel">
              <div class="settings-head">
                <div>
                  <p class="settings-kicker">音乐设置</p>
                  <h3>拖动滑块调整背景音乐音量</h3>
                </div>
                <button class="close-button" type="button" data-close-music>关闭</button>
              </div>
              <div class="difficulty-group">
                <div class="difficulty-labels"><span>背景音乐音量</span><strong data-music-value>38%</strong></div>
                <input class="difficulty-slider" type="range" min="0" max="100" value="38" data-music-slider />
              </div>
            </div>
          </div>

          <div class="settings-modal" data-theme-modal hidden>
            <div class="settings-backdrop" data-close-theme></div>
            <div class="settings-panel">
              <div class="settings-head">
                <div>
                  <p class="settings-kicker">场景主题</p>
                  <h3>选择游戏场景</h3>
                </div>
                <button class="close-button" type="button" data-close-theme>关闭</button>
              </div>
              <div class="theme-grid">
                ${Ct.map(t=>`
                  <button class="theme-card" type="button" data-theme-option="${t.id}">
                    <span class="theme-chip">${t.name}</span>
                    <strong>${t.name}</strong>
                  </button>
                `).join("")}
              </div>
            </div>
          </div>

          <div class="settings-modal" data-skin-modal hidden>
            <div class="settings-backdrop" data-close-skin></div>
            <div class="settings-panel skin-panel">
              <div class="settings-head">
                <div>
                  <p class="settings-kicker">飞鸟皮肤</p>
                  <h3>选择小鸟外观</h3>
                </div>
                <button class="close-button" type="button" data-close-skin>关闭</button>
              </div>
              <div class="skin-carousel">
                <button class="carousel-button" type="button" data-skin-nav="prev">&lsaquo;</button>
                <div class="skin-preview-card">
                  <div class="skin-preview-stage">
                    <div class="skin-preview-bird bird" data-skin-preview-bird>
                      <div class="bird-eye"></div>
                      <div class="bird-beak"></div>
                      <div class="bird-wing"></div>
                    </div>
                  </div>
                  <div class="skin-preview-copy">
                    <span class="theme-chip" data-skin-name></span>
                    <strong data-skin-title></strong>
                    <span data-skin-desc></span>
                    <button class="launch-button skin-apply-button" type="button" data-apply-skin>使用这款皮肤</button>
                  </div>
                </div>
                <button class="carousel-button" type="button" data-skin-nav="next">&rsaquo;</button>
              </div>
              <div class="carousel-dots">
                ${E.map((t,e)=>`<button class="carousel-dot" type="button" data-skin-jump="${e}" aria-label="预览${t.name}"></button>`).join("")}
              </div>
            </div>
          </div>
        </div>
        <div class="controls">
          <span>操作方式</span>
          <p>点击、轻触或按 <kbd>空格键</kbd></p>
        </div>
      </div>
    </section>
  </main>
`;function i(t){const e=document.querySelector(t);if(!e)throw new Error(`Missing element: ${t}`);return e}const ct=i("[data-frame]"),w=i("[data-bird]"),Zt=i("[data-pipes]"),te=i("[data-powerups]"),_=i("[data-score]"),ee=i(".scoreboard"),ae=i("[data-status-bar]"),se=i("[data-overlay]"),ne=i("[data-panel-tag]"),ie=i("[data-panel-title]"),oe=i("[data-panel-text]"),ce=i("[data-ground]"),z=i("[data-launch-screen]"),le=i("[data-launch-button]"),de=i("[data-theme-kicker]"),xt=i("[data-menu-modal]"),wt=i("[data-difficulty-modal]"),Tt=i("[data-music-modal]"),At=i("[data-theme-modal]"),Lt=i("[data-skin-modal]"),re=i("[data-skin-preview-bird]"),ue=i("[data-skin-name]"),pe=i("[data-skin-title]"),fe=i("[data-skin-desc]"),Nt=i("[data-apply-skin]"),ve=i("[data-open-menu]"),dt=i("[data-obstacle-slider]"),rt=i("[data-gravity-slider]"),ut=i("[data-jump-slider]"),pt=i("[data-spacing-slider]"),ft=i("[data-music-slider]"),me=i("[data-obstacle-value]"),ge=i("[data-gravity-value]"),he=i("[data-jump-value]"),ye=i("[data-spacing-value]"),be=i("[data-music-value]"),ke=Array.from(document.querySelectorAll("[data-close-menu]")),xe=Array.from(document.querySelectorAll("[data-close-difficulty]")),we=Array.from(document.querySelectorAll("[data-close-music]")),Te=Array.from(document.querySelectorAll("[data-close-theme]")),Ae=Array.from(document.querySelectorAll("[data-close-skin]")),Le=Array.from(document.querySelectorAll("[data-menu-action]")),Bt=Array.from(document.querySelectorAll("[data-theme-option]")),Se=Array.from(document.querySelectorAll("[data-skin-nav]")),qt=Array.from(document.querySelectorAll("[data-skin-jump]")),P=Z-j.groundHeight,Ee=Array.from({length:j.pipeCount},()=>Ie()),D=_t(.38);let m="ready",tt=0,I=0,J=0,Q=0,Y="sunset",R="sunset",vt=!1,Gt=!1,It=!1,Vt=!1,jt=!1,M=E.findIndex(t=>t.id===R),St=1,T=0,A=0,y=0,S=!1,V=null,H=0;const h={gravityScale:1.375,obstacleTightness:.5,jumpScale:1,spacingScale:1.25},c={y:Z*.42,velocityY:0,rotation:0,dashOffset:0,scale:1},C=[],et=[],$=new Map;function mt(t,e,s,n){ne.textContent=t,ie.textContent=e,oe.textContent=s,se.classList.toggle("visible",n)}function g(t,e,s,n,a=0){const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const d=new o,p=d.createOscillator(),v=d.createGain(),b=d.currentTime+a;p.type=s,p.frequency.setValueAtTime(t,b),v.gain.setValueAtTime(1e-4,b),v.gain.exponentialRampToValueAtTime(n,b+.01),v.gain.exponentialRampToValueAtTime(1e-4,b+e),p.connect(v),v.connect(d.destination),p.start(b),p.stop(b+e+.03)}function Me(t){t==="jet"?(g(520,.09,"sawtooth",.05),g(760,.12,"triangle",.05,.05)):t==="boost"?(g(410,.08,"square",.05),g(580,.08,"square",.05,.05),g(760,.1,"triangle",.05,.1)):(g(600,.1,"triangle",.05),g(820,.14,"sine",.05,.06))}function Oe(){g(260,.08,"square",.05),g(180,.16,"triangle",.05,.05)}function gt(){return f.spacing*h.spacingScale}function F(){return vt||Gt||It||Vt||jt}function W(){w.classList.toggle("shield-active",y>0),w.classList.toggle("shield-phase",S),w.classList.toggle("boost-active",!1)}function Ht(){_.textContent=String(tt),_.classList.remove("score-pop"),_.offsetWidth,_.classList.add("score-pop");const t=document.createElement("span");t.className="score-float",t.textContent="+1",ee.appendChild(t),window.setTimeout(()=>t.remove(),620)}function X(){const t=[];if(T>0&&t.push(`<span class="status-pill status-jet">喷射 ${T.toFixed(1)}s</span>`),A>0){const e=A<1?" status-ending":"";t.push(`<span class="status-pill status-boost${e}">变小 倒计时 ${A.toFixed(1)}s</span>`)}y>0&&t.push(`<span class="status-pill status-shield">免死 ${y} 次</span>`),S&&t.push('<span class="status-pill status-shield status-phase">护盾穿透中</span>'),ae.innerHTML=t.join("")}function Pe(){be.textContent=`${ft.value}%`}function k(t){vt=t,xt.hidden=!t,xt.classList.toggle("visible",t)}function ht(t){Gt=t,wt.hidden=!t,wt.classList.toggle("visible",t)}function yt(t){It=t,Tt.hidden=!t,Tt.classList.toggle("visible",t)}function at(t){Vt=t,At.hidden=!t,At.classList.toggle("visible",t)}function st(t){jt=t,Lt.hidden=!t,Lt.classList.toggle("visible",t),t&&(M=E.findIndex(e=>e.id===R),K())}function Ce(){k(!1),ht(!1),yt(!1),at(!1),st(!1)}function $e(){me.textContent=`${dt.value}%`,ge.textContent=`${rt.value}%`,he.textContent=`${ut.value}%`,ye.textContent=`${pt.value}%`}function zt(t){Y=t,document.body.dataset.theme=t;const e=Ct.find(s=>s.id===t);e&&(de.textContent=e.name),Bt.forEach(s=>s.classList.toggle("active",s.dataset.themeOption===t)),D.switchTheme(t)}function Dt(t){R=t,document.body.dataset.skin=t}function K(){const t=E[M];re.dataset.previewSkin=t.id,ue.textContent=t.name,pe.textContent=t.title,fe.textContent=t.desc,Nt.textContent=R===t.id?"当前已使用":"使用这款皮肤",qt.forEach((e,s)=>e.classList.toggle("active",s===M))}function Ne(){if(m==="running")return;const t=gt();C.forEach((e,s)=>{e.x=Et+f.spawnOffset+s*t})}function U(){h.obstacleTightness=Number(dt.value)/100,h.gravityScale=.75+Number(rt.value)/100*1.25,h.jumpScale=.72+Number(ut.value)/100*1.05,h.spacingScale=.7+Number(pt.value)/100*1.35,$e(),Ne(),kt()}function Yt(){D.setVolume(Number(ft.value)/100),Pe()}function Be(){et.length=0,$.forEach(t=>t.remove()),$.clear()}function Rt(t){if(Math.random()>.45)return;const e=["jet","boost","shield"],s=e[Math.floor(Math.random()*e.length)],n=ot[s],a={id:St,type:s,size:n.size,x:t-96,y:nt(120+Math.random()*(P-220),90,P-140),active:!0};St+=1,et.push(a);const o=document.createElement("div");o.className=`powerup powerup-${s}`,o.innerHTML=n.svg,te.appendChild(o),$.set(a.id,o)}function bt(){m="ready",tt=0,I=0,J=0,Q=0,T=0,A=0,y=0,S=!1,V=null,H=0,c.y=Z*.42,c.velocityY=0,c.rotation=0,c.dashOffset=0,c.scale=1,C.length=0,Be();const t=gt();for(let e=0;e<j.pipeCount;e+=1){const s={x:Et+f.spawnOffset+e*t,gapTop:Pt(P,h),passed:!1};C.push(s),Rt(s.x)}Ht(),X(),W(),kt(),mt("点击开始","让小鸟继续飞","点击、轻触或按空格键起飞，穿过管道就能得分。",!0)}function Ft(){if(!(F()||z.classList.contains("visible"))){if(m==="gameover"){bt();return}m==="ready"&&(m="running",mt("","","",!1)),c.velocityY=-515*h.jumpScale,c.rotation=x.flapRotation,w.classList.remove("hit")}}function qe(){z.classList.remove("visible"),D.ensurePlayback(Y),bt()}function Ge(){if(y>0){y-=1,w.classList.add("shield-hit"),window.setTimeout(()=>w.classList.remove("shield-hit"),220),Oe(),X(),W();return}Wt()}function Wt(){m!=="gameover"&&(m="gameover",H=.32,w.classList.add("hit"),mt("本局结束","再来一次",`最终得分：${tt}。点击、轻触或按空格键重新开始。`,!0))}function Ie(){const t=document.createElement("div");t.className="pipe-pair",t.innerHTML=`
    <div class="pipe pipe-top"><span class="pipe-cap"></span></div>
    <div class="pipe pipe-bottom"><span class="pipe-cap"></span></div>
  `,Zt.appendChild(t);const e=t.querySelector(".pipe-top"),s=t.querySelector(".pipe-bottom");if(!e||!s)throw new Error("Pipe elements failed to initialize");return{pair:t,top:e,bottom:s}}function kt(){w.style.transform=`translate(${lt(c)}px, ${c.y}px) rotate(${c.rotation}deg) scale(${c.scale})`,ct.classList.toggle("screen-shake",H>0),C.forEach((t,e)=>{const s=t.gapTop,n=t.gapTop+f.gapSize,a=Z-n,o=Ee[e];o.pair.style.transform=`translateX(${t.x}px)`,o.top.style.height=`${s}px`,o.bottom.style.height=`${a}px`,o.bottom.style.top="auto"}),et.forEach(t=>{const e=$.get(t.id);e&&(e.style.transform=`translate(${t.x}px, ${t.y}px)`,e.classList.toggle("hidden",!t.active))}),ct.style.setProperty("--world-offset",`${J}px`),ce.style.setProperty("--ground-offset",`${Q}px`)}function Ve(t){t==="jet"&&(T=ot.jet.duration,c.velocityY=Math.min(c.velocityY,-180)),t==="boost"&&(A=ot.boost.duration,c.scale=.5),t==="shield"&&(y=Math.min(1,y+1)),Me(t),X(),W()}function je(t){T=Math.max(0,T-t),A=Math.max(0,A-t),H=Math.max(0,H-t),c.scale+=((A>0?.5:1)-c.scale)*Math.min(1,t*14);const e=T>0?78:0;c.dashOffset+=(e-c.dashOffset)*Math.min(1,t*9),X(),W()}function He(t){if(m!=="running"||F()){c.rotation=c.rotation*Math.max(0,1-t*10);return}Qt(c,t,h.gravityScale,P,T)&&Wt()}function ze(t){if(m!=="running"||F())return;const e=f.speed,s=Ot(c);for(const n of et){if(!n.active)continue;n.x-=e*t;const a={left:n.x,right:n.x+n.size,top:n.y,bottom:n.y+n.size};it(s,a)&&(n.active=!1,$.get(n.id)?.classList.add("collecting"),window.setTimeout(()=>$.get(n.id)?.classList.add("hidden"),180),Ve(n.type))}}function De(t){if(m!=="running"||F())return;const e=f.speed,s=Ot(c),n=gt();S&&V&&V.x+f.width<s.left&&(S=!1,V=null,X(),W()),C.forEach(a=>{if(a.x-=e*t,!a.passed&&a.x+f.width<lt(c)&&(a.passed=!0,tt+=1,Ht()),a.x+f.width<-12){const p=Math.max(...C.map(v=>v.x));a.x=p+n,a.gapTop=Pt(P,h),a.passed=!1,Rt(a.x)}const o={left:a.x,right:a.x+f.width,top:0,bottom:a.gapTop},d={left:a.x,right:a.x+f.width,top:a.gapTop+f.gapSize,bottom:P+10};S||(it(s,o)||it(s,d))&&(y>0&&(S=!0,V=a),Ge())})}function Ye(t){J=(J+j.skylineSpeed*t)%720,Q=(Q+j.floorSpeed*t)%48}function Xt(t){I||(I=t);const e=Math.min((t-I)/1e3,.032);I=t,je(e),He(e),De(e),ze(e),Ye(e),kt(),requestAnimationFrame(Xt)}function Re(t){if(t instanceof KeyboardEvent&&t.code==="Escape"){Ce();return}z.classList.contains("visible")||F()||t instanceof KeyboardEvent&&t.code!=="Space"||(t.preventDefault(),D.ensurePlayback(Y),Ft())}window.addEventListener("keydown",Re);ct.addEventListener("pointerdown",t=>{const e=t.target;e.closest(".menu-wrap")||e.closest(".settings-panel")||(z.classList.contains("visible")||D.ensurePlayback(Y),Ft())});le.addEventListener("click",qe);ve.addEventListener("click",()=>{z.classList.contains("visible")||k(!vt)});Le.forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.menuAction;e==="continue"&&k(!1),e==="difficulty"&&(k(!1),ht(!0)),e==="music"&&(k(!1),yt(!0)),e==="theme"&&(k(!1),at(!0)),e==="skin"&&(k(!1),st(!0))})});ke.forEach(t=>t.addEventListener("click",()=>k(!1)));xe.forEach(t=>t.addEventListener("click",()=>ht(!1)));we.forEach(t=>t.addEventListener("click",()=>yt(!1)));Te.forEach(t=>t.addEventListener("click",()=>at(!1)));Ae.forEach(t=>t.addEventListener("click",()=>st(!1)));Bt.forEach(t=>{t.addEventListener("click",()=>{zt(t.dataset.themeOption),at(!1)})});Se.forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.skinNav==="prev"?-1:1;M=(M+e+E.length)%E.length,K()})});qt.forEach(t=>{t.addEventListener("click",()=>{M=Number(t.dataset.skinJump),K()})});Nt.addEventListener("click",()=>{Dt(E[M].id),K(),st(!1)});dt.addEventListener("input",U);rt.addEventListener("input",U);ut.addEventListener("input",U);pt.addEventListener("input",U);ft.addEventListener("input",Yt);zt(Y);Dt(R);K();U();Yt();bt();requestAnimationFrame(Xt);
