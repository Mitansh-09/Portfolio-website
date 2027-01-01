import { lazy, Suspense, useState, useEffect, useRef } from 'react';
import * as motion from 'framer-motion/m';
import { Reveal } from './Instrument';

function NativeSubmit({busy,label}) {
  return <button type="submit" className="button primary" disabled={busy}>{label}</button>;
}

const Send = lazy(() => import('./Send').catch(() => ({default:NativeSubmit})));
const key = import.meta.env.VITE_WEB3FORMS_KEY?.trim();
const offers = [
  ['Website design', 'I’ll map your pages, sketch the key journeys and design responsive layouts for desktop and mobile.'],
  ['Website development', 'I’ll build and launch a fast business site, portfolio or landing page with search metadata, contact forms and a custom domain.'],
  ['Redesign & maintenance', 'I’ll look after an existing site, from content updates and bug fixes to accessibility checks, speed improvements and deployments.'],
  ['Web apps & dashboards', 'I’ll turn a manual process into a web app with sign-in, staff roles, a database and a dashboard for day-to-day work.'],
  ['AI & automation', 'I’ll connect your tools through APIs, automate repetitive tasks or build an assistant that answers questions from your documents with citations.']
];

export default function Services({email}) {
  const section = useRef(null);
  const [near, load] = useState(false);
  useEffect(() => {
    if (!window.IntersectionObserver) return load(true);
    const observer = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) {
        load(true);
        observer.disconnect();
      }
    }, {rootMargin:'480px'});
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);
  const [choice, choose] = useState(0);
  const [status, set] = useState('');
  const [draft, save] = useState('');
  const busy = status === 'busy';
  const label = key ? 'Send inquiry' : 'Continue to email ↗';
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get('botcheck')) return;
    const subject = 'Project inquiry — ' + offers[choice][0];
    const body = data.get('message').trim() + '\n\n' + data.get('name').trim() + '\n' + data.get('email');
    const url = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    save(url);
    if (!key) {
      set('draft');
      window.location.href = url;
      return;
    }
    set('busy');
    data.set('subject',subject);
    data.set('access_key',key);
    try {
      const response = await fetch('https://api.web3forms.com/submit',{
        method:'POST', body:data, headers:{Accept:'application/json'}, signal:AbortSignal.timeout(15000)
      });
      if (!response.ok || !(await response.json()).success) throw Error();
      form.reset();
      set('sent');
    } catch { set('error'); }
  }
  return <section ref={section} className="shell services" id="services" aria-labelledby="services-title">
    <div>
      <p className="label">Independent freelance work</p>
      <h2 id="services-title"><Reveal>Services<span className="accent">.</span></Reveal></h2>
      <p className="hint">Choose a service to start your brief.</p>
      {offers.map(([title, description], i) => <button type="button" className="offer" key={title}
        aria-pressed={choice===i} aria-controls="brief" disabled={busy}
        onClick={()=>{choose(i); set('');}}>
        <span className="label">0{i+1}</span><span>{title}</span><span aria-hidden="true">{i===choice?'−':'+'}</span>
        {i===choice && <motion.small initial={{opacity:0}} animate={{opacity:1}}>{description}</motion.small>}
      </button>)}
    </div>
    <form id="brief" onSubmit={submit} onInput={()=>{if(!busy)set('')}}>
      <p className="label">Project inquiry</p>
      <h3 aria-live="polite">{offers[choice][0]}</h3>
      <input type="hidden" name="service" value={offers[choice][0]} />
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
      <label>Your name<input required name="name" autoComplete="name" pattern=".*\S.*" maxLength={80} readOnly={busy}/></label>
      <label>Email address<input required type="email" autoComplete="email" name="email" maxLength={160} readOnly={busy}/></label>
      <label>What do you need?<textarea required minLength={10} maxLength={1200} rows={4} name="message" readOnly={busy}
        onChange={e=>e.target.setCustomValidity(e.target.value.trim().length<10?'Please describe the project in at least 10 characters.':'')}
        placeholder="Your goal, current website and ideal launch date"/></label>
      <p className="hint">{key?'Web3Forms delivers your details to my inbox so I can reply directly.':'Your email app will open with the brief filled in. Press Send there to reach me.'}</p>
      {near ? <Suspense fallback={<NativeSubmit busy={busy} label={label}/>}>
        <Send busy={busy} label={label}/>
      </Suspense> : <NativeSubmit busy={busy} label={label}/>}
      <div role="status">
        {status==='sent' && 'Inquiry sent. I’ll reply to the email address you provided.'}
        {status==='error' && <>Delivery unconfirmed. Your details are still here. <a href={draft}>Send by email instead ↗</a></>}
        {status==='draft' && <>No email app? <a target="_blank" rel="noopener noreferrer" href={'https://mail.google.com/mail/?view=cm&fs=1&to='+email+'&'+draft.split('?')[1].replace('subject=','su=')}>Open this brief in Gmail ↗</a></>}
      </div>
    </form>
  </section>;
}
