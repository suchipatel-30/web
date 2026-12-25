import { useState, useEffect, useRef } from 'react'
import * as D from './data.js'

const store = { get: k => { try { return localStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch {} } }
const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

function Photo({ n, onOpen }) {
  const [missing, setMissing] = useState(false)
  return <button className="photo" onClick={() => !missing && onOpen?.(n)} aria-label={`Photo ${n}`}>
    {missing ? <span>♡<br />{n}.jpg</span> : <img src={`./images/${n}.jpg`} alt={`Memory ${n}`} loading="lazy" onError={() => setMissing(true)} />}
  </button>
}
function useSeen() {
  const ref = useRef(), [seen, set] = useState(false)
  useEffect(() => { const o = new IntersectionObserver(([e]) => e.isIntersecting && set(true), { threshold: .1 }); o.observe(ref.current); return () => o.disconnect() }, [])
  return [ref, seen]
}
function Sec({ id, title, children }) {
  const [ref, seen] = useSeen()
  return <section id={id} ref={ref} className={seen ? 'in' : ''}>{title && <h2>{title}</h2>}{children}</section>
}
function Typed({ text }) {
  const [ref, seen] = useSeen(), [i, set] = useState(0)
  useEffect(() => { if (!seen || i >= text.length) return; const t = setTimeout(() => set(i + 1), 22); return () => clearTimeout(t) }, [seen, i, text])
  return <p ref={ref} className="typed" aria-label={text}>{text.slice(0, i)}<span className="ghost">{text.slice(i)}</span></p>
}
const Hearts = () => <div className="floaters" aria-hidden>{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${-i * 1.3}s`, fontSize: 10 + (i % 4) * 6 }}>{i % 3 ? '♥' : '✦'}</i>)}</div>

function Gate({ onDone }) {
  const [pw, set] = useState(''), [err, setErr] = useState(0), [open, setOpen] = useState(false)
  const submit = e => { e.preventDefault(); if (pw === D.PASSWORD) { setOpen(true); setTimeout(onDone, 1500) } else { setErr(err + 1); set('') } }
  return <main className="gate"><Hearts />
    <div className={'envelope big' + (open ? ' open' : '')}><div className="flap" /><div className="paper">I love you</div><div className="seal">♥</div></div>
    <h1>A Little Place Made Just for Us ❤️</h1><p>Some things are too special to be shared with the world.</p>
    <form onSubmit={submit}><input type="password" inputMode="numeric" value={pw} onChange={e => set(e.target.value)} placeholder="Our secret number" aria-label="Password" /><button className="btn">Unlock</button></form>
    {err > 0 && <p key={err} className="shake">Oops, that key doesn’t fit my heart. Try again 🥺</p>}
  </main>
}
function Slider({ type, items, onOpen }) {
  const [i, set] = useState(0), [hold, setHold] = useState(false), len = items.length
  useEffect(() => { if (hold) return; const t = setInterval(() => set(x => (x + 1) % len), 4000); return () => clearInterval(t) }, [hold, len])
  return <div className={'slider ' + type} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
    <div className="view"><div className="track" style={{ transform: `translateX(-${i * 100}%)` }}>{items.map(x => <figure key={x.n}><Photo n={x.n} onOpen={onOpen} /><figcaption>{x.caption}</figcaption></figure>)}</div></div>
    <button className="btn" aria-label="Previous" onClick={() => set((i + len - 1) % len)}>‹</button> <button className="btn" aria-label="Next" onClick={() => set((i + 1) % len)}>›</button>
  </div>
}
function Flip({ i, text }) {
  const [on, set] = useState(false)
  return <button className={'flip' + (on ? ' on' : '')} onClick={() => set(!on)}><div><span>♥<br />{i + 1}</span><span>{text}</span></div></button>
}
function Secret({ title, msg }) {
  const [on, set] = useState(false)
  return <button className={'secret' + (on ? ' open' : '')} onClick={() => set(!on)}><div className="envelope"><div className="flap" /><div className="seal">♥</div></div><h3>{title}</h3>{on && <p className="pop">{msg}</p>}</button>
}
function Meter() {
  const [p, set] = useState(0), [run, setRun] = useState(false)
  useEffect(() => { if (!run || p >= 100) return; const t = setTimeout(() => set(p + 2), 60); return () => clearTimeout(t) }, [run, p])
  return <><div className="meter"><span>♥</span><span style={{ clipPath: `inset(${100 - p}% 0 0 0)` }}>♥</span></div>
    <p className="big-text">{p >= 100 ? 'INFINITY ♾️' : `${p}%`}</p>
    <p>{!run ? 'Ready when you are.' : p < 70 ? 'Calculating...' : p < 100 ? 'Counting every hug...' : 'Error: Love exceeds all limits!'}</p>
    <button className="btn" onClick={() => { set(0); setRun(true) }}>Measure My Love</button></>
}
function Quiz({ title, data, id }) {
  const [i, setI] = useState(0), [score, setScore] = useState(0), [pick, setPick] = useState(null)
  const q = data[i]
  const choose = k => { if (pick !== null) return; setPick(k); const s = score + (k === q.c ? 1 : 0); setScore(s); if (i === data.length - 1) store.set(id, s) }
  return <div className="card"><h3>{title}</h3>{q ? <>
    <p>{q.q}</p>{q.a.map((a, k) => <button key={a} className={'opt' + (pick === null ? '' : k === q.c ? ' right' : k === pick ? ' wrong' : '')} onClick={() => choose(k)}>{a}</button>)}
    <p>Score: {score}</p>{pick !== null && <><p className="pop">{pick === q.c ? 'Yes! You know us 🥰' : 'Nope, but still cute 🙈'}</p><button className="btn" onClick={() => { setI(i + 1); setPick(null) }}>Next</button></>}
  </> : <><p className="big-text">{score}/{data.length}</p><p>Whatever the score, you’re still my favourite person.</p><button className="btn" onClick={() => { setI(0); setScore(0) }}>Play again</button></>}</div>
}
function Catch() {
  const [n, setN] = useState(0), [on, setOn] = useState(false), [h, setH] = useState({ x: 45, y: 40, s: 40 })
  const move = () => setH({ x: Math.random() * 82, y: Math.random() * 75, s: 26 + Math.random() * 34 })
  useEffect(() => { if (!on || n >= 20) return; const t = setInterval(move, 1100); return () => clearInterval(t) }, [on, n])
  return <div className="card"><h3>Catch My Hearts</h3><p>Score: {n}/20. Best: {Math.max(n, +store.get('best') || 0)}</p>
    <div className="arena">{n >= 20 ? <p className="pop">You collected all these hearts, but you already own mine.</p> : on && <button className="heart" style={{ left: h.x + '%', top: h.y + '%', fontSize: h.s }} onClick={() => { setN(n + 1); store.set('best', Math.max(n + 1, +store.get('best') || 0)); move() }} aria-label="Catch heart">♥</button>}</div>
    <button className="btn" onClick={() => { setN(0); setOn(true) }}>{on ? 'Restart' : 'Start'}</button></div>
}

const links = [['home','Home'],['letter','Our Letter'],['memories','Memories'],['reasons','Reasons I Love You'],['meter','Love Meter'],['secrets','Secret Messages'],['banter','Our Banter'],['games','Love Games'],['surprise','Surprise']]

export default function App() {
  const [unlocked, setU] = useState(false), [active, setA] = useState('home'), [menu, setMenu] = useState(false)
  const [big, setBig] = useState(null), [wow, setWow] = useState(false), [playing, setP] = useState(false), audio = useRef()
  useEffect(() => { if (!unlocked) return
    const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setA(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    links.forEach(([id]) => o.observe(document.getElementById(id))); return () => o.disconnect() }, [unlocked])
  useEffect(() => { const k = e => e.key === 'Escape' && (setBig(null), setWow(false)); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  const music = () => { if (playing) { audio.current.pause(); setP(false) } else audio.current.play().then(() => setP(true)).catch(() => alert('Add public/music.mp3 first.')) }
  if (!unlocked) return <Gate onDone={() => setU(true)} />
  return <><Hearts />
    <nav><button className="menu" onClick={() => setMenu(!menu)}>☰ Menu</button><div className={menu ? 'show' : ''}>{links.map(([id, l]) => <button key={id} className={active === id ? 'active' : ''} onClick={() => { setMenu(false); go(id) }}>{l}</button>)}</div></nav>
    <Sec id="home"><div className="two"><Photo n={1} onOpen={setBig} />
      <div className="card paperbg"><h1>{D.welcome.title}</h1><Typed text={D.welcome.body} /><p className="sign">{D.welcome.sign}</p><button className="btn" onClick={() => go('letter')}>Open Our Little World</button></div></div></Sec>
    <Sec id="letter" title="A letter from my heart"><div className="card paperbg wide"><div className="giant">♥</div><Typed text={D.longLetter} /><p className="sign">Always, only yours</p></div></Sec>
    <Sec id="memories" title="Our Beautiful Moments">
      <div className="masonry">{D.gallery.map((x, i) => <figure key={x.n} className={['tall','wide','square'][i % 3]}><Photo n={x.n} onOpen={setBig} /><figcaption>{x.caption}<small>{x.date}</small></figcaption></figure>)}</div>
      <ol className="timeline">{D.timeline.map(x => <li key={x.n}><Photo n={x.n} onOpen={setBig} /><div><h3>{x.caption}</h3><small>{x.date}</small></div></li>)}</ol>
      <h2>Every Little Memory</h2>{D.sliders.map(s => <Slider key={s.type} {...s} onOpen={setBig} />)}</Sec>
    <Sec id="reasons" title="Little Reasons Why I Love You"><div className="grid">{D.reasons.map((r, i) => <Flip key={i} i={i} text={r} />)}</div></Sec>
    <Sec id="meter" title="How Much Do I Love You?"><Meter /></Sec>
    <Sec id="secrets" title="Secret Messages"><div className="grid">{D.secrets.map(([t, m]) => <Secret key={t} title={t} msg={m} />)}</div></Sec>
    <Sec id="banter" title="Our Fun Banter"><div className="grid">{D.banter.map(b => <div className="card chat" key={b.n}>{b.lines.map((l, i) => <p key={i} className={i % 2 ? 'you' : 'me'}>{l}</p>)}<Photo n={b.n} onOpen={setBig} /></div>)}</div></Sec>
    <Sec id="games" title="Our Little Love Games"><div className="grid games"><Quiz id="quiz" title="Love Quiz" data={D.loveQuiz} /><Catch /><Quiz id="know" title="How Well Do You Know Me?" data={D.knowMe} /></div></Sec>
    <Sec id="surprise"><button className="btn huge" onClick={() => { setWow(true); store.set('surprise', 1) }}>One Last Little Surprise</button></Sec>
    <footer>Made with all my love, for one person ♥</footer>
    {wow && <div className="overlay"><Hearts /><Photo n={25} /><h2>No matter how many pages I create, there will never be enough space to show how much I love you.</h2><button className="btn" onClick={() => setWow(false)}>Close</button></div>}
    {big && <div className="overlay" onClick={() => setBig(null)}><img src={`./images/${big}.jpg`} alt={`Memory ${big}`} /><button className="btn">Close</button></div>}
    <audio ref={audio} src="./music.mp3" loop preload="none" />
    <div className="fab"><button onClick={music} aria-label="Toggle music">{playing ? '❚❚' : '♫'}</button><button onClick={() => go('home')} aria-label="Back to top">♥</button></div>
  </>
}
