/* Energy Gauge Card — animated energy gauges for Home Assistant
 * https://github.com/airox2001/energy-gauge-cards
 * Styles: glass, sport, futuristic, industrial, factory, solar, inverter, washer, dishwasher, wave
 */
const EGC_VERSION = "1.3.0";

class EnergyGaugeCard extends HTMLElement {
  setConfig(c){
    if(!c||!c.entity) throw new Error('entity is required');
    c=Object.assign({},c);
    // Backward-compatible Italian aliases
    const IT={lavatrice:'washer',lavastoviglie:'dishwasher',vetro:'glass',sportivo:'sport',futuristico:'futuristic',industriale:'industrial',fabbrica:'factory',parco:'solar',acqua:'wave'};
    if(c.stile&&!c.style) c.style=c.stile; if(c.inverti!==undefined&&c.invert===undefined) c.invert=c.inverti;
    if(c.altezza&&!c.height) c.height=c.altezza; if(c.mostra_stile!==undefined&&c.show_style===undefined) c.show_style=c.mostra_stile;
    if(IT[c.style]) c.style=IT[c.style];
    this.c=Object.assign({min:0,max:3000,style:'glass'},c); if(!this.shadowRoot) this.attachShadow({mode:'open'}); this._k=null;
  }
  static getStubConfig(h){ const e=Object.keys(h.states).find(k=>k.startsWith('sensor.')&&h.states[k].attributes.unit_of_measurement==='W')||'sensor.power'; return {entity:e, style:'industrial', min:0, max:3000}; }
  getCardSize(){ return 5; }
  getGridOptions(){ return {columns:6, rows:5}; }
  col(p){ return p<0.5?'#2EE86C':(p<0.8?'#FFC93C':'#FF3B3B'); }
  set hass(h){
    const c=this.c, s=h.states[c.entity]; const v=s?parseFloat(s.state):NaN; const val=isNaN(v)?0:v;
    const p=Math.max(0,Math.min(1,(val-c.min)/(c.max-c.min))); const nome=c.name||(s?s.attributes.friendly_name:c.entity);
    const u=c.unit||(s&&s.attributes.unit_of_measurement)||''; const txt=isNaN(v)?'--':Math.round(v);
    const sv=e=>(e&&h.states[e]?h.states[e].state:''); const ex=sv(c.pv)+'|'+sv(c.soc)+'|'+sv(c.phase)+'|'+sv(c.end)+'|'+(c.end?Math.round(Date.now()/60000):''); const k=c.style+txt+nome+ex; if(k===this._k) return; this._k=k;
    const cc=this.col(p); let body='', css='';
    if(c.style==='glass'){
      const a0=-225, ang=a0+270*p; let t='';
      for(let i=0;i<=30;i++){ const a=(a0+270*i/30)*Math.PI/180, r1=i%5?84:78; t+=`<line x1="${100+r1*Math.cos(a)}" y1="${100+r1*Math.sin(a)}" x2="${100+90*Math.cos(a)}" y2="${100+90*Math.sin(a)}" stroke="${i/30<=p?this.col(i/30):'#ffffff55'}" stroke-width="${i%5?1.5:3}"/>`; }
      body=`<svg viewBox="0 0 200 200" width="100%"><defs>
        <radialGradient id="fd" cx="50%" cy="40%" r="65%"><stop offset="0" stop-color="#3a4060"/><stop offset=".7" stop-color="#151829"/><stop offset="1" stop-color="#05060d"/></radialGradient>
        <linearGradient id="ghiera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f4f8"/><stop offset=".45" stop-color="#8a8fa3"/><stop offset=".55" stop-color="#5b6075"/><stop offset="1" stop-color="#d9dbe6"/></linearGradient>
        <linearGradient id="rifl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".45"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs>
        <circle cx="100" cy="100" r="98" fill="url(#ghiera)"/><circle cx="100" cy="100" r="92" fill="url(#fd)"/>${t}
        <g transform="rotate(${ang+90} 100 100)"><polygon points="96,100 104,100 100,22" fill="${cc}" style="filter:drop-shadow(0 0 6px ${cc})"/></g>
        <circle cx="100" cy="100" r="11" fill="url(#ghiera)"/>
        <text x="100" y="148" text-anchor="middle" fill="#fff" font-size="24" font-weight="600">${txt}</text><text x="100" y="164" text-anchor="middle" fill="#ffffffaa" font-size="11">${u}</text>
        <ellipse cx="100" cy="58" rx="70" ry="40" fill="url(#rifl)"/></svg>`;
      css='ha-card{background:transparent;box-shadow:none;border:none}';
    } else if(c.style==='sport'){
      const a0=-210, ang=a0+240*p; let t='', nums='';
      for(let i=0;i<=40;i++){ const a=(a0+240*i/40)*Math.PI/180, big=i%5===0, r1=big?72:80; t+=`<line x1="${100+r1*Math.cos(a)}" y1="${100+r1*Math.sin(a)}" x2="${100+88*Math.cos(a)}" y2="${100+88*Math.sin(a)}" stroke="${i/40>=0.8?'#FF2A2A':'#ffffff'}" stroke-width="${big?3:1.2}"/>`;
        if(big){ const nv=Math.round((c.min+(c.max-c.min)*i/40)/100)/10; nums+=`<text x="${100+60*Math.cos(a)}" y="${104+60*Math.sin(a)}" text-anchor="middle" fill="${i/40>=0.8?'#FF2A2A':'#ddd'}" font-size="10" font-style="italic">${nv}</text>`; } }
      const ar=(a0+240*0.8)*Math.PI/180, ae=(a0+240)*Math.PI/180;
      body=`<svg viewBox="0 0 200 200" width="100%"><defs><radialGradient id="sp" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#1c1c1c"/><stop offset="1" stop-color="#000"/></radialGradient></defs>
        <circle cx="100" cy="100" r="97" fill="#111" stroke="#c8102e" stroke-width="3"/><circle cx="100" cy="100" r="92" fill="url(#sp)"/>
        <path d="M${100+90*Math.cos(ar)} ${100+90*Math.sin(ar)} A90 90 0 0 1 ${100+90*Math.cos(ae)} ${100+90*Math.sin(ae)}" stroke="#FF2A2A55" stroke-width="8" fill="none"/>
        ${t}${nums}<text x="100" y="72" text-anchor="middle" fill="#888" font-size="8">x1000 W</text>
        <g transform="rotate(${ang+90} 100 100)"><polygon points="98,112 102,112 100,18" fill="#FF6A00" style="filter:drop-shadow(0 0 5px #FF6A00)"/></g>
        <circle cx="100" cy="100" r="10" fill="#222" stroke="#555" stroke-width="2"/>
        <rect x="68" y="138" width="64" height="24" rx="4" fill="#0a0a0a" stroke="#333"/><text x="100" y="155" text-anchor="middle" fill="#FF6A00" font-size="15" font-family="Courier New,monospace" font-weight="bold">${txt}</text></svg>`;
      css='ha-card{background:transparent;box-shadow:none;border:none}';
    } else if(c.style==='futuristic'){
      const R=78, L=2*Math.PI*R*0.75, off=L*(1-p); let seg='';
      for(let i=0;i<36;i++){ const a=(-225+270*i/36)*Math.PI/180, a2=(-225+270*(i+0.7)/36)*Math.PI/180, on=i/36<p; seg+=`<path d="M${100+90*Math.cos(a)} ${100+90*Math.sin(a)} A90 90 0 0 1 ${100+90*Math.cos(a2)} ${100+90*Math.sin(a2)}" stroke="${on?'#00F0FF':'#00F0FF22'}" stroke-width="6" fill="none" style="${on?'filter:drop-shadow(0 0 4px #00F0FF)':''}"/>`; }
      body=`<svg viewBox="0 0 200 200" width="100%">
        <circle cx="100" cy="100" r="97" fill="#02060f" stroke="#00F0FF33"/>
        <g class="r1"><circle cx="100" cy="100" r="68" fill="none" stroke="#00F0FF66" stroke-width="1.5" stroke-dasharray="20 8 4 8"/></g>
        <g class="r2"><circle cx="100" cy="100" r="58" fill="none" stroke="#FF00E655" stroke-width="1" stroke-dasharray="2 6"/></g>
        ${seg}
        <circle cx="100" cy="100" r="${R}" fill="none" stroke="${cc}" stroke-width="2" stroke-dasharray="${L} 999" stroke-dashoffset="${off}" transform="rotate(135 100 100)" style="filter:drop-shadow(0 0 6px ${cc})"/>
        <polygon points="100,62 133,81 133,119 100,138 67,119 67,81" fill="#00F0FF0d" stroke="#00F0FF88" stroke-width="1.5"/>
        <text x="100" y="104" text-anchor="middle" fill="#00F0FF" font-size="26" font-family="Orbitron,Courier New,monospace" font-weight="700" style="filter:drop-shadow(0 0 6px #00F0FF)">${txt}</text>
        <text x="100" y="121" text-anchor="middle" fill="#FF00E6" font-size="10" font-family="Courier New,monospace" letter-spacing="2">${u} // ${Math.round(p*100)}%</text>
        <g class="sc"><line x1="100" y1="100" x2="100" y2="12" stroke="#00F0FF" stroke-width="1" opacity=".35"/></g></svg>`;
      css=`@keyframes rot{to{transform:rotate(360deg)}} .r1{transform-origin:100px 100px;animation:rot 12s linear infinite} .r2{transform-origin:100px 100px;animation:rot 8s linear infinite reverse} .sc{transform-origin:100px 100px;animation:rot 3s linear infinite} ha-card{background:transparent;box-shadow:none;border:none}`;
    } else if(c.style==='industrial'){
      const a0=-225, ang=a0+270*p; let t='', nums='', bolts='';
      for(let i=0;i<=50;i++){ const a=(a0+270*i/50)*Math.PI/180, big=i%10===0, mid=i%5===0, r1=big?66:(mid?70:73); t+=`<line x1="${100+r1*Math.cos(a)}" y1="${100+r1*Math.sin(a)}" x2="${100+77*Math.cos(a)}" y2="${100+77*Math.sin(a)}" stroke="#1a1a1a" stroke-width="${big?2.5:1}"/>`;
        if(big){ nums+=`<text x="${100+54*Math.cos(a)}" y="${104+54*Math.sin(a)}" text-anchor="middle" fill="#1a1a1a" font-size="11" font-weight="bold" font-family="Arial Black,Arial">${(c.max>=1000&&u!=='%')?Math.round((c.min+(c.max-c.min)*i/50)/1000*10)/10:Math.round(c.min+(c.max-c.min)*i/50)}</text>`; } }
      for(let i=0;i<6;i++){ const a=i*Math.PI/3+Math.PI/6; bolts+=`<circle cx="${100+90*Math.cos(a)}" cy="${100+90*Math.sin(a)}" r="4" fill="url(#bul)" stroke="#333" stroke-width=".8"/><line x1="${100+90*Math.cos(a)-2.5}" y1="${100+90*Math.sin(a)}" x2="${100+90*Math.cos(a)+2.5}" y2="${100+90*Math.sin(a)}" stroke="#333" stroke-width="1"/>`; }
      const fz=c.invert?[.2,.5,0,.2]:[.5,.8,.8,1], A=f=>(a0+270*f)*Math.PI/180, gy=A(fz[0]), ry=A(fz[1]), rs=A(fz[2]), re=A(fz[3]);
      body=`<svg viewBox="0 0 200 200" width="100%"><defs>
        <linearGradient id="ott" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8c77a"/><stop offset=".5" stop-color="#8a6a2a"/><stop offset="1" stop-color="#d4b060"/></linearGradient>
        <radialGradient id="bul"><stop offset="0" stop-color="#ddd"/><stop offset="1" stop-color="#666"/></radialGradient>
        <radialGradient id="cr" cx="45%" cy="40%"><stop offset="0" stop-color="#f8f1dc"/><stop offset="1" stop-color="#d8cba8"/></radialGradient></defs>
        <circle cx="100" cy="100" r="98" fill="#3a3a3a"/><circle cx="100" cy="100" r="95" fill="url(#ott)"/>${bolts}
        <circle cx="100" cy="100" r="81" fill="#2a2a2a"/><circle cx="100" cy="100" r="79" fill="url(#cr)"/>
        <path d="M${100+74*Math.cos(gy)} ${100+74*Math.sin(gy)} A74 74 0 0 1 ${100+74*Math.cos(ry)} ${100+74*Math.sin(ry)}" stroke="#e0a800" stroke-width="6" fill="none"/>
        <path d="M${100+74*Math.cos(rs)} ${100+74*Math.sin(rs)} A74 74 0 0 1 ${100+74*Math.cos(re)} ${100+74*Math.sin(re)}" stroke="#c0161c" stroke-width="6" fill="none"/>
        ${t}${nums}
        <text x="100" y="78" text-anchor="middle" fill="#1a1a1a" font-size="9" font-family="Arial" letter-spacing="1">${(c.max>=1000&&u!=='%')?'kW':u}</text>
        <rect x="74" y="128" width="52" height="18" fill="#111" stroke="#8a6a2a" stroke-width="1.5"/><text x="100" y="141" text-anchor="middle" fill="#f3e7c4" font-size="12" font-family="Courier New,monospace" font-weight="bold">${txt} ${u}</text>
        <g transform="rotate(${ang+90} 100 100)" style="transition:transform .8s"><polygon points="97.5,114 102.5,114 101,24 99,24" fill="#c0161c" style="filter:drop-shadow(1px 2px 1px #0006)"/></g>
        <circle cx="100" cy="100" r="8" fill="url(#ott)" stroke="#333"/>
        <ellipse cx="85" cy="62" rx="50" ry="22" fill="#ffffff" opacity=".18" transform="rotate(-25 85 62)"/></svg>`;
      css='ha-card{background:transparent;box-shadow:none;border:none}';
    } else if(c.style==='washer'||c.style==='dishwasher'){
      const Lr=2*Math.PI*90*0.75, o=Lr*(1-p), hs=c.heat_threshold||1200, ss=c.spin_threshold||250;
      const PH={none:'OFF',stop:'OFF',weight_sensing:'WEIGH',weightSensing:'WEIGH',pre_wash:'PRE',preWash:'PRE',wash:'WASH',ai_wash:'WASH',air_wash:'AIR',rinse:'RINSE',ai_rinse:'RINSE',spin:'SPIN',ai_spin:'SPIN',drying:'DRY',cooling:'COOL',finish:'END',wrinkle_prevent:'END',wrinklePrevent:'END',delay_wash:'DELAY',delayWash:'DELAY',freeze_protection:'OFF',run:'WASH',pause:'PAUSE'};
      const js=sv(c.phase), jp=js&&js!=='unavailable'&&js!=='unknown'?(PH[js]||js.slice(0,5).toUpperCase()):null;
      let on=val>(c.off_threshold||5), heat=on&&val>hs, spin=c.style==='washer'&&on&&!heat&&val>ss, ph;
      if(jp){ on=!['OFF','END','DELAY','PAUSE'].includes(jp); spin=jp==='SPIN'; heat=on&&val>hs&&!spin; ph=heat&&jp==='WASH'?'HEAT':jp; }
      else ph=!on?'OFF':heat?'HEAT':spin?'SPIN':'WASH';
      const rinse=ph==='RINSE', pc=!on?(ph==='END'?'#2EE86C':'#556'):heat?'#FF5A3C':'#4FD8FF';
      let rem=''; if(c.end&&on){ const m=Math.round((Date.parse(sv(c.end))-Date.now())/60000); if(m>0) rem=m>=60?`${Math.floor(m/60)}h${String(m%60).padStart(2,'0')}`:`${m} min`; }
      const ring=`<circle cx="100" cy="100" r="97" fill="#0c0e22"/><circle cx="100" cy="100" r="90" fill="none" stroke="#ffffff1a" stroke-width="8" stroke-linecap="round" stroke-dasharray="${Lr} 999" transform="rotate(135 100 100)"/><circle cx="100" cy="100" r="90" fill="none" stroke="${cc}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${Lr} 999" stroke-dashoffset="${o}" transform="rotate(135 100 100)" style="filter:drop-shadow(0 0 6px ${cc})"/>`;
      const disp=(x,y)=>`<rect x="${x}" y="${y}" width="30" height="11" rx="2" fill="#0a1424"/><text x="${x+15}" y="${y+8.3}" text-anchor="middle" fill="${pc}" font-size="7" font-weight="700" font-family="Courier New,monospace" class="${heat?'bl':''}">${ph}</text>`;
      const bg=`<rect width="200" height="200" fill="url(#wbg)"/><rect x="0" y="163" width="200" height="40" fill="#2a2f48"/>`;
      let sc='', css='';
      if(c.style==='washer'){
        const rot=spin?0.45:2.8, lvl=spin?136:rinse?110:118;
        let bub=''; if(on&&!spin){ [[90,128,0],[106,132,-.7],[98,124,-1.4],[112,126,-.35],[86,134,-1.8]].forEach(([x,y,d])=>{ bub+=`<circle cx="${x}" cy="${y}" r="2.2" fill="none" stroke="#bfe8ff" stroke-width=".8" class="bu" style="animation-delay:${d}s"/>`; }); }
        sc=`${bg}<g class="${spin?'sh':''}">
          <rect x="62" y="164" width="8" height="4" fill="#555"/><rect x="130" y="164" width="8" height="4" fill="#555"/>
          <rect x="58" y="40" width="84" height="125" rx="8" fill="#eef1f6" stroke="#9aa3b5" stroke-width="1.5"/>
          <line x1="58" y1="64" x2="142" y2="64" stroke="#c3c9d6" stroke-width="1.2"/>
          <circle cx="72" cy="52" r="6" fill="#d7dce6" stroke="#8a93a6"/><line x1="72" y1="52" x2="72" y2="47" stroke="#555" stroke-width="1.5"/>
          <circle cx="86" cy="52" r="1.8" fill="${on?'#2EE86C':'#667'}" class="${on?'bl':''}"/>${disp(104,46)}
          <circle cx="100" cy="114" r="38" fill="#cfd5e0" stroke="#8a93a6" stroke-width="3"/><circle cx="100" cy="114" r="31" fill="#0d2a4a"/>
          <g clip-path="url(#dc)">
            ${on?`<g class="wv"><path d="M50 ${lvl} q5 -3 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 V160 H50 Z" fill="#3fa9f5" opacity=".55"/></g>`:''}
            <g class="${on?'dr':''}"><ellipse cx="100" cy="130" rx="12" ry="7" fill="#e74c3c"/><ellipse cx="86" cy="118" rx="8" ry="10" fill="#f1c40f"/><ellipse cx="114" cy="116" rx="9" ry="11" fill="#3498db"/><ellipse cx="101" cy="100" rx="11" ry="6" fill="#ecf0f1"/><circle cx="100" cy="114" r="29" fill="none" stroke="#8aa4c8" stroke-width="1" stroke-dasharray="2 4"/></g>
            ${bub}
          </g>
          <ellipse cx="90" cy="100" rx="16" ry="9" fill="#fff" opacity=".22" transform="rotate(-30 90 100)"/>
          <rect x="138" y="108" width="5" height="12" rx="2" fill="#9aa3b5"/>
          ${heat?`<rect x="72" y="155" width="56" height="4" rx="2" fill="#FF3B1E" class="hg" style="filter:drop-shadow(0 0 5px #FF3B1E)"/>`:''}</g>`;
        css=`.dr{transform-origin:100px 114px;animation:rt ${rot}s linear infinite} .wv{animation:wv 1.4s linear infinite} .bu{animation:bu 2.2s ease-in infinite;opacity:0} .sh{animation:sh .12s linear infinite}`;
      } else {
        let jets=''; if(on){ [[76,0],[88,-.5],[100,-.25],[112,-.75],[124,-.4],[82,-1],[118,-1.2],[94,-.9],[106,-.15]].forEach(([x,d])=>{ jets+=`<circle cx="${x}" cy="142" r="1.4" fill="#9fdcff" class="jt" style="animation-delay:${d}s"/>`; }); }
        let steam=''; if(heat){ [[80,0],[100,-1],[120,-.5]].forEach(([x,d])=>{ steam+=`<circle cx="${x}" cy="40" r="5" fill="#ffffff" class="st" style="animation-delay:${d}s"/>`; }); }
        let plates=''; [76,86,96,106,116,126].forEach(x=>{ plates+=`<ellipse cx="${x}" cy="117" rx="3.2" ry="14" fill="#f6f6f6" stroke="#b8c0cc" stroke-width=".8"/>`; });
        let cups=''; [[74,'#a8e0ff'],[90,'#ffd27a'],[106,'#a8e0ff'],[122,'#ff9aa8']].forEach(([x,k])=>{ cups+=`<path d="M${x} 72 h10 l-1.5 14 h-7 Z" fill="${k}" opacity=".85" stroke="#fff6" stroke-width=".6"/>`; });
        sc=`${bg}${steam}
          <rect x="56" y="36" width="88" height="128" rx="6" fill="#dfe3ea" stroke="#9aa3b5" stroke-width="1.5"/>
          <rect x="56" y="36" width="88" height="16" rx="6" fill="#c9ced8"/>
          <circle cx="66" cy="44" r="1.8" fill="${on?'#2EE86C':'#667'}" class="${on?'bl':''}"/>${disp(106,39)}
          <rect x="63" y="56" width="74" height="102" rx="4" fill="#10263f" stroke="#7d8799"/>
          <g clip-path="url(#dwc)">
            ${cups}<line x1="66" y1="88" x2="134" y2="88" stroke="#9aa3b5" stroke-width="2"/>
            <g class="${on?'a2':''}" style="transform-origin:100px 93px"><rect x="80" y="92" width="40" height="2.5" rx="1" fill="#b9c2d0"/></g>
            ${plates}<line x1="66" y1="132" x2="134" y2="132" stroke="#9aa3b5" stroke-width="2"/>
            ${jets}
            <g class="${on?'arm':''}" style="transform-origin:100px 143px"><rect x="72" y="141.5" width="56" height="3" rx="1.5" fill="#cfd6e2"/></g><circle cx="100" cy="143" r="3" fill="#8a93a6"/>
            ${heat?`<rect x="68" y="151" width="64" height="3" rx="1.5" fill="#FF3B1E" class="hg" style="filter:drop-shadow(0 0 5px #FF3B1E)"/>`:''}
          </g>
          <rect x="88" y="159" width="24" height="3" rx="1.5" fill="#9aa3b5"/>`;
        css=`.arm{animation:ar .9s linear infinite} .a2{animation:ar 1.3s linear infinite reverse} .jt{animation:jt 1.1s ease-out infinite;opacity:0} .st{animation:st 2.4s ease-out infinite;opacity:0}`;
      }
      body=`<svg viewBox="0 0 200 200" width="100%"><defs><clipPath id="cw"><circle cx="100" cy="100" r="78"/></clipPath><clipPath id="dc"><circle cx="100" cy="114" r="30"/></clipPath><clipPath id="dwc"><rect x="63" y="56" width="74" height="102" rx="4"/></clipPath><linearGradient id="wbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2246"/><stop offset="1" stop-color="#3b4270"/></linearGradient></defs>
        ${ring}<g clip-path="url(#cw)">${sc}</g><text x="100" y="192" text-anchor="middle" fill="#fff" font-size="${rem?14:17}" font-weight="700">${txt} ${u}${rem?` · ⏱ ${rem}`:''}</text></svg>`;
      css+=` @keyframes rt{to{transform:rotate(360deg)}} @keyframes wv{to{transform:translateX(-20px)}} @keyframes bu{0%{transform:translateY(0);opacity:0}20%{opacity:.9}100%{transform:translateY(-30px);opacity:0}} @keyframes sh{0%,100%{transform:translate(0,0)}25%{transform:translate(.9px,-.6px)}75%{transform:translate(-.9px,.6px)}} @keyframes hg{50%{opacity:.35}} @keyframes bl{50%{opacity:.2}} @keyframes ar{0%{transform:scaleX(1)}50%{transform:scaleX(-1)}100%{transform:scaleX(1)}} @keyframes jt{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(-70px);opacity:0}} @keyframes st{0%{transform:translateY(0) scale(.6);opacity:0}20%{opacity:.6}100%{transform:translateY(-26px) scale(1.8);opacity:0}}
        .bl{animation:bl 1s ease-in-out infinite} .hg{animation:hg 1.2s ease-in-out infinite} ha-card{background:transparent;box-shadow:none;border:none}`;
    } else if(c.style==='factory'){
      const mv=p>0.01, Lr=2*Math.PI*90*0.75, o=Lr*(1-p), sp=(1.8-1.4*p).toFixed(2), gl=(0.15+0.85*p).toFixed(2);
      body=`<svg viewBox="0 0 200 200" width="100%"><defs><clipPath id="cf"><circle cx="100" cy="100" r="78"/></clipPath><linearGradient id="cn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1640"/><stop offset="1" stop-color="#3a3f7a"/></linearGradient></defs>
        <circle cx="100" cy="100" r="97" fill="#0c0e22"/><circle cx="100" cy="100" r="90" fill="none" stroke="#ffffff1a" stroke-width="8" stroke-linecap="round" stroke-dasharray="${Lr} 999" transform="rotate(135 100 100)"/><circle cx="100" cy="100" r="90" fill="none" stroke="${cc}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${Lr} 999" stroke-dashoffset="${o}" transform="rotate(135 100 100)" style="filter:drop-shadow(0 0 6px ${cc})"/>
        <g clip-path="url(#cf)"><rect width="200" height="200" fill="url(#cn)"/><circle cx="150" cy="55" r="1.2" fill="#fff"/><circle cx="75" cy="45" r="1" fill="#fff"/><circle cx="118" cy="38" r="1" fill="#fff"/>
        <rect x="0" y="150" width="200" height="60" fill="#1f3a24"/>
        <g class="fu"><circle cx="61" cy="90" r="5" fill="#aab"/></g><g class="fu d2"><circle cx="61" cy="90" r="6" fill="#99a"/></g><g class="fu d3"><circle cx="61" cy="90" r="4" fill="#bbc"/></g>
        <rect x="57" y="92" width="8" height="28" fill="#8a3b2a"/><rect x="57" y="96" width="8" height="3" fill="#ddd"/>
        <polygon points="32,150 32,124 42,116 42,124 52,116 52,124 62,116 62,124 72,116 72,150" fill="#5a6170" stroke="#2a2f3a"/>
        <rect x="37" y="132" width="7" height="6" fill="rgba(255,210,90,${gl})"/><rect x="48" y="132" width="7" height="6" fill="rgba(255,210,90,${gl})"/><rect x="59" y="132" width="7" height="6" fill="rgba(255,210,90,${gl})"/>
        <g class="w" style="transform-origin:52px 144px"><circle cx="52" cy="144" r="4.5" fill="none" stroke="#FFC93C" stroke-width="2.5" stroke-dasharray="2 1.5"/></g>
        <g stroke="#c9ccd6" stroke-width="1.5" fill="none"><polyline points="92,150 100,92 108,150"/><line x1="86" y1="100" x2="114" y2="100"/><line x1="89" y1="108" x2="111" y2="108"/><line x1="95" y1="125" x2="105" y2="135"/><line x1="105" y1="125" x2="95" y2="135"/><line x1="97" y1="110" x2="103" y2="118"/><line x1="103" y1="110" x2="97" y2="118"/></g>
        <path d="M72 118 Q80 116 86 100" stroke="#555" stroke-width="1.2" fill="none"/><path d="M114 100 Q124 110 131 124" stroke="#555" stroke-width="1.2" fill="none"/>
        ${mv?`<path d="M72 118 Q80 116 86 100" stroke="#FFE650" stroke-width="2.5" fill="none" stroke-dasharray="3 7" class="fl" style="filter:drop-shadow(0 0 3px #FFE650)"/><path d="M114 100 Q124 110 131 124" stroke="#FFE650" stroke-width="2.5" fill="none" stroke-dasharray="3 7" class="fl" style="filter:drop-shadow(0 0 3px #FFE650)"/><text x="95" y="90" font-size="10" class="bl">⚡</text>`:''}
        <polygon points="124,130 142,115 160,130" fill="#c0392b"/><rect x="128" y="130" width="28" height="20" fill="#e8dcc0"/><rect x="145" y="138" width="6" height="12" fill="#6b4a2a"/>
        <rect x="132" y="134" width="8" height="7" fill="rgba(255,215,90,${gl})" style="filter:drop-shadow(0 0 ${(2+10*p).toFixed(0)}px #FFD75A)"/>
        <rect x="150" y="119" width="4" height="7" fill="#8a3b2a"/></g>
        <text x="100" y="192" text-anchor="middle" fill="#fff" font-size="17" font-weight="700">${txt} ${u}</text></svg>`;
      css=`@keyframes rt{to{transform:rotate(360deg)}} @keyframes fl{to{stroke-dashoffset:-20}} @keyframes fu{0%{transform:translate(0,0) scale(.6);opacity:.9}100%{transform:translate(8px,-34px) scale(1.8);opacity:0}} @keyframes bl{50%{opacity:.2}}
        .fu{animation:fu ${(3.2-2*p).toFixed(2)}s linear infinite;transform-box:fill-box;transform-origin:center} .d2{animation-delay:-1s} .d3{animation-delay:-2s}
        ${mv?`.w{animation:rt ${sp}s linear infinite} .fl{animation:fl ${sp}s linear infinite} .bl{animation:bl ${sp}s ease-in-out infinite}`:''} ha-card{background:transparent;box-shadow:none;border:none}`;
    } else if(c.style==='solar'||c.style==='inverter'){
      const Lr=2*Math.PI*90*0.75, o=Lr*(1-p), mv=p>0.01, sp=(1.8-1.4*p).toFixed(2), gl=(0.15+0.85*p).toFixed(2);
      const zz=c.style==='solar'?[[0,.2,'#FF3B3B'],[.2,.5,'#FFC93C'],[.5,1,'#2EE86C']]:[[0,1,cc]]; let arc=''; zz.forEach(([a,b,k])=>{ arc+=`<circle cx="100" cy="100" r="90" fill="none" stroke="${k}33" stroke-width="8" stroke-dasharray="${Lr*(b-a)} 999" stroke-dashoffset="${-Lr*a}" transform="rotate(135 100 100)"/>`; if(p>a){ arc+=`<circle cx="100" cy="100" r="90" fill="none" stroke="${k}" stroke-width="8" stroke-dasharray="${Lr*(Math.min(b,p)-a)} 999" stroke-dashoffset="${-Lr*a}" transform="rotate(135 100 100)" style="filter:drop-shadow(0 0 6px ${k})"/>`; } });
      const pan=(x,y)=>`<g transform="translate(${x} ${y})"><line x1="9" y1="9" x2="9" y2="17" stroke="#888" stroke-width="1.5"/><polygon points="0,11 16,5 19,11 3,17" fill="#123a7a" stroke="#9cd" stroke-width="1" class="pv"/><line x1="8" y1="8" x2="11" y2="14" stroke="#9cd8" stroke-width=".6"/></g>`;
      const filo=(d,on)=>`<path d="${d}" stroke="#555" stroke-width="1.2" fill="none"/>${on?`<path d="${d}" stroke="#FFE650" stroke-width="2.5" fill="none" stroke-dasharray="3 7" class="fl" style="filter:drop-shadow(0 0 3px #FFE650)"/>`:''}`;
      const casa=`<polygon points="138,128 154,114 170,128" fill="#c0392b"/><rect x="141" y="128" width="26" height="21" fill="#e8dcc0"/><rect x="145" y="132" width="8" height="7" fill="rgba(255,215,90,${gl})" style="filter:drop-shadow(0 0 ${(2+10*p).toFixed(0)}px #FFD75A)"/><rect x="157" y="137" width="6" height="12" fill="#6b4a2a"/>`;
      let sc='';
      if(c.style==='solar'){
        let rays=''; for(let i=0;i<12;i++){ const a=i*Math.PI/6; rays+=`<line x1="${100+(14+10*p)*Math.cos(a)}" y1="${52+(14+10*p)*Math.sin(a)}" x2="${100+(22+12*p)*Math.cos(a)}" y2="${52+(22+12*p)*Math.sin(a)}" stroke="#FFC93C" stroke-width="2.5" stroke-linecap="round"/>`; }
        sc=`<rect width="200" height="200" fill="#5d6673"/><rect width="200" height="200" fill="url(#cb)" opacity="${p.toFixed(2)}"/>
          <g class="ry" style="transform-origin:100px 52px;opacity:${p.toFixed(2)}">${rays}</g>
          <circle cx="100" cy="52" r="${(6+12*p).toFixed(1)}" fill="#FFD84A" style="opacity:${(0.4+0.6*p).toFixed(2)};filter:drop-shadow(0 0 ${(4+16*p).toFixed(0)}px #FFC93C)"/>
          <g class="nu" style="opacity:${((1-p)*0.95).toFixed(2)}"><ellipse cx="78" cy="58" rx="20" ry="8" fill="#dfe6ee"/><ellipse cx="90" cy="51" rx="13" ry="9" fill="#dfe6ee"/><ellipse cx="125" cy="64" rx="17" ry="7" fill="#cfd8e2"/></g>
          <rect x="0" y="146" width="200" height="60" fill="#3d7a35"/>
          ${pan(28,112)}${pan(50,112)}${pan(72,112)}${pan(94,112)}${pan(36,128)}${pan(58,128)}${pan(80,128)}${pan(102,128)}
          ${filo('M121 140 Q130 134 141 138',mv)}${casa}`;
      } else {
        const pv=parseFloat(h.states[c.pv]?.state)||0, soc=Math.max(0,Math.min(100,parseFloat(h.states[c.soc]?.state)||0)), bh=20*soc/100, bc=soc<20?'#FF3B3B':(soc<50?'#FFC93C':'#2EE86C');
        sc=`<rect width="200" height="200" fill="url(#cn2)"/><rect x="0" y="150" width="200" height="60" fill="#1f3a24"/>
          <circle cx="52" cy="58" r="7" fill="#FFD84A" style="opacity:${pv>10?1:0.25};filter:drop-shadow(0 0 8px #FFC93C)"/>
          ${pan(30,76)}${pan(50,76)}
          <rect x="32" y="125" width="24" height="24" rx="3" fill="#222" stroke="#aaa" stroke-width="1.5"/><rect x="40" y="121" width="8" height="4" fill="#aaa"/>
          <rect x="34" y="${(147-bh).toFixed(1)}" width="20" height="${bh.toFixed(1)}" fill="${bc}" style="filter:drop-shadow(0 0 4px ${bc})"/>
          <text x="44" y="141" text-anchor="middle" fill="#fff" font-size="8" font-weight="700">${Math.round(soc)}%</text>
          <rect x="86" y="108" width="28" height="34" rx="3" fill="#d9dde6" stroke="#555"/><rect x="90" y="112" width="20" height="10" fill="#0b2a3a"/>
          <text x="100" y="120" text-anchor="middle" fill="#4FD8FF" font-size="6" font-family="Courier New,monospace">INV</text><circle cx="100" cy="132" r="2.5" fill="${mv?'#2EE86C':'#555'}" class="${mv?'bl':''}"/>
          ${filo('M66 95 Q80 98 90 108',pv>10)}${filo('M56 137 L86 132',mv)}${filo('M114 125 Q128 124 141 136',mv)}${casa}`;
      }
      body=`<svg viewBox="0 0 200 200" width="100%"><defs><clipPath id="cp2"><circle cx="100" cy="100" r="78"/></clipPath><linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b6fd0"/><stop offset="1" stop-color="#9fd6ff"/></linearGradient><linearGradient id="cn2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16244f"/><stop offset="1" stop-color="#4a5590"/></linearGradient></defs>
        <circle cx="100" cy="100" r="97" fill="#0c0e22"/><circle cx="100" cy="100" r="90" fill="none" stroke="#ffffff1a" stroke-width="8" stroke-linecap="round" stroke-dasharray="${Lr} 999" transform="rotate(135 100 100)"/>${arc}
        <g clip-path="url(#cp2)">${sc}</g><text x="100" y="192" text-anchor="middle" fill="#fff" font-size="17" font-weight="700">${txt} ${u}</text></svg>`;
      css=`@keyframes rt{to{transform:rotate(360deg)}} @keyframes fl{to{stroke-dashoffset:-20}} @keyframes bl{50%{opacity:.2}} @keyframes nu{50%{transform:translateX(14px)}} @keyframes pv{50%{filter:brightness(1.7)}}
        .ry{animation:rt 14s linear infinite} .nu{animation:nu 6s ease-in-out infinite} ${mv?`.fl{animation:fl ${sp}s linear infinite} .bl{animation:bl ${sp}s ease-in-out infinite} .pv{animation:pv ${(3-2*p).toFixed(2)}s ease-in-out infinite}`:''} ha-card{background:transparent;box-shadow:none;border:none}`;
    } else {
      const lvl=180-160*p;
      body=`<svg viewBox="0 0 200 200" width="100%"><defs><clipPath id="cp"><circle cx="100" cy="100" r="80"/></clipPath>
        <linearGradient id="acq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cc}"/><stop offset="1" stop-color="${cc}55"/></linearGradient></defs>
        <circle cx="100" cy="100" r="92" fill="none" stroke="${cc}" stroke-width="4" style="filter:drop-shadow(0 0 8px ${cc})"/>
        <circle cx="100" cy="100" r="80" fill="#0c0e22"/>
        <g clip-path="url(#cp)"><g class="o1"><path d="M-200 ${lvl} q25 -12 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V220 H-200 Z" fill="url(#acq)" opacity=".55"/></g>
        <g class="o2"><path d="M-200 ${lvl+6} q25 10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V220 H-200 Z" fill="url(#acq)"/></g></g>
        <text x="100" y="100" text-anchor="middle" fill="#fff" font-size="30" font-weight="700" style="filter:drop-shadow(0 2px 4px #000)">${txt}</text>
        <text x="100" y="120" text-anchor="middle" fill="#ffffffcc" font-size="12">${u} · ${Math.round(p*100)}%</text></svg>`;
      css=`@keyframes mv{from{transform:translateX(0)}to{transform:translateX(100px)}} .o1{animation:mv 4s linear infinite} .o2{animation:mv 2.6s linear infinite reverse} ha-card{background:transparent;box-shadow:none;border:none}`;
    }
    this.shadowRoot.innerHTML=`<style>ha-card{padding:8px;text-align:center;color:#fff;cursor:pointer} svg{display:block;margin:0 auto;height:${c.height||130}px;width:auto;max-width:100%} .s{display:${c.show_style?'block':'none'}}.n{font-size:15px;font-weight:600;margin-top:2px;text-shadow:0 1px 4px #000}.s{font-size:10px;opacity:.6;text-transform:uppercase;letter-spacing:1px}${css}</style>
    <ha-card>${body}<div class="n">${nome}</div><div class="s">${c.style}</div></ha-card>`;
    this.shadowRoot.querySelector('ha-card').onclick=()=>{ const e=new Event('hass-more-info',{bubbles:true,composed:true}); e.detail={entityId:c.entity}; this.dispatchEvent(e); };
  }
}
// Dedicated cards: one per energy gauge, style fixed
const EGC_PRESETS = {
  'grid-gauge-card':     {style:'factory',  max:6000, name:'Grid',             label:'Grid Gauge Card',     desc:'Grid consumption gauge: factory, power pylon and house with animated power flow'},
  'solar-gauge-card':    {style:'solar',    max:5000, name:'Solar production', label:'Solar Gauge Card',    desc:'Solar production gauge: sun and clouds react to production, red/yellow/green ring'},
  'washer-gauge-card':     {style:'washer',     max:2500, name:'Washing machine', label:'Washer Gauge Card',     desc:'Washing machine: drum spins faster in the spin cycle, water and bubbles while washing, heater glows when heating'},
  'dishwasher-gauge-card': {style:'dishwasher', max:2500, name:'Dishwasher',      label:'Dishwasher Gauge Card', desc:'Dishwasher: spray arms and water jets while washing, heater and steam when heating'},
  'inverter-gauge-card': {style:'inverter', max:6000, name:'Inverter load',    label:'Inverter Gauge Card', desc:'Inverter load gauge: panels, battery state of charge, inverter and house'},
};
const egcPreset = (tag, pr) => class extends EnergyGaugeCard {
  setConfig(c){ if(!c||!c.entity) throw new Error('entity is required'); super.setConfig(Object.assign({max:pr.max}, c, {style:pr.style})); }
  static getStubConfig(h){ const e=Object.keys(h.states).find(k=>k.startsWith('sensor.')&&h.states[k].attributes.unit_of_measurement==='W')||'sensor.power'; return {entity:e, max:pr.max}; }
};
window.customCards=window.customCards||[];
if(!customElements.get('energy-gauge-card')) customElements.define('energy-gauge-card',EnergyGaugeCard);
window.customCards.push({type:'energy-gauge-card',name:'Energy Gauge Card',description:'Animated energy gauges in many styles: factory, solar, inverter, industrial, sport, glass and more',preview:true});
for(const [tag,pr] of Object.entries(EGC_PRESETS)){
  if(!customElements.get(tag)) customElements.define(tag, egcPreset(tag,pr));
  window.customCards.push({type:tag,name:pr.label,description:pr.desc,preview:true});
}
console.info(`%c ENERGY-GAUGE-CARD %c v${EGC_VERSION} `,'color:#fff;background:#c0161c;font-weight:700','color:#c0161c;background:#fff');
