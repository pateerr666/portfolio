import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { ArrowUpRight, FileText, Mail, MessageCircle } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'

import { content, site, software, type Lang } from '../../data/site'
import { Character } from '../components/Character'
import { Magnetic, MaskLine, Reveal, TiltCard } from '../components/motion'
import { cx } from '../lib/cx'
import { EASE_OUT, INTRO_DELAY, SPRING_SOFT, SPRING_SNAPPY, shouldShowIntro, useReducedMotion } from '../lib/motion'

const qrUrl = `https://quickchart.io/qr?text=${encodeURIComponent(site.workUrl)}&size=360&margin=1&dark=c60707`

function downloadResumeText(lang: Lang) {
  const t = content[lang]
  const m = t.mockup
  const lines = [
    site.name,
    m.role,
    '',
    `Email: ${site.email}`,
    `Instagram: @${site.instagram}`,
    `WhatsApp: +${site.whatsapp}`,
    `Portfolio: ${site.workUrl}`,
    '',
    lang === 'id' ? 'Tentang' : 'About',
    m.bioLead,
    m.bio,
    '',
    lang === 'id' ? 'Skill' : 'Skills',
    ...t.skills.map((s) => `- ${s.title}: ${s.desc}`),
    '',
    lang === 'id' ? 'Software' : 'Software',
    software.map((s) => s.name).join(', '),
    '',
    lang === 'id' ? 'Peran' : 'Roles',
    ...t.roles.map((r) => `- ${r}`),
  ]
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${site.name.replace(/\s+/g, '-')}-resume.txt`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

const buttonMotion =
  'group inline-flex h-11 items-center gap-2 rounded-full border-[3px] border-ink px-5 text-[14px] font-extrabold shadow-[4px_4px_0_rgba(92,4,4,0.45)] transition-[background-color,box-shadow,translate] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[5px_6px_0_rgba(92,4,4,0.4)] active:translate-y-0'

const arrowMotion = 'size-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5'

export function Home({ lang, onLangChange }: { lang: Lang; onLangChange: (lang: Lang) => void }) {
  const t = content[lang]
  const m = t.mockup
  // Hero words wait for the preloader curtain on a first visit.
  const introDelay = useRef(shouldShowIntro() ? INTRO_DELAY : 0).current

  return (
    <div id="top">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-lime focus:px-3 focus:py-2 focus:text-[14px] focus:font-bold focus:text-ink">
        Skip to content
      </a>
      <Header t={t} lang={lang} onLangChange={onLangChange} introDelay={introDelay} />

      {/* Poster hero */}
      <section id="main" className="relative overflow-hidden bg-blue">
        <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-10">
          <HeroIntro meta={t.meta} small={t.headlineSmall} big={t.headlineBig} introDelay={introDelay} />

          <div id="skills" className="mt-16 grid scroll-mt-24 gap-x-8 gap-y-16 md:grid-cols-2 lg:gap-x-12">
            {t.skills.map((skill, i) => (
              <Reveal key={skill.no} delay={(i % 2) * 0.12} className={cx(i % 2 === 1 && 'md:mt-14')}>
                <SkillCard no={skill.no} variant={skill.variant} avatar={skill.avatar} title={skill.title} desc={skill.desc} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Roles marquee */}
      <div className="overflow-hidden border-y-[3px] border-ink bg-lime py-3" aria-hidden>
        <div className="[mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
          <ul className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap font-display text-[22px] text-ink will-change-transform hover:[animation-play-state:paused] motion-reduce:animate-none sm:text-[28px]">
            {[...t.roles, ...t.roles].map((role, i) => (
              <li key={i} className="flex items-center gap-8">
                {role}
                <span className="text-purple">✦</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Resume mockup on the cutting mat */}
      <section id="about" className="blueprint scroll-mt-16 overflow-x-clip py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-6">
            {/* Clipboard with intro paper */}
            <Reveal className="lg:col-span-8">
              <div className="mx-auto max-w-[660px]">
                <div className="relative z-10 mx-auto -mb-5 flex w-[230px] -rotate-2 items-center justify-center rounded-[14px] border-2 border-ink/25 bg-leaf py-3 font-display text-[26px] text-paper shadow-[0_6px_0_rgba(92,4,4,0.4)]">
                    {m.clip}
                  </div>
                  <div className="paper-card relative rotate-[0.6deg] px-6 py-7 sm:px-10 sm:py-9">
                    <img
                      src="images/avatars/04.png"
                      alt=""
                      aria-hidden
                      loading="lazy"
                      decoding="async"
                      className="pointer-events-none absolute -bottom-14 -right-6 hidden w-[150px] rotate-6 drop-shadow-[4px_4px_0_rgba(92,4,4,0.45)] sm:block lg:-right-16"
                    />
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-[13px] text-ink/55">{m.hello}</p>
                        <p className="mt-1 font-display text-[clamp(32px,5vw,54px)] leading-none text-ink">{site.name}</p>
                      </div>
                      <p className="rounded-full border-2 border-ink/15 px-3 py-1 text-[12px] font-bold uppercase tracking-wide text-ink/70">{m.role}</p>
                    </div>
                    <div className="mt-5 border-t-2 border-ink/15 pt-5">
                      <p className="font-display text-[20px] leading-tight text-ink sm:text-[25px]">{m.bioLead}</p>
                      <p className="mt-3 max-w-[480px] text-pretty text-[15px] leading-relaxed text-ink/75 sm:max-w-[320px] sm:text-[17px] md:max-w-[480px]">{m.bio}</p>
                    </div>
                  </div>
                </div>
            </Reveal>

            {/* ID badge */}
            <Reveal delay={0.12} className="lg:col-span-4">
              <div className="relative flex justify-center lg:justify-start lg:pl-4">
                <BadgeCard m={m} />
                <div className="pointer-events-none absolute bottom-4 right-0 hidden xl:block">
                  <img
                    src="images/avatars/03.png"
                    alt=""
                    aria-hidden
                    loading="lazy"
                    decoding="async"
                    className="w-[100px] rotate-6 drop-shadow-[4px_4px_0_rgba(92,4,4,0.45)]"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
            {/* QR + resume tag */}
            <Reveal className="lg:col-span-6">
              <div className="flex flex-wrap items-center justify-center gap-8 sm:justify-start">
                <QrCard m={m} />
                <ResumeTag m={m} />
                {/* Decorative sticker avatars stay static; moving filtered PNGs on scroll can smear on some mobile GPUs. */}
                <div className="hidden sm:block">
                  <img
                    src="images/avatars/02.png"
                    alt=""
                    aria-hidden
                    loading="lazy"
                    decoding="async"
                    className="w-[170px] -rotate-6 drop-shadow-[4px_4px_0_rgba(92,4,4,0.45)]"
                  />
                </div>
              </div>
            </Reveal>

            {/* Software */}
            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="text-center lg:text-left">
                <p className="-rotate-2 inline-block bg-paper px-5 py-2 font-display text-[24px] text-blue shadow-[5px_5px_0_rgba(92,4,4,0.4)] sm:text-[28px]">
                  {m.software}
                </p>
                <SoftwareList />
              </div>
            </Reveal>
          </div>

          {/* Work */}
          <Reveal className="mt-14">
            <div className="mx-auto max-w-[760px] text-center">
              <Magnetic strength={0.28}>
                <a
                  href={site.workUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={cx(buttonMotion, 'bg-lime text-ink hover:bg-[#ffc35f]')}
                >
                  {lang === 'id' ? 'Lihat karya terbaru' : 'See my latest work'}
                  <ArrowUpRight className={arrowMotion} />
                </a>
              </Magnetic>
            </div>
          </Reveal>

          {/* Contact */}
          <Reveal className="mt-14" y={56}>
            <ContactCard m={m} lang={lang} />
          </Reveal>
        </div>
      </section>

      <footer className="border-t-[3px] border-ink bg-blue-deep">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-5 py-6 text-[13px] text-sky sm:px-8">
          <p>
            © {site.year} {t.footer}
          </p>
          <p className="font-display text-[16px] text-lime">{site.nick}*</p>
        </div>
      </footer>
    </div>
  )
}

function HeroIntro({
  meta,
  small,
  big,
  introDelay,
}: {
  meta: string[]
  small: string[]
  big: string
  introDelay: number
}) {
  const reduce = useReducedMotion()
  const content = (
    <>
      <div className="flex justify-between gap-4 text-[13px] font-medium text-sky sm:text-[15px]">
        {meta.map((item, i) => (
          <motion.span
            key={item}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.85, delay: introDelay + 0.05 + i * 0.08, ease: EASE_OUT }}
          >
            {item}
          </motion.span>
        ))}
      </div>

      <h1 className="mt-6">
        <span className="flex flex-wrap items-end gap-x-5 gap-y-2 sm:gap-x-8">
          <span className="flex flex-col pb-2 font-display text-[clamp(26px,4vw,48px)] leading-[0.92] text-paper">
            {small.map((line, i) => (
              <MaskLine key={line} delay={introDelay + 0.1 + i * 0.08}>
                {line}
              </MaskLine>
            ))}
          </span>
          <span className="inline-flex overflow-hidden pb-[0.1em] -mb-[0.1em] font-display text-[clamp(56px,12vw,168px)] leading-[0.82] text-lime">
            {big.split('').map((char, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={reduce ? false : { y: '130%', rotate: 5, opacity: 0 }}
                animate={{ y: '0%', rotate: 0, opacity: 1 }}
                transition={reduce ? { duration: 0 } : { duration: 1.05, delay: introDelay + 0.2 + i * 0.045, ease: EASE_OUT }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        </span>
      </h1>
    </>
  )

  if (reduce) return <div className="origin-top">{content}</div>
  return <HeroScroll>{content}</HeroScroll>
}

// The headline shrinks and softens as it scrolls under the header.
function HeroScroll({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94])
  const y = useTransform(scrollYProgress, [0, 1], [0, 44])
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.16])
  return (
    <motion.div ref={ref} className="origin-top" style={{ scale, y, opacity }}>
      {children}
    </motion.div>
  )
}

function Header({
  t,
  lang,
  onLangChange,
  introDelay,
}: {
  t: (typeof content)['en']
  lang: Lang
  onLangChange: (lang: Lang) => void
  introDelay: number
}) {
  const langs: Lang[] = ['en', 'id']
  const reduce = useReducedMotion()
  const { scrollY, scrollYProgress } = useScroll()
  const [scrolled, setScrolled] = useState(false)

  useMotionValueEvent(scrollY, 'change', (value) => {
    const next = value > 24
    setScrolled((current) => (current === next ? current : next))
  })

  const navLink =
    'relative hidden py-1 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:scale-x-0 after:rounded-full after:bg-lime after:transition-transform after:duration-300 hover:text-lime hover:after:scale-x-100 sm:inline-block'

  return (
    <motion.header
      className={cx(
        'sticky top-0 z-50 border-b-[3px] transition-[background-color,border-color,box-shadow] duration-500 ease-out',
        // Blur glass is desktop-only; phones get a nearly solid header that costs much less to paint.
        scrolled
          ? 'border-ink/15 bg-blue/95 shadow-[0_18px_40px_-24px_rgba(14,22,48,0.7)] lg:bg-blue/70 lg:backdrop-blur-2xl lg:backdrop-saturate-150'
          : 'border-ink/25 bg-blue lg:bg-blue/95 lg:backdrop-blur',
      )}
      initial={reduce ? false : { y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={reduce ? { duration: 0 } : { duration: 0.9, delay: Math.max(0, introDelay - 0.35), ease: EASE_OUT }}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <motion.div
          className="flex items-center justify-between overflow-hidden"
          animate={{ height: scrolled ? 52 : 64 }}
          transition={reduce ? { duration: 0 } : SPRING_SOFT}
        >
          <a href="#top" className="font-display text-[24px] text-lime transition-transform duration-300 ease-out hover:scale-[1.04] active:scale-95">
            {site.nick}*
          </a>
          <nav className="flex items-center gap-5 text-[14px] font-medium sm:gap-7">
            <a href="#skills" className={navLink}>
              {t.nav.skills}
            </a>
            <a href="#about" className={navLink}>
              {t.nav.about}
            </a>
            <a href="#contact" className={cx(navLink, 'inline-block')}>
              {t.nav.contact}
            </a>
            <div className="relative flex rounded-full border-2 border-paper/30 p-0.5 text-[12px] font-extrabold" role="group" aria-label="Language">
              {langs.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLangChange(code)}
                  aria-pressed={lang === code}
                  className={cx(
                    'relative rounded-full px-2.5 py-1 uppercase transition-colors duration-300',
                    lang === code ? 'text-ink' : 'text-sky hover:text-paper',
                  )}
                >
                  {lang === code &&
                    (reduce ? (
                      <span className="absolute inset-0 rounded-full bg-lime" />
                    ) : (
                      <motion.span
                        layoutId="lang-pill"
                        className="absolute inset-0 rounded-full bg-lime"
                        transition={SPRING_SOFT}
                      />
                    ))}
                  <span className="relative z-10">{code}</span>
                </button>
              ))}
            </div>
          </nav>
        </motion.div>
      </div>
      {!reduce && <HeaderProgress progress={scrollYProgress} />}
    </motion.header>
  )
}

function HeaderProgress({ progress }: { progress: MotionValue<number> }) {
  const scaleX = useSpring(progress, SPRING_SNAPPY)
  return (
    <motion.span
      aria-hidden
      className="absolute inset-x-0 -bottom-[3px] h-[3px] origin-left bg-lime"
      style={{ scaleX }}
    />
  )
}

const cardColors: Record<string, string> = {
  branding: '#F9B64A',
  social: '#F8568D',
  content: '#008FDC',
  ai: '#5528C2',
}

function SkillCard({ no, variant, avatar, title, desc }: { no: string; variant: string; avatar: string; title: string; desc: string }) {
  const numberClass = cx(
    'absolute right-3 top-1 z-10 block text-[76px] sm:text-[108px]',
    variant === 'branding' ? 'pixel-num-dark' : 'pixel-num',
  )

  return (
    <article className="group">
      <TiltCard className="block w-full">
        {/* No overflow clipping: the full character stands in front of the frame line. */}
        <div className="relative aspect-[5/4] rounded-[8px] border-[3px] border-ink" style={{ background: cardColors[variant] }}>
          <span aria-hidden className={numberClass}>
            {no}
          </span>
          <div className="pointer-events-none absolute inset-0 flex items-end justify-center">
            <img
              src={avatar}
              alt=""
              aria-hidden
              className="h-[112%] w-auto max-w-none origin-bottom object-contain object-bottom drop-shadow-[4px_4px_0_rgba(92,4,4,0.45)]"
            />
          </div>
        </div>
      </TiltCard>
      <h2 className="mt-4 font-display text-[clamp(34px,4.4vw,56px)] text-sky">{title}</h2>
      <p className="mt-2 max-w-[400px] text-pretty text-[15px] leading-snug text-sky/85 sm:text-[17px]">{desc}</p>
    </article>
  )
}

const softwareListClass = 'mt-7 flex flex-wrap justify-center gap-3 lg:justify-start'
const softwareItemClass = 'grid size-12 place-items-center rounded-[10px] border-2 border-ink shadow-[3px_3px_0_rgba(92,4,4,0.45)]'

function SoftwareList() {
  const reduce = useReducedMotion()
  if (reduce) {
    return (
      <ul className={softwareListClass}>
        {software.map((s) => (
          <li key={s.name} className={softwareItemClass} style={{ background: s.color }}>
            <img src={s.logo} alt={s.name} title={s.name} className="h-6 w-6 object-contain" />
          </li>
        ))}
      </ul>
    )
  }
  return (
    <motion.ul
      className={softwareListClass}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.055 } } }}
    >
      {software.map((s) => (
        <motion.li
          key={s.name}
          className={softwareItemClass}
          style={{ background: s.color }}
          variants={{
            hidden: { opacity: 0, y: 18, scale: 0.6 },
            show: { opacity: 1, y: 0, scale: 1, transition: SPRING_SOFT },
          }}
          whileHover={{ y: -6, scale: 1.08, rotate: -3 }}
          whileTap={{ scale: 0.94 }}
          transition={SPRING_SOFT}
        >
          <img src={s.logo} alt={s.name} title={s.name} className="h-6 w-6 object-contain" />
        </motion.li>
      ))}
    </motion.ul>
  )
}


function BadgeCard({ m }: { m: (typeof content)['en']['mockup'] }) {
  return (
    <div className="paper-card relative w-[264px] -rotate-3 px-5 pb-6 pt-8 text-center">
      <div className="absolute left-1/2 top-2 h-3 w-24 -translate-x-1/2 rounded-full bg-ink/20" />
      <div className="absolute -right-4 -top-5 z-10 grid size-12 rotate-12 place-items-center rounded-full border-[3px] border-ink bg-paper text-[22px] text-ink shadow-[3px_3px_0_rgba(92,4,4,0.4)]">
        ☺
      </div>
      <p className="text-[11px] font-extrabold tracking-[0.12em] text-blue">{m.badgeRole}</p>
      <div className="mt-3 overflow-hidden rounded-[6px] bg-blue">
        {site.photo ? (
          <img src={site.photo} alt={site.name} className="aspect-[4/4.3] w-full object-cover object-[50%_28%]" />
        ) : (
          <Character variant="hero" className="aspect-[4/4.3] w-full" />
        )}
      </div>
      <p className="mt-3 font-display text-[22px] leading-none text-ink">{site.name}</p>
      <p className="mt-2 text-[12px] font-extrabold tracking-[0.14em] text-blue">{m.badgeNote}</p>
    </div>
  )
}

function QrCard({ m }: { m: (typeof content)['en']['mockup'] }) {
  return (
    <div className="paper-card w-[220px] rotate-2 px-5 pb-5 pt-6 text-center">
      <span className="mx-auto mb-3 block h-3 w-3 rounded-full border-2 border-ink bg-blue" />
      <p className="text-[12px] font-extrabold tracking-[0.16em] text-ink/60">{m.scan}</p>
      <a href={site.workUrl} target="_blank" rel="noreferrer" className="mt-2 block overflow-hidden rounded-[4px] bg-white">
        <img src={qrUrl} alt="QR code to my work on Google Drive" width={360} height={360} className="aspect-square w-full" loading="lazy" />
      </a>
      <p className="mt-3 text-[11px] font-extrabold tracking-[0.12em] text-ink/70">{m.scanNote}</p>
    </div>
  )
}

function ResumeTag({ m }: { m: (typeof content)['en']['mockup'] }) {
  return (
    <div className="paper-card flex h-[300px] w-[104px] -rotate-3 items-center justify-center bg-cream px-4 py-4">
      <p
        className="text-[12px] font-extrabold leading-tight tracking-[0.1em] text-red-ink"
        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
      >
        {m.resumeBig} <span className="text-ink/55">· {m.resumeSmall}</span>
      </p>
    </div>
  )
}

function ContactCard({ m, lang }: { m: (typeof content)['en']['mockup']; lang: Lang }) {
  return (
    <div id="contact" className="relative scroll-mt-24">
      <div className="pointer-events-none absolute bottom-6 left-6 hidden xl:block">
        <img
          src="images/avatars/05.png"
          alt=""
          aria-hidden
          className="w-[150px] -rotate-6 drop-shadow-[4px_4px_0_rgba(92,4,4,0.45)]"
        />
      </div>
      <div className="pointer-events-none absolute right-10 top-10 hidden xl:block">
        <img
          src="images/avatars/06.png"
          alt=""
          aria-hidden
          className="w-[130px] rotate-6 drop-shadow-[4px_4px_0_rgba(92,4,4,0.45)]"
        />
      </div>
      <div className="mx-auto max-w-[760px]">
        <div className="lined-paper rotate-[-0.6deg] rounded-[6px] px-6 py-7 text-ink shadow-[8px_8px_0_rgba(92,4,4,0.4)] sm:px-10 sm:py-9">
          <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-[clamp(40px,6vw,68px)] leading-none text-ink">{m.contact}</h2>
              <div className="flex flex-wrap gap-3">
                <Magnetic strength={0.18}>
                  <a href={site.emailUrl} className={cx(buttonMotion, 'bg-lime text-ink hover:bg-[#ffc35f]')}>
                    <Mail className="size-4" /> {m.gmail} <ArrowUpRight className={arrowMotion} />
                  </a>
                </Magnetic>
                <Magnetic strength={0.18}>
                  <a
                    href={`https://wa.me/${site.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className={cx(buttonMotion, 'bg-leaf text-paper hover:bg-[#16ad73]')}
                  >
                    <MessageCircle className="size-4" /> WhatsApp <ArrowUpRight className={arrowMotion} />
                  </a>
                </Magnetic>
                <Magnetic strength={0.18}>
                  <button
                    type="button"
                    onClick={() => downloadResumeText(lang)}
                    className={cx(buttonMotion, 'bg-paper text-ink hover:bg-white')}
                  >
                    <FileText className="size-4" /> {lang === 'id' ? 'Unduh TXT' : 'Download TXT'}
                  </button>
                </Magnetic>
              </div>
            </div>
            <dl className="mt-6 grid gap-2 text-[15px] sm:text-[17px]">
              <div className="flex flex-wrap gap-x-3">
                <dt className="w-24 font-bold text-ink/60">{m.gmail}</dt>
                <dd>
                  <a href={site.emailUrl} className="break-all font-semibold underline decoration-blue decoration-2 underline-offset-4 hover:text-blue">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap gap-x-3">
                <dt className="w-24 font-bold text-ink/60">{m.instagram}</dt>
                <dd>
                  <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="font-semibold underline decoration-blue decoration-2 underline-offset-4 hover:text-blue">
                    @{site.instagram}
                  </a>
                </dd>
              </div>
            </dl>
            <p className="mt-6 max-w-[520px] text-pretty text-[13px] leading-relaxed text-ink/60">{m.contactNote}</p>
        </div>
      </div>
    </div>
  )
}
