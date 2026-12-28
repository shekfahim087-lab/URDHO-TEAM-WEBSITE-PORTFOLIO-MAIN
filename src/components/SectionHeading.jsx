import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, text, align = 'left' }) {
  const words = title.split(' ')
  return (
    <div className={`section-head ${align === 'center' ? 'center' : ''}`}>
      <motion.span className="eyebrow" initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <i /> {eyebrow}
      </motion.span>
      <motion.h2 key={title} aria-label={title} initial="hide" whileInView="show" viewport={{ once: true }}>
        {words.map((w, i) => (
          <span key={i} className="word-mask" aria-hidden="true">
            <motion.span variants={{ hide: { y: '110%' }, show: { y: 0 } }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}>{w}&nbsp;</motion.span>
          </span>
        ))}
      </motion.h2>
      {text && (
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.25, duration: 0.6 }}>{text}</motion.p>
      )}
    </div>
  )
}
