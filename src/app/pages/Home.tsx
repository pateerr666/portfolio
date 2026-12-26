import { motion } from 'motion/react'
import { ArrowUpRight, Mail, MessageCircle, Printer } from 'lucide-react'
import type { ReactNode } from 'react'

import { content, site, software, type Lang } from '../../data/site'
import { Character } from '../components/Character'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const
const qrUrl = `https://quickchart.io/qr?text=${encodeURIComponent(site.workUrl)}&size=360&margin=1&dark=c60707`

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export function Home({ lang, onLangChange }: { lang: Lang; onLangChange: (lang: Lang) => void }) {
  const t = content[lang]
  const m = t.mockup

  return (
    <div id="top">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-lime focus:px-3 focus:py-2 focus:text-[14px] focus:font-bold focus:text-ink">
        Skip to content
      </a>
      <Header t={t} lang={lang} onLangChange={onLangChange} />

      {/* Poster hero */}
      <section id="main" className="relative overflow-hidden bg-blue">
        <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-10">
          <div className="flex justify-between gap-4 text-[13px] font-medium text-sky sm:text-[15px]">
            {t.meta.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <h1 className="mt-6">
            <span className="flex flex-wrap items-end gap-x-5 gap-y-2 sm:gap-x-8">
              <span className="flex flex-col pb-2 font-display text-[clamp(26px,4vw,48px)] leading-[0.92] text-paper">
                {t.headlineSmall.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </span>
              <span className="font-display text-[clamp(56px,12vw,168px)] leading-[0.82] text-lime">{t.headlineBig}</span>
            </span>
          </h1>

          <div id="skills" className="mt-12 grid scroll-mt-20 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-12">
            {t.skills.map((skill, i) => (
              <Reveal key={skill.no} delay={(i % 2) * 0.1} className={cx(i % 2 === 1 && 'md:mt-14')}>
                <SkillCard no={skill.no} variant={skill.variant} avatar={skill.avatar} title={skill.title} desc={skill.desc} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Roles marquee */}
      <div className="overflow-hidden border-y-[3px] border-ink bg-lime py-3" aria-hidden>
        <ul className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap font-display text-[22px] text-ink sm:text-[28px]">
          {[...t.roles, ...t.roles].map((role, i) => (
            <li key={i} className="flex items-center gap-8">
              {role}
              <span className="text-purple">✦</span>
            </li>
          ))}
        </ul>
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
                    src="/images/avatars/04.png"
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
            <Reveal delay={0.1} className="lg:col-span-4">
              <div className="relative flex justify-center lg:justify-start lg:pl-4">
                <BadgeCard m={m} />
                <img
                  src="/images/avatars/03.png"
                  alt=""
                  aria-hidden
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none absolute bottom-4 right-0 hidden w-[100px] rotate-6 drop-shadow-[4px_4px_0_rgba(92,4,4,0.45)] xl:block"
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
            {/* QR + resume tag */}
            <Reveal className="lg:col-span-6">
              <div className="flex flex-wrap items-center justify-center gap-8 sm:justify-start">
                <QrCard m={m} />
                <ResumeTag m={m} />
                <img
                  src="/images/avatars/02.png"
                  alt=""
                  aria-hidden
                  loading="lazy"
                  decoding="async"
                  className="hidden w-[170px] -rotate-6 drop-shadow-[4px_4px_0_rgba(92,4,4,0.45)] sm:block"
                />
              </div>
            </Reveal>

            {/* Software */}
            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="text-center lg:text-left">
                <p className="-rotate-2 inline-block bg-paper px-5 py-2 font-display text-[24px] text-blue shadow-[5px_5px_0_rgba(92,4,4,0.4)] sm:text-[28px]">
                  {m.software}
                </p>
                <ul className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
                  {software.map((s) => (
                    <li
                      key={s.name}
                      className="grid size-12 place-items-center rounded-[10px] border-2 border-ink shadow-[3px_3px_0_rgba(92,4,4,0.45)]"
                      style={{ background: s.color }}
                    >
                      <img src={s.logo} alt={s.name} title={s.name} className="h-6 w-6 object-contain" />
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Work */}
          <Reveal className="mt-14">
            <div className="mx-auto max-w-[760px] text-center">
              <a
                href={site.workUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border-[3px] border-ink bg-lime px-5 text-[14px] font-extrabold text-ink shadow-[4px_4px_0_rgba(92,4,4,0.45)] transition-transform hover:-translate-y-0.5"
              >
                {lang === 'id' ? 'Lihat karya terbaru' : 'See my latest work'}
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </Reveal>

          {/* Contact */}
          <Reveal className="mt-14">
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

function Header({ t, lang, onLangChange }: { t: (typeof content)['en']; lang: Lang; onLangChange: (lang: Lang) => void }) {
  const langs: Lang[] = ['en', 'id']
  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-ink/25 bg-blue/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-display text-[24px] text-lime">
          {site.nick}*
        </a>
        <nav className="flex items-center gap-5 text-[14px] font-medium sm:gap-7">
          <a href="#skills" className="hidden transition-colors hover:text-lime sm:inline">
            {t.nav.skills}
          </a>
          <a href="#about" className="hidden transition-colors hover:text-lime sm:inline">
            {t.nav.about}
          </a>
          <a href="#contact" className="transition-colors hover:text-lime">
            {t.nav.contact}
          </a>
          <div className="flex rounded-full border-2 border-paper/30 p-0.5 text-[12px] font-extrabold" role="group" aria-label="Language">
            {langs.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onLangChange(code)}
                aria-pressed={lang === code}
                className={cx(
                  'rounded-full px-2.5 py-1 uppercase transition-colors',
                  lang === code ? 'bg-lime text-ink' : 'text-sky hover:text-paper',
                )}
              >
                {code}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  )
}

const cardColors: Record<string, string> = {
  branding: '#F9B64A',
  social: '#F8568D',
  content: '#008FDC',
  ai: '#5528C2',
}

function SkillCard({ no, variant, avatar, title, desc }: { no: string; variant: string; avatar: string; title: string; desc: string }) {
  return (
    <article className="group">
      <div className="relative">
        <div className="relative aspect-square overflow-hidden rounded-[8px] border-[3px] border-ink sm:aspect-[5/4]" style={{ background: cardColors[variant] }}>
          <span className={cx('absolute right-3 top-1 text-[76px] sm:text-[108px]', variant === 'branding' ? 'pixel-num-dark' : 'pixel-num')}>{no}</span>
        </div>
        <img
          src={avatar}
          alt=""
          aria-hidden
          style={{ transform: 'translateX(-50%)' }}
          className="pointer-events-none absolute bottom-0 left-1/2 h-[108%] w-auto max-w-[108%] object-contain object-bottom drop-shadow-[4px_4px_0_rgba(92,4,4,0.45)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>
      <h2 className="mt-4 font-display text-[clamp(34px,4.4vw,56px)] text-sky">{title}</h2>
      <p className="mt-2 max-w-[400px] text-pretty text-[15px] leading-snug text-sky/85 sm:text-[17px]">{desc}</p>
    </article>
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
      <img
        src="/images/avatars/05.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute bottom-6 left-6 hidden w-[150px] -rotate-6 drop-shadow-[4px_4px_0_rgba(92,4,4,0.45)] xl:block"
      />
      <img
        src="/images/avatars/06.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute right-10 top-10 hidden w-[130px] rotate-6 drop-shadow-[4px_4px_0_rgba(92,4,4,0.45)] xl:block"
      />
      <div className="lined-paper mx-auto max-w-[760px] rotate-[-0.6deg] rounded-[6px] px-6 py-7 text-ink shadow-[8px_8px_0_rgba(92,4,4,0.4)] sm:px-10 sm:py-9">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[clamp(40px,6vw,68px)] leading-none text-ink">{m.contact}</h2>
          <div className="flex flex-wrap gap-3">
            <a href={site.emailUrl} className="inline-flex h-11 items-center gap-2 rounded-full border-[3px] border-ink bg-lime px-5 text-[14px] font-extrabold text-ink shadow-[4px_4px_0_rgba(92,4,4,0.45)] transition-transform hover:-translate-y-0.5">
              <Mail className="size-4" /> {m.gmail} <ArrowUpRight className="size-4" />
            </a>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full border-[3px] border-ink bg-leaf px-5 text-[14px] font-extrabold text-paper shadow-[4px_4px_0_rgba(92,4,4,0.45)] transition-transform hover:-translate-y-0.5">
              <MessageCircle className="size-4" /> WhatsApp <ArrowUpRight className="size-4" />
            </a>
            <button type="button" onClick={() => window.print()} className="inline-flex h-11 items-center gap-2 rounded-full border-[3px] border-ink bg-paper px-5 text-[14px] font-extrabold text-ink shadow-[4px_4px_0_rgba(92,4,4,0.45)] transition-transform hover:-translate-y-0.5">
              <Printer className="size-4" /> {lang === 'id' ? 'Unduh PDF' : 'Download PDF'}
            </button>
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
  )
}

