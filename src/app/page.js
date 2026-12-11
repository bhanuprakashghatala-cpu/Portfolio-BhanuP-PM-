'use client';
import {useEffect,useState} from 'react';

const email='bhanuprakashghatala@gmail.com';
const linkedin='https://www.linkedin.com/in/bhanu-prakash-6ab444213/';
const resume='/BhanuPrakash-Ghatala-Resume.pdf';
const nav=[['work','Work'],['about','About'],['skills','Skills'],['record','Experience'],['contact','Contact']];
const stats=[['50+','sponsor and vendor partnerships closed'],['₹20L+','sponsorship secured by the corporate team'],['15+','emerging AI products evaluated'],['300+','DSA problems solved']];
const thinking={discover:'Sit with the mess. I use research, interviews and competitive context to understand the real job-to-be-done.',decide:'Make the trade-off visible. I weigh user value, business impact, effort and risk before choosing what matters now.',ship:'Bring people with you. I turn decisions into clear requirements, align stakeholders and keep execution moving.'};
const projects=[
 {id:'01',name:'WhatsApp Pay',type:'FINTECH · PRODUCT CASE STUDY',desc:'Making payments feel native to conversations — exploring how discovery, trust and repeat usage can improve a chat-led payment experience.',tags:['Product discovery','User journey','PRD','Activation','Trust'],href:'https://whatsapp-pay-case-study-oerv.vercel.app/',mark:'₹'},
 {id:'02',name:'Zomato Group Ordering',type:'FOOD TECH · PRODUCT STRATEGY',desc:'Reframing group ordering from a checkout problem into a coordination-cost problem, then designing a collaborative shared-cart experience.',tags:['Competitive teardown','Funnel diagnosis','RICE','Business case','Roadmap'],href:'https://zomato-group-ordering-case-studybhanup.vercel.app/',mark:'◎'},
 {id:'03',name:'TerraVision',type:'AI · REAL ESTATE INTELLIGENCE',desc:'A real-estate intelligence platform concept shaped through market research, competitive analysis and strategic feature prioritisation.',tags:['Market research','AI product strategy','Prioritisation','Product vision'],href:'',mark:'⌂'}
];
const skillGroups=[
 {name:'Product Management',n:'10',color:'blue',items:['Product Strategy','Discovery','User Research','Roadmapping','Prioritisation (RICE)','GTM Strategy','KPIs & North Star','PRD Writing','A/B Testing','Stakeholder Management']},
 {name:'Analytics',n:'06',color:'teal',items:['SQL / DBMS','Power BI','Funnel Analysis','Retention Analysis','User Segmentation','Data Analysis']},
 {name:'Design & Prototyping',n:'06',color:'violet',items:['Figma','Miro','Canva','Napkin AI','Wireframing','Prototyping']},
 {name:'AI & Automation',n:'06',color:'orange',items:['LLMs','Prompt Engineering','ChatGPT','Claude','AI Workflows','AI Product Development']},
 {name:'Technical',n:'06',color:'rose',items:['React.js','Python','REST APIs','HTML / CSS','JavaScript','Git']},
 {name:'Collaboration',n:'06',color:'pink',items:['Jira','Trello','Notion','Agile','Scrum','Stakeholder Communications']}
];
const roles=[
 {date:'NOV 2025 — JAN 2026',title:'Product Analysis & Comparison Intern',org:'CoinCodeCap · Remote',color:'blue',items:['Evaluated 15+ emerging AI products across UX, pricing and target audiences to surface strengths, gaps and improvement opportunities.','Ran feature-by-feature competitive benchmarks to map market positioning, differentiation and customer value propositions.']},
 {date:'AUG 2024 — MAY 2025',title:'Corporate Lead',org:'TantraFiesta 2025 · IIIT Nagpur',color:'violet',items:['Drove sponsorship outreach and partner acquisition as part of the corporate team that secured ₹20L+ in overall sponsorship revenue from 40+ brands.','Sourced, pitched, negotiated and closed 50+ sponsor and vendor partnerships; managed outreach, follow-ups and partner relationships.','Coordinated corporate sponsors and partnership execution for a festival attended by 2,000+ people.']},
 {date:'AUG 2024 — MAY 2025',title:'Club Head — Estoria',org:'Drama & Poetry Club · IIIT Nagpur',color:'teal',items:['Managed 100+ members, led recruitment and event planning, and achieved 5+ awards across stage and street-play categories.','Scripted and directed original stage plays and a short film, taking creative work from concept to public-facing output.']},
 {date:'AUG 2023 — PRESENT',title:'Student Coordinator',org:'Pahal Initiative · NGO',color:'orange',items:['Contributed to structured academic programmes reaching 250+ children.','Conducted field research to identify learning gaps and shape targeted interventions.']},
 {date:'2024 — 2026',title:'Volleyball Captain & Athlete',org:'IIIT Nagpur · Inter-IIIT / Kshitij / Sarambh',color:'rose',items:['Captained IIIT Nagpur at Inter-IIIT 2024, securing 2nd place.','Led the ECE volleyball team to 1st place at Kshitij in 2024, 2025 and 2026.','Secured 1st place at Sarambh 2026, the annual inter-college sports event at MNLU Nagpur.']}
];
export default function Home(){
 const [mode,setMode]=useState('discover'); const [current,setCurrent]=useState(''); const [open,setOpen]=useState(false); const [progress,setProgress]=useState(0); const [copied,setCopied]=useState(false);
 useEffect(()=>{
  const onScroll=()=>{
   const max=document.documentElement.scrollHeight-innerHeight; setProgress(max?scrollY/max*100:0);
   let id=''; for(const [k] of nav){const el=document.getElementById(k); if(el&&el.getBoundingClientRect().top<innerHeight*.4) id=k;}
   if(max-scrollY<4) id='contact'; setCurrent(id);
  };
  onScroll(); addEventListener('scroll',onScroll,{passive:true});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.08});
  document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('wait');io.observe(el);});
  return ()=>{removeEventListener('scroll',onScroll);io.disconnect();};
 },[]);
 const copy=async()=>{try{await navigator.clipboard.writeText(email);setCopied(true);setTimeout(()=>setCopied(false),2000);}catch{location.href='mailto:'+email;}};
 return <main>
  <header className="topbar"><i className="progress" style={{width:progress+'%'}}/><div className="wrap"><a className="brand" href="#home"><span>BG</span>BhanuPrakash Ghatala</a><nav className={open?'open':''}>{nav.map(([id,t])=><a key={id} href={'#'+id} className={current===id?'on':''} onClick={()=>setOpen(false)}>{t}</a>)}</nav><a className="btn primary small" href={resume} target="_blank" rel="noreferrer">Résumé</a><button className="menu" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'✕':'☰'}</button></div></header>

  <section className="hero" id="home"><div className="wrap">
   <div><p className="status"><i/>Open to APM and product roles · 2027</p><h1>Turning ambiguous problems into <em>clear product decisions.</em></h1><p className="lead">I’m BhanuPrakash Ghatala, an aspiring product manager and final-year ECE student at IIIT Nagpur, working across product strategy, growth and partnerships.</p><div className="actions"><a className="btn primary" href="#work">View case studies →</a><a className="btn ghost" href={resume} target="_blank" rel="noreferrer">Download résumé</a><a className="btn ghost" href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div>
   <figure className="portrait"><img src="/bhanuprakash-portrait.jpg" alt="BhanuPrakash Ghatala"/><figcaption><b>BhanuPrakash Ghatala</b><span>Product · Strategy · GTM</span></figcaption></figure>
  </div><div className="wrap stats">{stats.map(([v,l])=><div key={l}><b>{v}</b><span>{l}</span></div>)}</div></section>

  <section className="section" id="work"><div className="wrap reveal"><Head kicker="Selected work" title="Problems I’ve reframed into decisions." text="Independent product case studies built around user friction, the right problem and clear product choices."/>
   <div className="projects">{projects.map(p=>{const inner=<><div className={'cover c'+p.id}><span>{p.mark}</span><small>{p.id}</small></div><div className="project-body"><span className="type">{p.type}</span><h3>{p.name}</h3><p>{p.desc}</p><div className="chips">{p.tags.map(t=><span key={t}>{t}</span>)}</div><span className="more">{p.href?'Read case study ↗':'Concept study'}</span></div></>;return p.href?<a className="project link" key={p.id} href={p.href} target="_blank" rel="noreferrer">{inner}</a>:<article className="project" key={p.id}>{inner}</article>;})}</div>
  </div></section>

  <section className="section tint" id="about"><div className="wrap reveal"><Head kicker="About" title="More than a résumé." text="How I approach messy problems and turn curiosity into action."/>
   <div className="about"><div><h3>Final-year ECE student at IIIT Nagpur, drawn to the intersection of people, business and technology.</h3><p>I enjoy sitting with ambiguous problems, understanding what users actually need, and translating those insights into practical product decisions. My experience spans product evaluation, competitive benchmarking, partnership development and large-scale event execution.</p><dl><div><dt>Education</dt><dd>IIIT Nagpur · B.Tech ECE</dd></div><div><dt>Class XII</dt><dd>92% · Matrix High School</dd></div><div><dt>Focus</dt><dd>Product · AI · Growth</dd></div></dl></div>
   <div className="thinking"><span>How I work</span><div className="tabs" role="tablist">{Object.keys(thinking).map((m,i)=><button role="tab" aria-selected={mode===m} className={mode===m?'on':''} onClick={()=>setMode(m)} key={m}><small>0{i+1}</small>{m}</button>)}</div><p>{thinking[mode]}</p></div></div>
  </div></section>

  <section className="section" id="skills"><div className="wrap reveal"><Head kicker="Toolkit" title="What I work with."/>
   <div className="skills">{skillGroups.map(s=><article key={s.name}><h3>{s.name}</h3><div className="chips">{s.items.map(x=><span key={x}>{x}</span>)}</div></article>)}</div>
  </div></section>

  <section className="section tint" id="record"><div className="wrap"><Head kicker="Experience & leadership" title="The record." text="Roles that shaped how I work with teams, partners and problems."/>
   <div className="timeline">{roles.map(r=><article className="reveal" key={r.title}><div className="date">{r.date}</div><div className="role"><h3>{r.title}</h3><p>{r.org}</p><ul>{r.items.map(t=><li key={t}>{t}</li>)}</ul></div></article>)}</div>
  </div></section>

  <section className="contact" id="contact"><div className="wrap"><div className="contact-grid reveal"><img src="/bhanuprakash-portrait.jpg" alt="" /><div><span className="kicker">Contact</span><h2>Let’s build something meaningful.</h2><p>Recruiters, founders and fellow builders: I’m open to conversations about APM, product, growth and early-stage opportunities.</p><div className="actions"><a className="btn light" href={'mailto:'+email}>Send an email →</a><button className="btn ghost" onClick={copy}>{copied?'Email copied ✓':'Copy email'}</button><a className="btn ghost" href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div></div>
  <footer><span>© 2026 BhanuPrakash Ghatala</span><span>IIIT Nagpur · India</span><a href="#home">Back to top ↑</a></footer></div></section>
 </main>;
}
function Head({kicker,title,text}){return <div className="head"><div><span className="kicker">{kicker}</span><h2>{title}</h2></div>{text&&<p>{text}</p>}</div>;}
