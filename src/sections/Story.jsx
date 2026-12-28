import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLang } from '../context/LanguageContext'
gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

const chapters = {
  en: [['It starts with a signal', 'Students at Dhaka Polytechnic Institute, curious about how things work.'], ['We become a team', 'URDHO: build, innovate, rise.'], ['We ship our first project', 'Our own URDHO website, developed by MD Fahimul Islam Srabon.'], ['We look further', 'Web, software, IoT and engineering.']],
  bn: [['শুরুটা একটি সংকেত থেকে', 'ঢাকা পলিটেকনিকের কৌতূহলী কিছু শিক্ষার্থী।'], ['আমরা একটি টিম হই', 'URDHO: তৈরি করি, উদ্ভাবন করি, এগিয়ে যাই।'], ['প্রথম প্রজেক্ট প্রকাশ', 'আমাদের নিজস্ব URDHO ওয়েবসাইট। ডেভেলপার: MD Fahimul Islam Srabon।'], ['আরও সামনে তাকাই', 'ওয়েব, সফটওয়্যার, আইওটি ও ইঞ্জিনিয়ারিং।']],
}

// One particle cloud morphs: scatter -> core sphere -> data cube -> globe
function shapes(n) {
  const out = [0, 1, 2, 3].map(() => new Float32Array(n * 3))
  for (let i = 0; i < n; i++) {
    const r = () => Math.random() - 0.5
    const y = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - y * y), a = i * 2.39996
    out[0].set([r() * 14, r() * 9, r() * 8], i * 3)
    out[1].set([q * Math.cos(a) * 1.8, y * 1.8, q * Math.sin(a) * 1.8], i * 3)
    const c = [0, 1, 2].map(() => Math.round(r() * 8) * 0.36)
    out[2].set(c, i * 3)
    const k = i % 5 === 0 ? 3.3 : 2.3
    out[3].set([q * Math.cos(a) * k, i % 5 === 0 ? q * Math.sin(a) * 0.5 : y * k, i % 5 === 0 ? y * k : q * Math.sin(a) * k], i * 3)
  }
  return out
}

export default function Story() {
  const { lang } = useLang()
  const root = useRef(null), canvas = useRef(null)
  const [step, setStep] = useState(0)

  useEffect(() => {
    let renderer, raf, visible = false, progress = 0
    const st = ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: (s) => { progress = s.progress; setStep(Math.min(3, Math.floor(s.progress * 4))) } })
    try { renderer = new THREE.WebGLRenderer({ canvas: canvas.current, antialias: true, alpha: true }) } catch { return () => st.kill() }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100)
    const n = innerWidth < 700 ? 1400 : 3200, S = shapes(n)
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(S[0].slice(), 3))
    const mat = new THREE.PointsMaterial({ color: 0x78a0ff, size: 0.045, transparent: true, opacity: 0.9 })
    const cloud = new THREE.Points(geo, mat)
    const ringGeo = new THREE.TorusGeometry(3.1, 0.012, 8, 160), ringMat = new THREE.MeshBasicMaterial({ color: 0xf79428 })
    const rings = [0, 1, 2].map((i) => { const m = new THREE.Mesh(ringGeo, ringMat); m.rotation.set(1.2 + i * 0.7, i * 0.9, 0); return m })
    scene.add(cloud, ...rings)
    const blue = new THREE.Color(0x78a0ff), orange = new THREE.Color(0xf79428)
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let smooth = 0
    const draw = (t) => {
      raf = visible ? requestAnimationFrame(draw) : 0
      smooth += (progress - smooth) * 0.08
      const x = smooth * 3, i = Math.min(2, Math.floor(x)), f = THREE.MathUtils.smoothstep(x - i, 0, 1)
      const pos = geo.attributes.position.array
      for (let k = 0; k < pos.length; k++) pos[k] = S[i][k] + (S[i + 1][k] - S[i][k]) * f
      geo.attributes.position.needsUpdate = true
      mat.color.lerpColors(blue, orange, Math.max(0, 1 - Math.abs(x - 2)))
      const spin = still ? 0 : t * 0.00012
      cloud.rotation.set(0.25, spin + smooth * 4, 0)
      rings.forEach((m, j) => { m.rotation.z = spin * (j + 1) + smooth * 3; m.scale.setScalar(0.6 + smooth * 0.5) })
      const wide = camera.aspect > 1
      camera.position.set(wide ? -2.2 : 0, wide ? 0 : -1.4, (wide ? 8.5 : 12) - Math.sin(smooth * Math.PI) * 2)
      renderer.render(scene, camera)
    }
    const resize = () => { const { clientWidth: w, clientHeight: h } = canvas.current; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix() }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(draw) })
    resize(); io.observe(root.current); addEventListener('resize', resize); ScrollTrigger.refresh()
    return () => { visible = false; cancelAnimationFrame(raf); io.disconnect(); st.kill(); removeEventListener('resize', resize); geo.dispose(); mat.dispose(); ringGeo.dispose(); ringMat.dispose(); renderer.dispose() }
  }, [])

  const [title, text] = chapters[lang][step]
  return (
    <section ref={root} className="story" aria-label="URDHO story">
      <div className="story-stage">
        <canvas ref={canvas} aria-hidden="true" />
        <div className="story-text" key={lang + step}><h2>{title}</h2><p>{text}</p></div>
        <div className="story-dots" aria-hidden="true">{[0, 1, 2, 3].map((i) => <i key={i} className={i <= step ? 'on' : ''} />)}</div>
      </div>
    </section>
  )
}
