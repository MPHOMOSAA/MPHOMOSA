/* MAPHAKE AUTOMATION — script.js (clean rebuild) */

/* NAV SCROLL */
const nav = document.getElementById('main-nav');
function updateNav() { if(nav) nav.classList.toggle('scrolled', window.scrollY > 10); }
window.addEventListener('scroll', updateNav, {passive:true});
updateNav();

/* PROGRESS BAR */
const pbar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  if(!pbar) return;
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  pbar.style.width = Math.min(pct,100) + '%';
}, {passive:true});

/* LOADER */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if(loader) setTimeout(() => loader.classList.add('hidden'), 900);
});

/* MOBILE MENU */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
if(hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }));
}

/* ACTIVE NAV LINK */
const page = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
  a.classList.toggle('active', a.dataset.page === page);
});

/* TYPEWRITER */
const twEl = document.getElementById('typewriter');
if(twEl) {
  const phrases = ['Websites That Convert.','SEO That Ranks.','Domains Registered.','AI That Never Sleeps.','Growth. Automated.'];
  let pi=0, ci=0, del=false;
  function tick() {
    const p = phrases[pi];
    if(!del) { twEl.textContent = p.slice(0,++ci); if(ci===p.length){del=true;setTimeout(tick,2200);return;} }
    else { twEl.textContent = p.slice(0,--ci); if(ci===0){del=false;pi=(pi+1)%phrases.length;} }
    setTimeout(tick, del ? 30 : 62);
  }
  tick();
}

/* CIRCUIT CANVAS */
(function() {
  const canvas = document.getElementById('circuit-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, nodes=[], pulses=[];
  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    nodes = [];
    const count = Math.floor(W*H/22000);
    for(let i=0;i<count;i++) nodes.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+0.5,vx:(Math.random()-.5)*.16,vy:(Math.random()-.5)*.16,a:Math.random()*.5+.25});
  }
  function draw() {
    ctx.clearRect(0,0,W,H);
    nodes.forEach(n => { n.x+=n.vx; n.y+=n.vy; if(n.x<0||n.x>W)n.vx*=-1; if(n.y<0||n.y>H)n.vy*=-1; });
    for(let i=0;i<nodes.length;i++) {
      for(let j=i+1;j<nodes.length;j++) {
        const a=nodes[i],b=nodes[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.sqrt(dx*dx+dy*dy);
        if(d>170) continue;
        ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
        ctx.strokeStyle=`rgba(201,149,26,${(1-d/170)*.16})`; ctx.lineWidth=.55; ctx.stroke();
        if(pulses.length<35&&Math.random()<.003) pulses.push({ax:a.x,ay:a.y,bx:b.x,by:b.y,t:0,s:Math.random()*.013+.007});
      }
    }
    nodes.forEach(n => { ctx.beginPath(); ctx.arc(n.x,n.y,n.r,0,Math.PI*2); ctx.fillStyle=`rgba(201,149,26,${n.a})`; ctx.fill(); });
    pulses = pulses.filter(p=>p.t<=1);
    pulses.forEach(p => {
      p.t+=p.s;
      const x=p.ax+(p.bx-p.ax)*p.t, y=p.ay+(p.by-p.ay)*p.t, f=p.t<.5?p.t*2:(1-p.t)*2;
      ctx.beginPath(); ctx.arc(x,y,2.2,0,Math.PI*2); ctx.fillStyle=`rgba(245,200,66,${f*.88})`; ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  window.addEventListener('resize', resize);
  resize(); draw();
})();

/* SCROLL REVEAL */
(function() {
  const io = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('in'); }), {threshold:.07});
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
})();

/* COUNTER ANIMATION */
(function() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(!e.isIntersecting) return;
      const el=e.target, target=parseFloat(el.dataset.n), suffix=el.dataset.suffix||'', dur=1800, start=performance.now();
      function step(now) { const pct=Math.min((now-start)/dur,1), ease=1-Math.pow(1-pct,3); el.textContent=Math.round(ease*target)+suffix; if(pct<1)requestAnimationFrame(step); }
      requestAnimationFrame(step); io.unobserve(el);
    });
  }, {threshold:.4});
  document.querySelectorAll('[data-n]').forEach(el => io.observe(el));
})();

/* SEO BARS */
(function() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if(!e.isIntersecting) return; const f=e.target, w=f.dataset.w; if(w) setTimeout(()=>f.style.width=w,250); io.unobserve(f); });
  }, {threshold:.3});
  document.querySelectorAll('.seo-fill').forEach(el => io.observe(el));
})();

/* CARD TILT */
document.querySelectorAll('.card.pkg-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r=card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    card.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform=''; });
});

