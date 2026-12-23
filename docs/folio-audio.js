/* Original procedural foley. No media assets, autoplay, fetches, or loops. */
(() => {
  'use strict';
  const pref = 'douluo:folio:sfx:v1', rate = 24000, tau = Math.PI * 2;
  const noPersistence = globalThis.document?.currentScript?.dataset?.soundStorage === 'none';
  const cached = new Map(), playing = new Set();
  let ctx, master, armed = !noPersistence, scratch = 0;
  if (!noPersistence) try { armed = localStorage.getItem(pref) !== '0'; } catch {}

  // An instrument, a second moving layer, a tuning and a cue time per entry.
  // First syllable is the silhouette; the after-sound marks its moving part.
  const scores = {
    'blue-grass':      'leaf dew 587 91',
    'soft-rabbit':     'hop ear 224 68',
    'clear-hammer':    'bronze roll 110 113',
    'white-tiger':     'roar breath 123 66',
    'seven-tower':     'tower ice 440 124',
    'ghost-cat':       'paw veil 208 81',
    'sausage':         'pop wood 330 112',
    'evil-phoenix':    'flame cry 392 134',
    'nine-tower':      'spire halo 494 122',
    'blue-empress':    'leaf halo 494 125',
    'death-spider':    'silk tick 165 154',
    'soul-spider':     'silk veil 208 111',
    'six-angel':       'choir wing 330 46',
    'sea-god':         'surf halo 294 105',
    'seven-sword':     'ring arc 494 61',
    'chrysanthemum':   'bloom dew 659 102',
    'jade-emperor':    'hiss bell 330 190',
    'bone-dragon':     'rattle roll 98 32',
    'ghost':           'shade veil 196 114',
    'fox':             'paw arc 294 92',
    'luo':             'pop breath 165 60',
    'four-eye':        'flight hoot 330 152',
    'bear':            'stomp breath 110 34',
    'fire-dragon':     'roar ember 98 90',
    'swift':           'flight arc 587 109',
    'spear':           'rush ring 440 115',
    'rhino':           'stomp roll 92 43',
    'jade-snake':      'hiss dew 523 122',
    'staff':           'chime halo 392 105',
    'blue-dragon':     'spark roll 147 59',
    'xuanwu':          'shell surf 196 139',
    'windbell':        'flight bell 659 107',
    'leopard':         'paw breath 147 52',
    'begonia':         'bloom halo 440 96',
    'fire-wolf':       'howl ember 185 23',
    'gorilla':         'stomp wood 139 44',
    'lone-wolf':       'howl breath 220 47',
    'skeleton':        'rattle veil 233 163',
    'mammoth':         'stomp hoot 98 147',
    'fire-shadow':     'flame veil 294 106',
    'fire-unicorn':    'flame roll 139 41',
    'ice-phoenix':     'flight ice 740 49',
    'dolphin':         'bubble cry 587 99',
    'double-wolf':     'howl echo 247 93',
    'thunder-spider':  'silk spark 294 118',
    'thunder-eagle':   'flight spark 494 85',
    'sunflower':       'bloom bell 523 54',
    'thorn':           'leaf ember 330 148',
    'moonblade':       'ring veil 370 134',
    'sea-dragon':      'roar surf 130 101',
    'sea-horse':       'bubble surf 330 90',
    'sea-star':        'surf dew 523 96',
    'manta':           'surf wing 196 73',
    'sea-flute':       'flute surf 494 35',
    'sea-spear':       'rush surf 370 57',
    'illusion-serpent':'hiss veil 277 97',
    'fire-lord':       'flame breath 156 83',
    'gold-croc':       'roar tick 87 119',
    'azure-bird':      'flight cry 523 110',
    'flame-lion':      'roar flame 116 125',
    'light-bow':       'string halo 440 161',
    'dragon-staff':    'wood roll 147 105',
    'snake-spear':     'rush hiss 415 42',
    'blood-puffer':    'bubble tick 392 36',
    'blood-bear':      'stomp roar 104 102',
    'black-leopard':   'paw roll 165 79',
    'fire-kite':       'flight ember 415 53',
    'white-drake':     'shell breath 130 64',
    'candy':           'pop bell 554 139',
    'board-game':      'wood tick 370 93',
    'etched-rod':      'wood bell 247 120',
    'black-yao':       'shade roll 131 143',
    'star-furnace':    'bronze ember 147 113',
    'sky-vine':        'leaf arc 440 136',
    'dragon-wand':     'chime breath 247 41',
    'snake-wand':      'chime hiss 370 49',
    'dream':           'shade echo 330 131',
    'dark-turtle':     'shell veil 165 119',
    'gem':             'chime ice 587 103',
    'swan':            'flight surf 294 71'
  };
  const fallback = {plant:'leaf dew 494 98',beast:'paw breath 147 90',tool:'chime ring 330 86',food:'pop wood 392 77',special:'shade halo 330 122'};

  // Render short mono voices at 24 kHz; native resampling on the output bus.
  // xorshift keeps each card's timbre stable across sessions.
  function voice(key, card) {
    const variant = key === 'spirit' ? card.id || card.name || card.type :
      key === 'rare' ? Math.max(0, Math.min(4, card.r|0)) : key === 'scratch' ? scratch++ % 3 : 0;
    const tag = key + ':' + variant;
    if (cached.has(tag)) return cached.get(tag);
    let seed = 5381, end = 0, strength = .26, wet = 0;
    const data = new Float32Array(rate * .94);
    for (let i=0; i<tag.length; i++) seed = Math.imul(seed,33) ^ tag.charCodeAt(i);
    const rand = () => {seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return (seed>>>0)/4294967296;};
    // Resonance with pitch drift / vibrato, or filtered friction via a bandpass.
    // Avoid exponential tails' abrupt cuts, even with tight overlapping grains.
    function layer(t,d,f,to,a,rise=.005,loss=5,flutter=0,q=0) {
      const start = Math.round(t*rate), n = Math.min(Math.round(d*rate),data.length-start);
      if(n<4) return;
      const attack = Math.max(2, Math.min(n*.8,rise*rate)), fade = Math.min(n*.25,rate*.025);
      const g = Math.exp(-loss/(n-attack)), w = tau*Math.min(8200,f)/rate;
      const alpha = q ? Math.sin(w)/(2*q) : 0, b = alpha/(1+alpha), c = 2*Math.cos(w)/(1+alpha), z=(1-alpha)/(1+alpha);
      const inc = (Math.min(8200,to)-f)*tau/(n*rate);
      let x=0,x2=0,y=0,y2=0,p=0,env=1;
      for(let i=0;i<n;i++) {
        if(q) {
          const r=rand()*2-1, v=b*(r-x2)+c*y-z*y2;
          x2=x; x=r; y2=y; y=v;
        } else {
          p+=w+i*inc;
          y=Math.sin(p+flutter*Math.sin(i*.0019));
        }
        let amp = i < attack ? i/attack : (env*=g);
        if(i>n-fade) amp *= (n-i-1)/fade;
        data[start+i] += y*a*amp;
      }
      end=Math.max(end,start+n);
    }
    const sand = (t,d,f,a,q=.7,attack=.003,decay=4)=>layer(t,d,f,f,a,attack,decay,0,q);
    function jewels(t,f,a,d=.42) {
      layer(t,d,f,f*.998,a,.004,4);
      layer(t,d*.61,f*2.016,f*2.013,a*.32,.002,5);
      layer(t,d*.32,f*3.76,f*3.75,a*.16,.001,6);
    }
    function grains(t,d,f,a,n) {
      for(let i=0;i<n;i++) {
        const u=(i+rand()*.7)/n;
        sand(t+u*d,.009+.028*rand(),f*(.63+rand()*.93),a*(.36+.64*rand())*(1-u*.53),.85,.0008,4);
      }
    }
    const bump = (t,f,a,d=.17) => {
      layer(t,d,f*1.56,f*.51,a,.002,7);
      layer(t,d*.58,f*2.12,f*.97,a*.28,.003,6);
      sand(t,d*.62,f*2.9,a,.67,.002,5);
    };
    function motif(instr,t,f,a) {
      const air=(dt,d,h,v,q=.7,k=.01,l=4)=>sand(t+dt,d,h,v*a,q,k,l);
      const sing=(dt,d,h,to,v,k=.01,l=4,m=0)=>layer(t+dt,d,h,to,v*a,k,l,m);
      switch(instr) {
        case 'leaf':
          for(let i=0;i<4;i++) air(i*.064,.22,1130+i*710,.61-.063*i,1.24,.04,3.8);
          grains(t,.27,4400,a*.24,14); break;
        case 'dew':
          sing(0,.34,f*.91,f*1.52,.31,.076,3,.23);
          jewels(t+.12,f*1.5,.2*a,.48); jewels(t+.215,f*2.006,.13*a,.39); break;
        case 'hop':
          bump(t,f,.51*a,.118); bump(t+.176,f*1.16,.72*a,.145);
          air(.025,.117,490,.78,.92,.011); air(.19,.15,690,.89,.92,.012); break;
        case 'ear':
          [0,.046,.21,.259].forEach((u,i)=>air(u,.09,1700+i*350,.67,1.06,.022,4)); break;
        case 'bronze':
          bump(t,f,.68*a,.29); sand(t,.082,930,a*.84,1.08);
          [1,1.51,2.39,3.26,5.46,7.18,10.34].forEach((b,i)=>sing(.008,.88-i*.089,f*b,f*b*.992,.66/(1+i*.47),.003,4.8));
          break;
        case 'roll':
          sing(0,.55,f*.86,f*.53,.47,.033,4,.43); air(.031,.46,215,2.25,.66,.048); sing(.056,.47,f*1.67,f*1.26,.19,.039,4); break;
        case 'tower': case 'spire': {
          const tall=instr==='spire', notes=tall?[1,1.5,2,2.25,3]:[1,1.5,2];
          notes.forEach((h,i)=>jewels(t+i*(tall ? .071:.094),f*h,a*.48/Math.sqrt(h),.59)); break;
        }
        case 'ice':
          [1.5,2.01,3,4.02].forEach((h,i)=>jewels(t+.067*i,f*h,.26*a,.255)); grains(t,.22,4300,a*.2,8); break;
        case 'roar':
          air(0,.47,350,2.52,1,.06,3.7); air(.042,.34,840,1.13,1.5,.038,3.2);
          [1,2.023,3.07].forEach((h,i)=>sing(i*.013,.52,h*f*1.12,h*f*.53,.4/(1+i*.67),.033,3.25,2.37+i));
          break;
        case 'breath':
          air(0,.37,450,2.1,1.1,.061,3.1); air(.083,.39,879,.91,1.7,.036,3.6); air(.16,.28,1820,.29,.8,.04); break;
        case 'paw':
          air(0,.17,1740,.77,1.78,.04); air(.059,.19,540,1.16,.82,.031); bump(t+.134,f,.3*a,.114); break;
        case 'veil':
          sing(0,.52,f*1.52,f*.74,.28,.095,3.8,.68); air(.02,.5,920,1.17,1.2,.13,3.1); break;
        case 'pop':
          sing(0,.091,f*.64,f*1.88,.5,.002,5); sing(.099,.143,f,f*1.7,.41,.003,6); air(.02,.105,726,.77); break;
        case 'wood':
          [0,.076,.184].forEach((u,i)=>{bump(t+u,f*(1.52-i*.21),a*(.49-i*.084),.105); air(u,.048,1065,.6,1.73,.001);}); break;
        case 'flame':
          air(0,.5,270,2.75,.58,.05,3.1); air(.064,.475,660,1.04,.82,.081); air(.116,.35,1930,.44,.8,.052);
          grains(t+.12,.38,2170,a*.59,25); break;
        case 'cry':
          sing(0,.37,f*1.14,f*1.88,.3,.077,2.9,.86); sing(.129,.34,f*1.61,f*1.39,.16,.053,3.9,.7); break;
        case 'halo':
          [1,1.502,2.005,3.02].forEach((h,i)=>sing(i*.036,.61,f*h,f*h*.988,.29/(1+i*.51),.1,3.8,.17)); break;
        case 'silk':
          [0,.032,.101,.18].forEach((u,i)=>{sing(u,.13,f*(i+3),f*(i+1),.17,.001,7);air(u,.047,2020,.5,2,.001);}); break;
        case 'tick':
          grains(t,.28,1980,a*.5,12); [0,.086,.135].forEach(u=>jewels(t+u,1270,.14*a,.059)); break;
        case 'choir':
          [1,1.5,2.003].forEach((h,i)=>sing(i*.041,.78,f*h*.961,f*h,.42/(i+1),.17,3.1,.43)); break;
        case 'wing':
          air(0,.22,620,1.97,.81,.074); air(.16,.26,1190,1.3,.9,.096); air(.025,.17,2500,.45,1,.034); break;
        case 'surf':
          [0,.087,.152].forEach((u,i)=>air(u,.55-i*.052,[360,979,2460][i],[2,.81,.32][i],.55,.1+i*.028,3.1)); break;
        case 'ring':
          jewels(t,f,.37*a,.58); sing(.014,.44,f*2.7,f*2.78,.11,.032,4); air(0,.18,2300,.45,.87,.026); break;
        case 'arc':
          air(0,.26,2490,.47,1.37,.041); sing(.016,.233,f*1.75,f*2.53,.15,.03,5,.21); break;
        case 'bloom':
          [0,.083,.147,.18].forEach((u,i)=>{air(u,.15,1480+i*281,.46,1.72,.04); jewels(t+u,(i%2?1.5:1)*f,a*.115,.287);}); break;
        case 'hiss':
          air(0,.43,3420,.61,1.65,.061,2.9); air(.094,.43,5170,.31,2.7,.135); grains(t+.13,.23,2567,.35*a,10); break;
        case 'rattle':
          [0,.043,.093,.168,.252].forEach((u,i)=>{bump(t+u,f*(3+rand()),a*.34,.054); air(u,.056,1260,.87-i*.11,1.44,.001);}); break;
        case 'shade':
          sing(0,.56,f*.76,f*1.03,.31,.194,3.5,1.13); sing(.029,.48,f*1.47,f*1.51,.24,.156,3.25,.93); air(0,.52,630,1.18,1.8,.11); break;
        case 'flight':
          [0,.134,.293].forEach((u,i)=>{air(u,.165,760+173*i,1.41-i*.31,1,.055);air(u+.02,.089,2380,.46,1.53,.034);}); break;
        case 'hoot':
          sing(0,.33,f*1.21,f*.83,.43,.053,3.7,.43); sing(.23,.27,f*.93,f*.9,.26,.048,4,.22); break;
        case 'stomp':
          bump(t,f,.75*a,.309); air(.002,.191,280,2.7,.78,.003); grains(t+.014,.144,975,a*.57,10); break;
        case 'ember':
          grains(t,.373,2500,a*.64,20); air(.023,.39,677,1.1,.77,.088); break;
        case 'rush':
          air(0,.209,950,1.19,.79,.04); air(.032,.193,2180,.67,1.03,.05); sing(0,.215,f*1.78,f*.95,.22,.018,3.5); break;
        case 'chime':
          jewels(t,f,.4*a,.513); jewels(t+.121,f*1.501,.25*a,.443); break;
        case 'spark':
          [0,.037,.055,.173].forEach((u,i)=>{grains(t+u,.044,2420,a*.68,5);sing(u,.085,1070+i*270,146,.18,.0008,7);}); break;
        case 'shell':
          bump(t,f,.53*a,.15); jewels(t+.006,f*1.52,.38*a,.4); air(0,.082,460,1.95,1.26,.002); break;
        case 'howl':
          sing(0,.612,f,f*1.35,.41,.12,3.1,.6); sing(.031,.598,f*1.92,f*2.76,.18,.147,3.4,.38); air(.01,.42,553,.98,1,.131); break;
        case 'bubble':
          [0,.089,.145,.219].forEach((u,i)=>sing(u,.177,f*(.63+.17*i),f*(1.67+.17*i),.37-.039*i,.003,7)); air(0,.31,1762,.38,.95,.031); break;
        case 'echo':
          sing(0,.51,f*1.5,f*1.91,.27,.129,3.1,.73);sing(.143,.441,f*2,f*2.462,.15,.15,3.7,.88); break;
        case 'flute':
          air(0,.433,1820,.31,1.7,.033);sing(.014,.52,f*.985,f,.44,.039,3.7,.56);sing(.037,.46,f*2,f*2.013,.12,.041,4,.55);break;
        case 'string':
          [1,2,3.05,4.03].forEach((h,i)=>sing(0,.42,f*h*1.016,f*h*.986,.37/(i+1),.002,5,.11));
          air(.003,.116,1910,.37,.78,.003); break;
      }
    }
    switch(key) {
      case 'open': case 'close':
        strength=.14; sand(0,.097,640,.92,.77,.006); grains(.006,.071,2350,.33,6);
        bump(.027,key==='open'?256:189,.23,.083); break;
      case 'scratch':
        strength=.144; sand(0,.088,1610+variant*320,.42,1.47,.008);
        grains(.002,.059,2830,.53,9); break;
      case 'tear':
        strength=.324;
        // A real seam has resistance, two short catches, then a soft release.
        sand(0,.267,1060,.64,1.19,.029,2.4); sand(.089,.228,3220,.26,.83,.062,3.1);
        grains(0,.083,1760,.78,11); grains(.083,.119,2466,.72,17); grains(.204,.078,3530,.78,10);
        bump(.253,197,.32,.148); sand(.251,.164,538,.91,.71,.005); break;
      case 'deal':
        strength=.231;
        [0,.038,.079].forEach((u,i)=>{
          sand(u,.211,938+610*i,.6,.86,.026,3.2);
          bump(u+.086,263-i*23,.246,.113);
          sand(u+.086,.062,2420,.29,.89,.001);
        }); break;
      case 'flip':
        strength=.221;
        sand(0,.098,1670,.92,.82,.019); sand(.016,.121,688,1.18,.93,.012);
        bump(.053,242,.396,.1); sand(.055,.039,3300,.46,1.26,.002); break;
      case 'combat-hit':
        strength=.30;bump(.052,225,.69,.148);sand(0,.132,1880,.91,1.08,.012,4.3);grains(.036,.079,1130,.49,8);break;
      case 'combat-heavy':
        strength=.32;bump(.085,141,.94,.228);sand(.021,.22,901,.9,.69,.05,3.2);layer(.08,.24,103,59,.47,.008,5.2);break;
      case 'combat-ward':
        strength=.259;jewels(.029,474,.83,.293);jewels(.049,706,.51,.234);sand(0,.177,3040,.46,1.33,.024,3);break;
      case 'combat-skill':
        strength=.281;wet=.12;layer(0,.263,412,807,.60,.035,3,.22);
        [1,1.25,1.66].forEach((u,i)=>jewels(.114+i*.038,610*u,.67-i*.11,.278));
        bump(.155,175,.35,.15);break;
      case 'combat-charge':
        strength=.194;layer(0,.33,263,418,.79,.063,2.4,.26);sand(.022,.321,888,.42,1.34,.055,2.8);break;
      case 'combat-win':
        strength=.222;wet=.10;[1,1.26,1.49,2].forEach((u,i)=>jewels(.105*i,390*u,.65,.39));break;
      case 'rare': {
        const r=variant;
        strength = [.103,.118,.135,.158,.173][r];
        wet=.09;
        // N is a single felted pin; higher tiers add harmonic width, not a siren.
        const tones=[[1],[1,1.5],[1,1.5,2],[.5,1,1.5,2],[.5,1,1.5,2,3]][r];
        tones.forEach((v,i)=>jewels(.048*i,587.33*v,.39/(1+i*.27),.21+r*.079));
        if(r>=3) sand(.002,.382,1090,.37,.82,.067,3.2);
        break;
      }
      case 'spirit': {
        const exact = Object.prototype.hasOwnProperty.call(scores,variant) && scores[variant];
        const [first,second,hz,offset]=(exact || (typeof fallback[card.type]==='string' && fallback[card.type]) || fallback.special).split(' ');
        const f=Number(hz)*(exact?1:.92+.16*rand());
        motif(first,0,f,1); motif(second,offset/1000,f,.74);
        wet=.12; strength=.317;
        break;
      }
      default: return;
    }
    // Two short early reflections; no long reverb masking the next draw.
    if(wet) {
      for(let i=end-1;i>=0;i--) {
        if(i+827<data.length) data[i+827]+=wet*data[i];
        if(i+1452<data.length) data[i+1452]-=wet*.56*data[i];
      }
      end=Math.min(data.length,end+1452);
    }
    let peak=0, energy=0;
    for(let i=0;i<end;i++) {
      peak=Math.max(peak,Math.abs(data[i]));
      energy+=data[i]*data[i];
    }
    if(!peak) return;
    // Gentle energy matching, so a sustained crystal note won't bury soft paws.
    if(key==='spirit') {
      const rms=strength*Math.sqrt(energy/end)/peak;
      strength*=Math.max(.75,Math.min(1.25,Math.sqrt(.05/rms)));
    }
    const out=ctx.createBuffer(1,end,rate), dst=out.getChannelData(0), scale=strength/peak;
    for(let i=0;i<end;i++) dst[i]=data[i]*scale;
    if(cached.size>=18) cached.delete(cached.keys().next().value);
    cached.set(tag,out);
    return out;
  }

  // One context for the entire visit. Only unlock() within a gesture may
  // instantiate it; loading a save or re-rendering the UI never does so.
  function unlock() {
    if(!armed || document.hidden) return false;
    try {
      if(!ctx || ctx.state==='closed') {
        const AC=window.AudioContext||window.webkitAudioContext;
        if(!AC) return false;
        ctx=new AC();
        cached.clear();
        master=ctx.createGain(); master.gain.value=.87;
        if(ctx.createWaveShaper) {
          const guard=ctx.createWaveShaper();
          guard.curve=Float32Array.from({length:1025},(_,i)=>.8*Math.tanh((i-512)/400));
          master.connect(guard); guard.connect(ctx.destination);
        } else master.connect(ctx.destination);
      }
      if(ctx.state!=='running') ctx.resume().catch(()=>{});
      return true;
    } catch { return false; }
  }
  function release(v) {
    playing.delete(v);
    const now=ctx.currentTime;
    try {
      if(ctx.state==='running') {
        v.level.gain.setTargetAtTime(0,now,.003);
        v.source.stop(now+.014);
      } else v.source.stop(now);
    } catch {}
  }
  function silence() {
    for(const v of playing) release(v);
  }
  function setEnabled(on) {
    armed=!!on;
    if (!noPersistence) try { localStorage.setItem(pref,armed?'1':'0'); } catch {}
    if(armed) unlock(); else silence();
    return armed;
  }
  function play(kind,card={}) {
    if(!armed || !ctx || document.hidden || ctx.state==='closed') return false;
    try {
      const delay=Math.max(0,Math.min(.9,Number(card.delay)||0));
      const bus=card.quiet ? .53:1, index=Math.min(2,Math.max(0,card.index|0));
      const cues=[];
      function cue(name,gain,wait=0,pitch=1) {
        const buffer=voice(name,card);
        if(buffer) cues.push({buffer,gain,wait,pitch,name});
      }
      if(kind==='reveal') {
        cue('flip',.93,0,.963+.037*index);
        cue('rare',card.suppressSpirit ? .63:.78,.072);
        if(!card.suppressSpirit) cue('spirit',.94,.052);
      } else cue(kind,1);
      if(!cues.length) return false;
      // Under rapid all-flip and repeated detail taps, cap the bus and
      // feather old tails instead of letting them stack indefinitely.
      if(kind==='spirit') for(const v of playing) if(v.name==='spirit') release(v);
      const start=ctx.currentTime+delay+.004;
      for(const {buffer,gain,wait,pitch,name} of cues) {
        while(playing.size>=11) release(playing.values().next().value);
        const source=ctx.createBufferSource(), level=ctx.createGain();
        level.gain.value=gain*bus;
        source.buffer=buffer;
        source.playbackRate.value=pitch;
        source.connect(level); level.connect(master);
        const v={source,level,name};
        source.onended=()=>{
          playing.delete(v); source.disconnect(); level.disconnect();
        };
        source.start(start+wait); playing.add(v);
        // Never save a backlog across a denied gesture or a system interruption.
        if(ctx.state!=='running') setTimeout(()=>{
          if(playing.has(v) && ctx.state!=='running') release(v);
        },320);
      }
      return true;
    } catch { return false; }
  }
  // Some mobile browsers treat touch release, not press, as the first gesture.
  // Only retry if a genuine interaction has already requested a live cue.
  function retry(e) {
    if(e.isTrusted && ctx && playing.size && ctx.state!=='running' && ctx.state!=='closed') unlock();
  }
  document.addEventListener('pointerup',retry,{capture:true,passive:true});
  document.addEventListener('touchend',retry,{capture:true,passive:true});
  document.addEventListener('visibilitychange',()=>{ if(document.hidden) silence(); });
  window.addEventListener('pagehide',silence);
  window.FolioAudio=Object.freeze({unlock,enabled:()=>armed,setEnabled,play,silence});
})();
