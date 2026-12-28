import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FileCode2, Paintbrush, Braces, Atom, Terminal, GitBranch, Cpu, Boxes, PenTool, Network } from 'lucide-react'
import { GithubIcon } from '../components/Icons'
import SectionHeading from '../components/SectionHeading'
import skillInfo from '../data/skillInfo'
import { useLang } from '../context/LanguageContext'

const skills = [
  ['html', FileCode2, '#F16529'], ['css', Paintbrush, '#2965F1'], ['js', Braces, '#F7DF1E'], ['react', Atom, '#61DAFB'],
  ['python', Terminal, '#4B8BBE'], ['git', GitBranch, '#F05032'], ['github', GithubIcon, '#F5F5F0'], ['iot', Network, '#F79428'],
  ['se', Boxes, '#8B9DFF'], ['ux', PenTool, '#FF7AB6'],
]

export default function Skills() {
  const { t, lang } = useLang()
  const [open, setOpen] = useState(null)
  const bn = lang === 'bn'
  const next = () => setOpen(skills[(skills.findIndex((x) => x[0] === open) + 1) % skills.length][0])
  const reduce = useReducedMotion()
  const s = t.skills
  return (
    <section id="skills" className="section alt">
      <div className="container">
        <SectionHeading eyebrow={s.eyebrow} title={s.title} text={s.text} align="center" />
        <div className="skills-grid">
          {skills.map(([key, Icon, color], i) => (
            <motion.button type="button" key={key} onClick={() => setOpen(open === key ? null : key)} aria-expanded={open === key} aria-controls="skill-detail" className={`skill ${open === key ? 'on' : ''}`} style={{ '--c': color }} initial={{ opacity: 0, y: 24, scale: 0.9 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.5 }} whileHover={{ y: -6, scale: 1.04 }}>
              <motion.span className="skill-ic" animate={reduce ? undefined : { y: [0, -4, 0] }} transition={{ duration: 3 + (i % 3), repeat: Infinity, ease: 'easeInOut' }}><Icon size={28} /></motion.span>
              <strong>{s.items[key]}</strong>
            </motion.button>
          ))}
        </div>
        <div id="skill-detail" aria-live="polite">
          {open ? (
            <motion.div key={open} className="card skill-detail" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
              <h3>{s.items[open]}</h3>
              {skillInfo[open][lang].map((x) => <p key={x}>{x}</p>)}
              <button type="button" className="btn btn-primary sm" onClick={next}>{bn ? 'পরেরটি দেখুন' : 'Next skill'}</button>
              <button type="button" className="btn btn-ghost sm" onClick={() => setOpen(null)}>{bn ? 'বন্ধ করুন' : 'Close'}</button>
            </motion.div>
          ) : <p className="skill-hint">{bn ? 'বিস্তারিত জানতে যেকোনো একটিতে চাপ দিন।' : 'Tap a skill to read about it.'}</p>}
        </div>
      </div>
    </section>
  )
}