/* CURSOR TRAIL */
if(!window.matchMedia('(pointer:coarse)').matches) {
  let last=0;
  window.addEventListener('mousemove', e => {
    const now=Date.now(); if(now-last<40) return; last=now;
    const dot=document.createElement('div'); const size=Math.random()*4+2;
    dot.className='cursor-dot'; dot.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;width:${size}px;height:${size}px`;
    document.body.appendChild(dot); setTimeout(()=>dot.remove(),700);
  }, {passive:true});
}

/* HERO MOUSE GLOW */
const hero = document.querySelector('.hero');
if(hero) {
  const glow = document.createElement('div'); glow.className='hero-mouse-glow'; hero.appendChild(glow);
  hero.addEventListener('mousemove', e => { const r=hero.getBoundingClientRect(); glow.style.left=(e.clientX-r.left)+'px'; glow.style.top=(e.clientY-r.top)+'px'; });
}

/* SHIMMER ON CARDS */
document.querySelectorAll('.svc-card,.auto-card,.tld-card').forEach(c => c.classList.add('shimmer-hover'));

/* DOMAIN SEARCH */
function domainSearch() {
  const inp=document.getElementById('domain-input');
  const val=(inp?inp.value.trim():'').replace(/\s+/g,'-').toLowerCase();
  const msg=val?'Hi, I want to check if '+val+' is available as a domain.':'Hi, I want to register a domain.';
  window.open('https://wa.me/27664512823?text='+encodeURIComponent(msg),'_blank');
}
function updateDomainPreview() {
  const inp=document.getElementById('domain-input'), preview=document.getElementById('domain-preview');
  if(!inp||!preview) return;
  const val=inp.value.trim().toLowerCase().replace(/\s+/g,'-');
  preview.textContent=val?`Previewing: ${val}.co.za · ${val}.com · ${val}.store`:'';
}

/* CONTACT FORM */
function handleContact(e) {
  e.preventDefault();
  const name=document.getElementById('cf-name')?.value.trim();
  const service=document.getElementById('cf-service')?.value;
  const msg=document.getElementById('cf-message')?.value.trim();
  const text=`Hi, I'm ${name||'a potential client'} and I'm interested in ${service||'your services'}. ${msg||''}`.trim();
  window.open('https://wa.me/27664512823?text='+encodeURIComponent(text),'_blank');
}

/* AI CHATBOT */
(function() {
  const SYSTEM = `You are the AI assistant for Maphake Automation — a Johannesburg-based digital agency. Help visitors understand services and guide them to book.

WEBSITES (once-off, SEO + WhatsApp included):
- Starter: R4,500 | 1 page | 5 days
- Business: R8,500 | up to 5 pages | 7 days (most popular)
- Premium: R14,500 | up to 8 pages + booking | 10 days

DOMAINS: .co.za R150/yr · .com R200/yr · .store R220/yr · .africa R250/yr. Includes DNS, email, SSL, renewals.

AI AUTOMATION ADD-ONS:
Missed Call Text-Back: R1,200 setup + R600/month
Google Review System: R1,500 setup + R700/month
Appointment Reminders: R1,800 setup + R800/month
AI Chat Assistant: R3,500 setup + R1,200/month
AI Sales Follow-Up: R2,500 setup + R1,000/month
Win-Back Campaign: R2,000 setup + R900/month
CRM Setup: R2,500 setup + R1,000/month
WhatsApp Automation: R2,000 setup + R900/month

PACKAGES: Spark R3,500/month+R3,000 setup · Ignite R6,500/month+R5,500 setup · Blaze R10,500/month+R8,000 setup

CONTACT: WhatsApp 066 451 2823 | info@maphakeautomation.co.za | Johannesburg

RULES:
- Be concise. Max 3 sentences unless listing options.
- Never repeat info already covered in this conversation.
- Only answer questions about Maphake's services.
- When conversation is naturally ending or user is ready to book, give a warm close, share WhatsApp 066 451 2823, then write CONVERSATION_COMPLETE on its own line.
- Write in plain text, no markdown symbols.`;

  let history=[], isTyping=false, isEnded=false;

  const widget=document.createElement('div');
  widget.innerHTML=`
<button class="chat-trigger" id="chat-trigger" aria-label="Chat with our AI">
  <svg viewBox="0 0 24 24"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm0 14H6l-2 2V4h16v12z"/></svg>
</button>
<div class="chat-panel" id="chat-panel">
  <div class="chat-header">
    <img src="logo.png" alt="Maphake" class="chat-avatar">
    <div class="chat-header-info">
      <div class="chat-header-name">Maphake AI</div>
      <div class="chat-header-status"><span class="chat-status-dot"></span>Online · Ask me anything</div>
    </div>
    <button class="chat-close" id="chat-close">✕</button>
  </div>
  <div class="chat-messages" id="chat-messages"></div>
  <div class="chat-quick-replies" id="chat-qr">
    <button class="quick-reply" data-msg="What website packages do you offer?">Website packages</button>
    <button class="quick-reply" data-msg="What does a website cost?">Pricing</button>
    <button class="quick-reply" data-msg="Tell me about AI automation">AI automation</button>
    <button class="quick-reply" data-msg="How do I register a domain?">Domains</button>
  </div>
  <div class="chat-input-row">
    <textarea class="chat-input" id="chat-input" placeholder="Ask about our services..." rows="1" maxlength="400"></textarea>
    <button class="chat-send" id="chat-send"><svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg></button>
  </div>
</div>`;
  document.body.appendChild(widget);

  const trigger=document.getElementById('chat-trigger');
  const panel=document.getElementById('chat-panel');
  const closeBtn=document.getElementById('chat-close');
  const messages=document.getElementById('chat-messages');
  const input=document.getElementById('chat-input');
  const sendBtn=document.getElementById('chat-send');
  const qr=document.getElementById('chat-qr');
  let panelOpen=false;

  function togglePanel() {
    panelOpen=!panelOpen;
    panel.classList.toggle('open',panelOpen);
    trigger.classList.toggle('open',panelOpen);
    if(panelOpen && history.length===0) setTimeout(()=>addBot("Hi! I'm the Maphake AI. I can tell you about our website packages, SEO, domains and AI automation. What would you like to know?"),350);
    if(panelOpen) input.focus();
  }
  trigger.addEventListener('click',togglePanel);
  closeBtn.addEventListener('click',()=>{panelOpen=true;togglePanel();});

  qr.addEventListener('click',e=>{
    const btn=e.target.closest('.quick-reply');
    if(!btn||isEnded) return;
    qr.style.display='none'; send(btn.dataset.msg);
  });

  input.addEventListener('keydown',e=>{ if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send(input.value);} });
  input.addEventListener('input',()=>{ input.style.height='auto'; input.style.height=Math.min(input.scrollHeight,88)+'px'; });
  sendBtn.addEventListener('click',()=>send(input.value));

  function addBot(text) {
    const d=document.createElement('div'); d.className='chat-msg bot';
    d.innerHTML=`<img src="logo.png" class="chat-msg-av"><div class="chat-bubble">${esc(text)}</div>`;
    messages.appendChild(d); messages.scrollTop=messages.scrollHeight;
  }
  function addUser(text) {
    const d=document.createElement('div'); d.className='chat-msg user';
    d.innerHTML=`<div class="chat-bubble">${esc(text)}</div>`;
    messages.appendChild(d); messages.scrollTop=messages.scrollHeight;
  }
  function showTyping() {
    const d=document.createElement('div'); d.className='chat-msg bot'; d.id='typing-indicator';
    d.innerHTML=`<img src="logo.png" class="chat-msg-av"><div class="chat-bubble chat-typing"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>`;
    messages.appendChild(d); messages.scrollTop=messages.scrollHeight;
  }
  function hideTyping() { const t=document.getElementById('typing-indicator'); if(t) t.remove(); }
  function esc(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>'); }

  function endChat() {
    isEnded=true;
    const row=panel.querySelector('.chat-input-row');
    if(row) { const n=document.createElement('div'); n.className='chat-end-notice'; n.textContent='Chat ended — WhatsApp us anytime on 066 451 2823'; row.replaceWith(n); }
  }

  async function send(text) {
    text=(text||'').trim();
    if(!text||isTyping||isEnded) return;
    input.value=''; input.style.height='auto';
    qr.style.display='none';
    isTyping=true; sendBtn.disabled=true;
    addUser(text);
    history.push({role:'user',content:text});
    showTyping();
    try {
      const res=await fetch('https://api.anthropic.com/v1/messages',{
        method:'POST',
        headers:{'Content-Type':'application/json','x-api-key':'YOUR_API_KEY_HERE','anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},
        body:JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:350,system:SYSTEM,messages:history})
      });
      const data=await res.json(); hideTyping();
      let reply=data.content?.[0]?.text||"I'm having trouble connecting. Please WhatsApp us on 066 451 2823.";
      const end=reply.includes('CONVERSATION_COMPLETE');
      reply=reply.replace(/CONVERSATION_COMPLETE/g,'').trim();
      history.push({role:'assistant',content:reply});
      addBot(reply);
      if(end) setTimeout(endChat,1200);
    } catch(err) {
      hideTyping();
      const fb="I'm having a connection issue. Please WhatsApp us directly on 066 451 2823!";
      addBot(fb); history.push({role:'assistant',content:fb});
    }
    isTyping=false; sendBtn.disabled=false; input.focus();
  }
})();
