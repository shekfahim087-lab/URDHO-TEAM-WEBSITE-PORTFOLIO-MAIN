import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle2, Mail } from 'lucide-react'
import { GithubIcon, FacebookIcon, LinkedinIcon, WhatsAppIcon } from '../components/Icons'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { siteConfig, waLink } from '../data/site'
import { useLang } from '../context/LanguageContext'

const empty = { name: '', email: '', subject: '', message: '', type: '' }
const typeKeys = ['web', 'software', 'iot', 'collab', 'other']
const typeValues = { web: 'Website Development', software: 'Software Development', iot: 'IoT Project', collab: 'Collaboration', other: 'Other' }

export default function Contact() {
  const { t } = useLang()
  const c = t.contact
  const [data, setData] = useState(empty)
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error | notConfigured

  const validate = (d) => {
    const e = {}
    if (!d.name.trim()) e.name = 'required'
    if (!d.email.trim()) e.email = 'required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = 'email'
    if (!d.subject.trim()) e.subject = 'required'
    if (!d.type) e.type = 'required'
    if (!d.message.trim()) e.message = 'required'
    else if (d.message.trim().length < 10) e.message = 'min'
    return e
  }
  const errors = validate(data)
  const msg = (k) => (touched[k] && errors[k] ? c.errors[errors[k]] : null)
  const [waUrl, setWaUrl] = useState('')
  const [trap, setTrap] = useState('')
  const lastSent = useRef(0)
  const set = (k) => (e) => { setData((d) => ({ ...d, [k]: e.target.value })); if (status !== 'idle' && status !== 'sending') setStatus('idle') }
  const blur = (k) => () => setTouched((x) => ({ ...x, [k]: true }))

  const submit = (e) => {
    e.preventDefault()
    setTouched({ name: true, email: true, subject: true, type: true, message: true })
    if (Object.keys(errors).length) return
    // Spam trap and 10s cooldown
    if (trap || Date.now() - lastSent.current < 10000) return
    lastSent.current = Date.now()
    const clean = (v) => v.replace(/[\u0000-\u0009\u000B-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g, '').trim()
    const one = (v) => clean(v).replace(/\n+/g, ' ')
    const url = waLink(`New website message\nName: ${one(data.name)}\nEmail: ${one(data.email)}\nSubject: ${one(data.subject)}\nType: ${typeValues[data.type]}\n\n${clean(data.message)}`)
    setWaUrl(url); setStatus('success')
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const links = [
    { key: 'whatsapp', href: siteConfig.whatsapp, Icon: WhatsAppIcon, label: 'WhatsApp: 01407736765' },
    { key: 'email', href: siteConfig.email && `mailto:${siteConfig.email}`, Icon: Mail, label: siteConfig.email },
    { key: 'facebook', href: siteConfig.facebook, Icon: FacebookIcon },
    { key: 'linkedin', href: siteConfig.linkedin, Icon: LinkedinIcon },
    { key: 'github', href: siteConfig.github, Icon: GithubIcon },
  ].filter((l) => l.href)

  const field = (k, label, props = {}) => (
    <div className={`field ${msg(k) ? 'invalid' : ''}`}>
      <label htmlFor={`f-${k}`}>{label} <b aria-hidden="true">*</b></label>
      {props.as === 'textarea'
        ? <textarea id={`f-${k}`} rows={5} maxLength={1000} value={data[k]} onChange={set(k)} onBlur={blur(k)} placeholder={c.placeholders[k]} aria-invalid={!!msg(k)} aria-describedby={`e-${k}`} />
        : <input id={`f-${k}`} maxLength={120} type={props.type || 'text'} value={data[k]} onChange={set(k)} onBlur={blur(k)} placeholder={c.placeholders[k]} aria-invalid={!!msg(k)} aria-describedby={`e-${k}`} autoComplete={props.ac} />}
      <small id={`e-${k}`} role={msg(k) ? 'alert' : undefined}>{msg(k)}</small>
    </div>
  )

  return (
    <section id="contact" className="section alt">
      <div className="container contact">
        <div>
          <SectionHeading eyebrow={c.eyebrow} title={c.title} text={c.text} />
          <Reveal className="contact-links" delay={0.2}>
            <h4>{c.links.title}</h4>
            {links.length ? (
              <ul>{links.map(({ key, href, Icon, label }) => (
                <li key={key}><a href={href} target={key === 'email' ? undefined : '_blank'} rel="noreferrer"><Icon size={18} /> {label || c.links[key]}</a></li>
              ))}</ul>
            ) : <p className="muted">{c.links.none}</p>}
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <form className="card form" onSubmit={submit} noValidate>
            <div className="row2">{field('name', c.form.name, { ac: 'name' })}{field('email', c.form.email, { type: 'email', ac: 'email' })}</div>
            {field('subject', c.form.subject)}
            <div className={`field ${msg('type') ? 'invalid' : ''}`}>
              <label htmlFor="f-type">{c.form.type} <b aria-hidden="true">*</b></label>
              <select id="f-type" value={data.type} onChange={set('type')} onBlur={blur('type')} aria-invalid={!!msg('type')} aria-describedby="e-type">
                <option value="">{c.form.choose}</option>
                {typeKeys.map((k) => <option key={k} value={k}>{c.form.types[k]}</option>)}
              </select>
              <small id="e-type" role={msg('type') ? 'alert' : undefined}>{msg('type')}</small>
            </div>
            {field('message', c.form.message, { as: 'textarea' })}
            <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={trap} onChange={(e) => setTrap(e.target.value)} />
            <motion.button type="submit" className="btn btn-primary full" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>{c.form.submit} <Send size={17} /></motion.button>
            {status === 'success' && <p className="alert ok" role="status"><CheckCircle2 size={18} /> <span>{c.success} <a href={waUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a></span></p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
