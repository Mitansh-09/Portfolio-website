import { lazy, Suspense, useState, useEffect, useRef } from 'react';
import { projects } from './projects';
import { Reveal } from './Instrument';

function NativeSubmit({busy,label}) {
  return <button type="submit" className="button primary" disabled={busy}>{label}</button>;
}

const Send = lazy(() => import('./Send').catch(() => ({default:NativeSubmit})));
const key = import.meta.env.VITE_WEB3FORMS_KEY?.trim();
const preview = import.meta.env.VITE_LOCAL_PREVIEW === 'true';
const examples = ['pixel', 'undo', 'drive', 'queue', 'notes'];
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
  const [sentService, setSentService] = useState('');
  const [status, set] = useState('');
  const [draft, save] = useState('');
  const busy = status === 'busy';
  const label = preview ? 'Preview inquiry' : key ? 'Send inquiry' : 'Continue to email ↗';
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get('botcheck')) return;
    const subject = 'Project inquiry — ' + data.get('service');
    const extras = ['budget', 'timeline', 'current_site'].flatMap((field, i) => {
      const value = data.get(field).trim();
      if (!value) {
        data.delete(field);
        return [];
      }
      return [['Budget', 'Timeline', 'Current site'][i] + ' — ' + value];
    });
    const body = [data.get('message').trim(), ...extras, '', data.get('name').trim(), data.get('email')].join('\n');
    if (preview) {
      save([subject, body].join('\n'));
      set('preview');
      return;
    }
    const url = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    save(url);
    if (!key) {
      set('draft');
      window.location.href = url;
      return;
    }
    set('busy');
    data.set('subject',subject);
    data.set('replyto',data.get('email').trim());
    data.set('access_key',key);
    try {
      const response = await fetch('https://api.web3forms.com/submit',{
        method:'POST', body:data, headers:{Accept:'application/json'}, signal:AbortSignal.timeout(15000)
      });
      if (!response.ok || !(await response.json()).success) throw Error();
      setSentService(data.get('service'));
      form.reset();
      set('sent');
    } catch { set('error'); }
  }
  return <section ref={section} className="shell services" id="services" aria-labelledby="services-title">
    <div>
      <p className="label">Independent freelance work</p>
      <h2 id="services-title"><Reveal>Services<span className="accent">.</span></Reveal></h2>
      <p className="hint">Explore each service or <a href="#brief">start your brief ↓</a></p>
      {offers.map(([title, description], i) => {
        const example = projects.find(p => p.id === examples[i]);
        return <details className="offer" key={title}>
          <summary><span className="label">0{i+1}</span>{title}<span aria-hidden="true">+</span></summary>
          <p>{description}</p>
          <a className="example" href={example.slug ? import.meta.env.BASE_URL + 'projects/' + example.slug + '/' : example.live}
            target="_blank" rel="noopener noreferrer">Related work · {example.name} ↗</a>
        </details>;
      })}
      <p className="process"><strong>How we’ll work together</strong>
        I’ll review your brief and reply with questions, a proposed scope and an estimate. Once we agree on the plan, I’ll share a working preview for feedback before launch and handover.</p>
    </div>
    <form id="brief" onSubmit={submit} onInput={()=>{if(!busy)set('')}}>
      <p className="label">Project inquiry</p>
      <h3>Tell me about your project</h3>
      <label>Service
        <select name="service" defaultValue="" required disabled={busy}>
          <option value="" disabled>Select a service</option>
          {offers.map(([title]) => <option key={title} value={title}>{title}</option>)}
        </select>
      </label>
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
      <label>Your name<input required name="name" autoComplete="name" pattern=".*\S.*" maxLength={80} readOnly={busy}/></label>
      <label>Email address<input required type="email" autoComplete="email" name="email" maxLength={160} readOnly={busy}/></label>
      <label>What do you need?<textarea required minLength={10} maxLength={1200} rows={4} name="message" readOnly={busy}
        onChange={e=>e.target.setCustomValidity(e.target.value.trim().length<10?'Please describe the project in at least 10 characters.':'')}
        placeholder="What should visitors be able to do?"/></label>
      <details className="optional" onInvalidCapture={e => {e.currentTarget.open = true;}}>
        <summary>Budget, timing & website (optional) <span aria-hidden="true">+</span></summary>
        <div className="choices">
          <label>Budget<input name="budget" placeholder="Amount + currency" maxLength={64} readOnly={busy}/></label>
          <label>Ideal timeline<select name="timeline" disabled={busy}>
            <option value="">Flexible</option>
            <option>Within 2 weeks</option><option>2–4 weeks</option>
            <option>1–3 months</option><option>3+ months</option>
          </select></label>
        </div>
        <label>Current website<input type="url" name="current_site" autoComplete="url" placeholder="https://example.com"
          pattern="https?://.+" title="Use a URL starting with https:// or http://" maxLength={300} readOnly={busy}/></label>
      </details>
      <p className="hint">{preview ? 'Local preview only. You can review the brief here without sending an email.' : key?'Web3Forms delivers your details to my inbox so I can reply directly.':'Your email app will open with the brief filled in. Press Send there to reach me.'}</p>
      {near ? <Suspense fallback={<NativeSubmit busy={busy} label={label}/>}>
        <Send busy={busy} label={label}/>
      </Suspense> : <NativeSubmit busy={busy} label={label}/>}
      <div role="status">
        {status==='preview' && <div style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}><strong>Preview only · No email sent</strong>{'\n'}{draft}</div>}
        {status==='sent' && <>Thanks for your {sentService.toLowerCase()} inquiry. I’ll review the brief and reply to the address you provided.</>}
        {status==='error' && <>Delivery unconfirmed. Your details are still here. <a href={draft}>Send by email instead ↗</a></>}
        {status==='draft' && <>No email app? <a target="_blank" rel="noopener noreferrer" href={'https://mail.google.com/mail/?view=cm&fs=1&to='+email+'&'+draft.split('?')[1].replace('subject=','su=')}>Open this brief in Gmail ↗</a></>}
      </div>
    </form>
  </section>;
}
