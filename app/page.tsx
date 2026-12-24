"use client";
import {useEffect,useState} from "react";
type Lang="bn"|"en";
const img={
 hero:"https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
 code:"https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1000&q=80",
 chip:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
 robot:"https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=80",
 voice:"https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=1000&q=80",
 phone:"https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=80",
 shield:"https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80",
};
const items=[
 {cat:"model",date:"21 Dec 2026",co:"Anthropic",img:img.code,
  bn:{t:"Claude Opus 5.6 ও Sonnet 5.6",d:"কোডিং, বিশ্লেষণ আর ডিজাইনে নতুন প্রজন্মের Claude — আগের প্রজন্মের দামেই, কঠোর নিরাপত্তা সীমাসহ। Sonnet 5.6 এখন ফ্রি প্ল্যানের ডিফল্ট মডেল বলেও জানানো হয়েছে।"},
  en:{t:"Claude Opus 5.6 & Sonnet 5.6",d:"A new Claude generation for coding, analysis and design at predecessor pricing, with strict safeguards. Sonnet 5.6 is reported as the new free-plan default."},
  src:"eYssen AI · 21 Dec 2026",url:"https://www.eyssen.ai/blog/latest-ai-news-35/latest-ai-news-december-21-2026-658"},
 {cat:"model",date:"21 Dec 2026",co:"OpenAI",img:img.chip,
  bn:{t:"Voyager প্রোগ্রাম ও GPT-Ada",d:"সবচেয়ে অগ্রসর, এখনো প্রকাশ না-হওয়া মডেলের জন্য আমন্ত্রণভিত্তিক Voyager প্রোগ্রাম। প্রথম মডেল GPT-Ada বৈজ্ঞানিক আবিষ্কার, চিপ ডিজাইন ও জটিল ইঞ্জিনিয়ারিংয়ের জন্য নির্বাচিত প্রতিষ্ঠানকে দেওয়া হচ্ছে।"},
  en:{t:"Voyager programme & GPT-Ada",d:"An invitation-only programme for OpenAI's most advanced unreleased models. GPT-Ada goes first to selected organisations for science, chip design and complex engineering."},
  src:"AI Release Weekly · 16–21 Dec 2026",url:"https://prds98.com/post/66/"},
 {cat:"security",date:"Dec 2026",co:"OpenAI · Google",img:img.shield,
  bn:{t:"সাইবার নিরাপত্তায় বিশেষ মডেল",d:"একই সপ্তাহে OpenAI-এর GPT-6.2 Cyber (Daybreak প্রোগ্রামে সীমিত) আর Google-এর Gemini Titanium (অনুমোদিত পার্টনারদের জন্য) — দুর্বলতা খোঁজা, প্যাচ লেখা আর নিজের প্যাচ পরীক্ষা করাই এদের কাজ। সাধারণ ব্যবহারকারীর জন্য নয়।"},
  en:{t:"Dedicated cybersecurity models",d:"OpenAI's GPT-6.2 Cyber (limited Daybreak access) and Google's Gemini Titanium (approved partners) arrived the same week — finding flaws, writing patches and testing them. Not for general users."},
  src:"AI Release Weekly · Dec 2026",url:"https://prds98.com/post/66/"},
 {cat:"live",date:"18 Dec 2026",co:"OpenAI · Google",img:img.voice,
  bn:{t:"লাইভ ভয়েস এখন ভিডিওসহ",d:"GPT-Live-1.2 আর Gemini Live Duplex — দুটোই একসঙ্গে শুনতে, দেখতে আর বলতে পারে। ডিভাইস সাহায্য বা সাইনবোর্ড অনুবাদের মতো কাজে ক্যামেরা দেখিয়ে সরাসরি কথা বলা যাবে।"},
  en:{t:"Live voice now sees video",d:"GPT-Live-1.2 and Gemini Live Duplex listen, watch and speak at once — point the camera and talk for device help or translating signs."},
  src:"AI Finder · Dec 2026",url:"https://myehyai.com/ai-news/"},
 {cat:"model",date:"18 Dec 2026",co:"Google",img:img.robot,
  bn:{t:"Gemini Helium — দ্রুত কাজের মডেল",d:"কোডিং আর ওয়ার্কফ্লোর জন্য দ্রুতগতির Gemini Helium এসেছে Gemini অ্যাপ, API আর Antigravity-তে। Google তাদের মডেল পরিবারের নাম দিয়েছে Helium, Neon, Carbon ও Titanium।"},
  en:{t:"Gemini Helium — the fast worker",d:"A faster Gemini for coding and workflows in the Gemini app, API and Antigravity. Google's family is now Helium, Neon, Carbon and Titanium."},
  src:"WildPath AI Weekly · 14–20 Dec 2026",url:"https://wildpath.io/ai-weekly/2026-12-14"},
 {cat:"agent",date:"21 Dec 2026",co:"Google",img:img.phone,
  bn:{t:"Antigravity এখন ফোনেও",d:"Google Antigravity-র Android ও iOS অ্যাপ এসেছে — ল্যাপটপ ছাড়াই রিমোট ক্লাউড এজেন্ট চালু করা আর ডেস্কটপ/CLI-এর কাজ লাইভ দেখা যাবে। ইউরোপে এখনো আসেনি বলে জানানো হয়েছে।"},
  en:{t:"Antigravity on your phone",d:"The Antigravity Android/iOS app starts remote cloud agents without a laptop and follows desktop/CLI work live. Not yet in Europe, per reports."},
  src:"eYssen AI · 21 Dec 2026",url:"https://www.eyssen.ai/blog/latest-ai-news-35/latest-ai-news-december-21-2026-658"},
 {cat:"agent",date:"14 Dec 2026",co:"OpenAI · Anthropic",img:img.robot,
  bn:{t:"AI এখন কম্পিউটার চালায়",d:"OpenAI Skydive স্ক্রিন দেখে মাউস-কিবোর্ড চালায়, গুরুত্বপূর্ণ কাজের আগে অনুমতি চায়। Anthropic-এর Claude Duet ইমেইল-ক্যালেন্ডার-ডকুমেন্ট দেখে নিজে থেকে কাজ শুরু করে — দুটোই সীমিত প্ল্যানে।"},
  en:{t:"AI now operates the computer",d:"OpenAI Skydive sees the screen and drives mouse/keyboard, asking before important actions. Claude Duet checks mail, calendar and docs and starts work itself — both on limited plans."},
  src:"Zenn AI Roundup · 10–17 Dec 2026",url:"https://zenn.dev/aidocs/articles/38b1f438b31192?locale=en"},
 {cat:"model",date:"11 Dec 2026",co:"OpenAI",img:img.hero,
  bn:{t:"GPT-6.3 Astra — অডিও-ভিডিও সরাসরি",d:"ট্রান্সক্রিপশন বা ফ্রেম কাটা ছাড়াই অডিও-ভিডিও সরাসরি বোঝে এমন ফ্ল্যাগশিপ মডেল। দীর্ঘ সময় ধরে চলা কাজের জন্য Persistent Mode-এর কথাও জানানো হয়েছে।"},
  en:{t:"GPT-6.3 Astra — native audio/video",d:"A flagship that understands audio and video directly, without transcription or frame extraction, with a Persistent Mode for long-running tasks."},
  src:"AI Briefing · Dec 2026",url:"https://aibriefing.io/brief/2026-12/"},
 {cat:"live",date:"21 Dec 2026",co:"Mistral · Meta",img:img.voice,
  bn:{t:"কণ্ঠ আর সহযোগিতায় নতুন ঢেউ",d:"Mistral-এর Voxtral 3.1 স্পিচ মডেল পাবলিক প্রিভিউতে। Meta-র Muse Network-এ পরিবার-বন্ধু-সহকর্মীর AI এজেন্টরা একসঙ্গে ক্যালেন্ডার, ট্রিপ আর প্রজেক্ট সামলাতে পারবে।"},
  en:{t:"New waves in voice & collaboration",d:"Mistral's Voxtral 3.1 speech models in public preview. Meta's Muse Network lets family, friends' and colleagues' agents coordinate calendars, trips and projects."},
  src:"eYssen AI · 21 Dec 2026",url:"https://www.eyssen.ai/blog/latest-ai-news-35/latest-ai-news-december-21-2026-658"},
];
const cats=[["all","সব","All"],["model","নতুন মডেল","Models"],["agent","এজেন্ট","Agents"],["live","লাইভ ভয়েস","Live voice"],["security","নিরাপত্তা","Security"]];
const rows=[
 ["Claude Opus 5.6 / Sonnet 5.6","Anthropic","কোডিং, বিশ্লেষণ, ডিজাইন","Coding, analysis, design","সাধারণ ব্যবহারকারী ও ডেভেলপার","Users & developers"],
 ["GPT-6.3 Astra","OpenAI","অডিও-ভিডিও সরাসরি বোঝা, দীর্ঘ কাজ","Native audio/video, long tasks","API ও ChatGPT ব্যবহারকারী","API & ChatGPT users"],
 ["Gemini Helium","Google","দ্রুত কোডিং ও ওয়ার্কফ্লো","Fast coding & workflows","Gemini অ্যাপ, API, Antigravity","Gemini app, API, Antigravity"],
 ["GPT-Ada (Voyager)","OpenAI","বিজ্ঞান, চিপ ডিজাইন, ইঞ্জিনিয়ারিং","Science, chip design, engineering","শুধু আমন্ত্রিত প্রতিষ্ঠান","Invited organisations only"],
 ["GPT-6.2 Cyber / Gemini Titanium","OpenAI · Google","দুর্বলতা খোঁজা ও প্যাচ","Finding flaws & patching","অনুমোদিত নিরাপত্তা দল","Approved security teams"],
];
const navLinks=[
 {id:"home",bn:"হোম",en:"Home"},
 {id:"radar",bn:"রাডার",en:"Radar"},
 {id:"compare",bn:"তুলনা",en:"Compare"},
 {id:"timeline",bn:"টাইমলাইন",en:"Timeline"},
 {id:"verdict",bn:"রায়",en:"Verdict"},
];
export default function Home(){
 const [lang,setLang]=useState<Lang>("en");const [dark,setDark]=useState(false);const [cat,setCat]=useState("all");
 const [menuOpen,setMenuOpen]=useState(false);const [active,setActive]=useState("home");const [showTop,setShowTop]=useState(false);
 const bn=lang==="bn";
 const applyTheme=(n:boolean)=>{document.documentElement.classList.toggle("dark",n);document.body.classList.toggle("dark",n);document.querySelector('meta[name="theme-color"]')?.setAttribute("content",n?"#08080a":"#fbfbfd")};
 const toggleDark=()=>{const n=!dark;setDark(n);applyTheme(n);try{localStorage.setItem("ai-radar-theme",n?"dark":"light")}catch{}};
 useEffect(()=>{const n=document.documentElement.classList.contains("dark");setDark(n);applyTheme(n)},[]);
 useEffect(()=>{
  const onScroll=()=>setShowTop(window.scrollY>520);
  onScroll();window.addEventListener("scroll",onScroll,{passive:true});
  const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)})},{rootMargin:"-38% 0px -55% 0px"});
  navLinks.forEach(l=>{const el=document.getElementById(l.id);if(el)obs.observe(el)});
  const ro=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("is-visible");ro.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll(".premium-reveal").forEach(el=>ro.observe(el));
  return()=>{window.removeEventListener("scroll",onScroll);obs.disconnect();ro.disconnect()};
 },[]);
 const go=(id:string)=>{setMenuOpen(false);setActive(id);document.getElementById(id)?.scrollIntoView({behavior:"smooth",block:"start"})};
 const shown=items.filter(i=>cat==="all"||i.cat===cat);
 return(<>
 <header className="site-header premium-glass-nav"><div className="wrap nav">
  <a className="logo" href="#home" onClick={e=>{e.preventDefault();go("home")}} aria-label="AI Week Radar home">
   <span className="logo-mark premium-logo" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="7.5" opacity=".65"/><path d="M12 12 L18.5 5.5" strokeLinecap="round"/></svg></span>
   <span className="logo-text">AI <span>{bn?"সপ্তাহের রাডার":"Week Radar"}</span></span>
  </a>
  <nav className="nav-links" aria-label={bn?"প্রধান মেনু":"Main navigation"}>
   {navLinks.map(l=>(<a key={l.id} href={"#"+l.id} className={active===l.id?"active":""} aria-current={active===l.id?"true":undefined} onClick={e=>{e.preventDefault();go(l.id)}}>{bn?l.bn:l.en}</a>))}
  </nav>
  <div className="nav-actions">
   <button className="btn nav-btn" onClick={()=>setLang(bn?"en":"bn")} aria-label={bn?"Switch to English":"বাংলায় দেখুন"}>{bn?"EN":"বাংলা"}</button>
   <button className="btn nav-btn icon-btn" onClick={toggleDark} aria-label={dark?(bn?"লাইট মোড":"Light mode"):(bn?"ডার্ক মোড":"Dark mode")}>{dark?<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>:<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>}</button>
   <button className="btn nav-btn icon-btn hamburger" onClick={()=>setMenuOpen(!menuOpen)} aria-label={menuOpen?(bn?"মেনু বন্ধ করুন":"Close menu"):(bn?"মেনু খুলুন":"Open menu")} aria-expanded={menuOpen} aria-controls="mobile-menu">{menuOpen?<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>:<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>}</button>
  </div>
 </div>
 {menuOpen&&(<nav id="mobile-menu" className="mobile-menu wrap" aria-label={bn?"মোবাইল মেনু":"Mobile navigation"}>
  {navLinks.map(l=>(<a key={l.id} href={"#"+l.id} className={active===l.id?"active":""} onClick={e=>{e.preventDefault();go(l.id)}}>{bn?l.bn:l.en}<span aria-hidden="true">→</span></a>))}
 </nav>)}
 </header>
 <main className="wrap premium-shell">
  <div className="hero premium-hero premium-reveal" id="home"><div>
   <div className="eyebrow">{bn?"বিশ্ব AI পর্যালোচনা · ডিসেম্বর ২০২৬":"World AI review · December 2026"}</div>
   <h1>{bn?"এই সপ্তাহে AI যেদিকে মোড় নিল":"Where AI turned this week"}</h1>
   <p className="lead">{bn?"চ্যাটে উত্তর দেওয়ার যুগ পেরিয়ে AI এখন স্ক্রিন দেখে, কম্পিউটার চালায়, ফোন থেকে এজেন্ট চালু করে আর একসঙ্গে শুনে-দেখে-বলে। সপ্তাহের বড় আপডেটগুলো সূত্রসহ এক ড্যাশবোর্ডে — কোনটা আপনার কাজে লাগবে, কোনটা এখনো সীমিত, সেটাও পরিষ্কার করে।":"Beyond chat answers, AI now sees screens, operates computers, launches agents from phones, and listens, watches and speaks at once. The week's big updates in one dashboard, with sources — what you can use, and what is still limited."}</p>
   <div className="hero-ctas"><button className="cta-primary" onClick={()=>go("radar")}>{bn?"রাডার দেখুন":"Explore the radar"}<span aria-hidden="true">→</span></button><button className="cta-secondary" onClick={()=>go("compare")}>{bn?"তুলনা দেখুন":"Compare models"}</button></div>
   <div className="pills"><span className="pill">Claude 5.6</span><span className="pill">GPT-Ada</span><span className="pill">Gemini Helium</span><span className="pill">Antigravity Mobile</span><span className="pill">GPT-Live</span></div>
  </div><div className="hero-media"><img src={img.hero} alt="AI artwork"/></div></div>

  <section id="radar" className="premium-section premium-reveal"><div className="section-eyebrow">{bn?"এই সপ্তাহ":"This week"}</div><h2>{bn?"রাডারে যা ধরা পড়ল":"On the radar"}</h2>
  <p className="sub">{bn?"বিভাগ বেছে ফিল্টার করুন। প্রতিটি কার্ডে তারিখ ও সূত্রের লিংক আছে — দাবিগুলো সংশ্লিষ্ট কোম্পানি/প্রতিবেদনের, নিজে যাচাই করে নেওয়াই ভালো।":"Filter by category. Every card carries its date and source link — claims are the companies'/reports', so verify before relying on them."}</p>
  <div className="filters">{cats.map(c=><button key={c[0]} className={"btn"+(cat===c[0]?" on":"")} onClick={()=>setCat(c[0])}>{bn?c[1]:c[2]}</button>)}</div>
  <div className="grid">{shown.map(i=>(<article className="card premium-card" key={i.bn.t}><img src={i.img} alt={i.co}/>
   <div className="in"><div className="meta"><span>{i.co}</span><span>{i.date}</span></div>
   <h3>{bn?i.bn.t:i.en.t}</h3><p>{bn?i.bn.d:i.en.d}</p>
   <a className="src" href={i.url} target="_blank" rel="noreferrer">{bn?"সূত্র":"Source"}: {i.src} ↗</a></div></article>))}</div></section>

  <section id="compare" className="premium-section premium-reveal"><div className="section-eyebrow">{bn?"এক নজরে":"At a glance"}</div><h2>{bn?"এক নজরে তুলনা":"Side-by-side"}</h2>
  <p className="sub">{bn?"কোন মডেল কার জন্য — সীমিত অ্যাক্সেসের বিষয়টা খেয়াল রাখুন।":"Which model is for whom — note the limited-access rows."}</p>
  <div className="tablewrap"><table><thead><tr><th>{bn?"মডেল":"Model"}</th><th>{bn?"কোম্পানি":"Company"}</th><th>{bn?"শক্তির জায়গা":"Strength"}</th><th>{bn?"কার জন্য":"For whom"}</th></tr></thead>
  <tbody>{rows.map(r=>(<tr key={r[0]}><td><b>{r[0]}</b></td><td>{r[1]}</td><td>{bn?r[2]:r[3]}</td><td>{bn?r[4]:r[5]}</td></tr>))}</tbody></table></div></section>

  <section id="timeline" className="premium-section premium-reveal"><div className="section-eyebrow">{bn?"ক্রম":"Chronology"}</div><h2>{bn?"সপ্তাহের টাইমলাইন":"The week's timeline"}</h2>
  <div className="timeline">
   <div className="tl"><b>11 Dec</b><p>{bn?"GPT-6.3 Astra — অডিও-ভিডিও সরাসরি বোঝা ফ্ল্যাগশিপ।":"GPT-6.3 Astra — flagship with native audio/video."}</p></div>
   <div className="tl"><b>14 Dec</b><p>{bn?"OpenAI Skydive — স্ক্রিন দেখে কম্পিউটার চালানো এজেন্ট।":"OpenAI Skydive — an agent that operates your computer."}</p></div>
   <div className="tl"><b>18 Dec</b><p>{bn?"Gemini Helium, GPT-Live-1.2 আর Muse Glimmer-এর ঢেউ।":"Gemini Helium, GPT-Live-1.2 and Muse Glimmer land."}</p></div>
   <div className="tl"><b>21 Dec</b><p>{bn?"Claude Opus/Sonnet 5.6, OpenAI Voyager ও GPT-Ada, Antigravity মোবাইল অ্যাপ, Muse Network।":"Claude Opus/Sonnet 5.6, OpenAI Voyager & GPT-Ada, Antigravity mobile app, Muse Network."}</p></div>
  </div></section>

  <section id="verdict" className="premium-section premium-reveal"><div className="section-eyebrow">{bn?"বিশ্লেষণ":"Judgement"}</div><div className="verdict"><h2>{bn?"আমাদের রায়: এজেন্টের যুগ, তবে যাচাইয়ের যুগও":"Our verdict: the agent era — and the verification era"}</h2>
  <p>{bn?"এই সপ্তাহের মূল সুর একটাই — AI উত্তর থেকে কাজের দিকে যাচ্ছে। কিন্তু যত ক্ষমতা বাড়ছে, মানুষের অনুমতি আর যাচাই ততই গুরুত্বপূর্ণ হচ্ছে: Skydive গুরুত্বপূর্ণ কাজের আগে জিজ্ঞেস করে, সাইবার মডেলগুলো অনুমোদিত দলের বাইরে যায় না, আর সবচেয়ে শক্তিশালী মডেল আমন্ত্রণ ছাড়া মেলে না।":"This week's theme is clear — AI is moving from answers to action. But as power grows, human approval and verification matter more: Skydive asks before important actions, cyber models stay with approved teams, and the strongest model is invitation-only."}</p>
  <div className="check">
   <div><b>{bn?"এখনই ব্যবহারযোগ্য":"Usable now"}</b><br/>{bn?"Claude Sonnet 5.6, Gemini Helium, লাইভ ভয়েস-ভিডিও":"Claude Sonnet 5.6, Gemini Helium, live voice-video"}</div>
   <div><b>{bn?"প্ল্যান/অঞ্চলভেদে":"Plan/region dependent"}</b><br/>{bn?"Skydive, Claude Duet, Antigravity মোবাইল":"Skydive, Claude Duet, Antigravity mobile"}</div>
   <div><b>{bn?"এখনো সীমিত":"Still limited"}</b><br/>{bn?"GPT-Ada, GPT-6.2 Cyber, Gemini Titanium":"GPT-Ada, GPT-6.2 Cyber, Gemini Titanium"}</div>
  </div></div></section>
 </main>
 <footer className="site-footer premium-footer"><div className="wrap">
  <div className="footer-grid">
   <div className="footer-brand">
    <a className="logo" href="#home" onClick={e=>{e.preventDefault();go("home")}}><span className="logo-mark premium-logo" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="7.5" opacity=".65"/><path d="M12 12 L18.5 5.5" strokeLinecap="round"/></svg></span><span className="logo-text">AI <span>{bn?"সপ্তাহের রাডার":"Week Radar"}</span></span></a>
    <p>{bn?"বিশ্বের বড় AI আপডেটগুলো সূত্রসহ এক জায়গায় — কোনটা এখন ব্যবহারযোগ্য, কোনটা এখনো সীমিত, সেটাও পরিষ্কার করে।":"The world's big AI updates in one place, with sources — what you can use now, and what is still limited."}</p>
   </div>
   <nav className="footer-col" aria-label={bn?"ফুটার মেনু":"Footer navigation"}>
    <h4>{bn?"ঘুরে দেখুন":"Explore"}</h4>
    {navLinks.map(l=>(<a key={l.id} href={"#"+l.id} onClick={e=>{e.preventDefault();go(l.id)}}>{bn?l.bn:l.en}</a>))}
   </nav>
   <div className="footer-col">
    <h4>{bn?"তৈরি করেছেন":"Built by"}</h4>
    <p className="footer-author">Isahak Ali</p>
    <p>{bn?"AI দিয়ে আধুনিক ওয়েবসাইট বানাই।":"Building modern websites with AI."}</p>
    <a href="https://github.com/isahakdev" target="_blank" rel="noreferrer">GitHub ↗</a>
    <a href="https://www.linkedin.com/in/md-isahak-ali" target="_blank" rel="noreferrer">LinkedIn ↗</a>
    <a href="mailto:mdisahakali354@gmail.com">mdisahakali354@gmail.com</a>
   </div>
  </div>
  <div className="footer-bottom">
   <span>© {new Date().getFullYear()} Isahak Ali · AI Week Radar</span>
   <span>{bn?"ডিসেম্বর ২০২৬-এর প্রকাশিত প্রতিবেদনের ভিত্তিতে। তথ্য সংশ্লিষ্ট সূত্রের দাবি অনুযায়ী; সিদ্ধান্তের আগে মূল সূত্র দেখুন। ছবি: Unsplash।":"Built from December 2026 published reports. Details follow the cited sources; check originals before deciding. Photos: Unsplash."}</span>
  </div>
 </div></footer>
 {showTop&&(<button className="back-to-top premium-to-top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label={bn?"উপরে যান":"Back to top"}>↑</button>)}
 </>);
}
