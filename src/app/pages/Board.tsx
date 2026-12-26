// Fixed 1080 x 1920 print boards that match the poster and resume mockup.
// Open the site with ?board=poster or ?board=resume to view or export them.

import { content, site, software } from '../../data/site'

const t = content.en
const m = t.mockup
const qrUrl = `https://quickchart.io/qr?text=${encodeURIComponent(site.workUrl)}&size=520&margin=1&dark=c60707`

const cardColors: Record<string, string> = {
  branding: '#F9B64A',
  social: '#F8568D',
  content: '#008FDC',
  ai: '#5528C2',
}

export function Board({ kind }: { kind: 'poster' | 'resume' }) {
  return kind === 'poster' ? <Poster /> : <Resume />
}

function Poster() {
  return (
    <div className="relative flex h-[1920px] w-[1080px] flex-col overflow-hidden bg-blue px-[64px] pb-[64px] pt-[56px] text-paper">
      <div className="flex justify-between text-[26px] font-medium text-sky">
        {t.meta.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <div className="mt-7">
        <div className="flex flex-col font-display text-[58px] leading-[0.94] text-paper">
          {t.headlineSmall.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
        <div className="mt-2 font-display text-[124px] leading-[0.82] text-lime">{t.headlineBig}</div>
      </div>

      <div className="mt-11 grid grid-cols-2 content-start gap-x-8 gap-y-12">
        {t.skills.map((s) => (
          <div key={s.no}>
            <div className="relative">
              <div className="relative h-[300px] overflow-hidden rounded-[8px] border-[3px] border-ink" style={{ background: cardColors[s.variant] }}>
                <span className={s.variant === 'branding' ? 'pixel-num-dark absolute right-4 top-1 text-[112px]' : 'pixel-num absolute right-4 top-1 text-[112px]'}>{s.no}</span>
              </div>
              <img
                src={s.avatar}
                alt=""
                className="pointer-events-none absolute inset-x-0 -top-[10%] mx-auto h-[110%] w-auto max-w-[110%] object-contain object-bottom drop-shadow-[6px_6px_0_rgba(92,4,4,0.45)]"
              />
            </div>
            <h2 className="mt-3 font-display text-[56px] leading-none text-sky">{s.title}</h2>
            <p className="mt-1.5 max-w-[450px] text-[25px] leading-snug text-sky/85">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-auto">
        <div className="-mx-[64px] bg-lime px-[64px] py-3 font-display text-[23px] text-ink">
          MULTIDISCIPLINARY CREATIVE · PHOTOGRAPHER · VIDEOGRAFER · CONTENT CREATOR
        </div>
        <p className="mt-5 font-display text-[122px] leading-[0.9] text-paper">Fathir Rahman</p>
        <p className="mt-3 text-[29px] font-medium text-sky">
          {site.email} · @{site.instagram}
        </p>
        <div className="mt-3 flex items-end justify-between gap-6">
          <div>
            <p className="font-display text-[98px] leading-none text-lime">pateer*</p>
            <p className="mt-4 text-[22px] text-sky">Creative portfolio 2026 — Indonesia</p>
          </div>
          <img src="/images/avatars/04.png" alt="" className="w-[190px] -rotate-3 drop-shadow-[6px_6px_0_rgba(92,4,4,0.45)]" />
        </div>
      </div>
    </div>
  )
}

function Resume() {
  return (
    <div className="blueprint relative h-[1920px] w-[1080px] overflow-hidden text-ink">
      {/* Clipboard tab */}
      <div className="absolute left-[275px] top-[206px] z-10 flex h-[70px] w-[310px] -rotate-2 items-center justify-center rounded-[14px] border-2 border-ink/25 bg-leaf font-display text-[34px] text-paper shadow-[0_6px_0_rgba(92,4,4,0.4)]">
        {m.clip}
      </div>

      {/* Intro paper */}
      <div className="paper-card absolute left-[90px] top-[266px] w-[650px] rotate-[-1deg] px-10 py-9">
        <p className="text-[19px] text-ink/55">{m.hello}</p>
        <p className="mt-1 font-display text-[58px] leading-none text-ink">{site.name}</p>
        <p className="mt-1 text-[19px] font-bold text-blue">{m.role}</p>
        <div className="mt-4 border-t-2 border-ink/15 pt-4">
          <p className="font-display text-[27px] leading-tight text-ink">{m.bioLead}</p>
          <p className="mt-3 text-[19px] leading-relaxed text-ink/75">{m.bio}</p>
        </div>
      </div>

      {/* ID badge */}
      <div className="paper-card absolute left-[800px] top-[270px] w-[230px] rotate-3 px-4 pb-5 pt-6 text-center">
        <div className="mx-auto mb-2 h-2.5 w-24 rounded-full bg-ink/20" />
        <p className="text-[10px] font-extrabold tracking-[0.1em] text-blue">{m.badgeRole}</p>
        <div className="mt-2 overflow-hidden rounded-[6px] bg-blue">
          <img src={site.photo} alt={site.name} className="aspect-[4/4.2] w-full object-cover object-[50%_28%]" />
        </div>
        <p className="mt-2 font-display text-[22px] leading-none text-ink">{site.name}</p>
        <p className="mt-1.5 text-[11px] font-extrabold tracking-[0.12em] text-blue">{m.badgeNote}</p>
      </div>

      {/* Avatar ornaments: mixed sizes in the free corners and gaps */}
      <img src="/images/avatars/01.png" alt="" className="pointer-events-none absolute left-[22px] top-[88px] w-[150px] -rotate-[8deg] drop-shadow-[6px_6px_0_rgba(92,4,4,0.45)]" />
      <img src="/images/avatars/04.png" alt="" className="pointer-events-none absolute left-[884px] top-[60px] w-[136px] rotate-6 drop-shadow-[6px_6px_0_rgba(92,4,4,0.45)]" />
      <img src="/images/avatars/02.png" alt="" className="pointer-events-none absolute left-[855px] top-[640px] w-[200px] rotate-6 drop-shadow-[6px_6px_0_rgba(92,4,4,0.45)]" />
      <img src="/images/avatars/05.png" alt="" className="pointer-events-none absolute left-[470px] top-[750px] w-[140px] rotate-[5deg] drop-shadow-[6px_6px_0_rgba(92,4,4,0.45)]" />
      <img src="/images/avatars/03.png" alt="" className="pointer-events-none absolute left-[935px] top-[1060px] w-[120px] -rotate-6 drop-shadow-[6px_6px_0_rgba(92,4,4,0.45)]" />
      <img src="/images/avatars/06.png" alt="" className="pointer-events-none absolute left-[560px] top-[1150px] w-[130px] rotate-6 drop-shadow-[6px_6px_0_rgba(92,4,4,0.45)]" />
      <img src="/images/avatars/07.png" alt="" className="pointer-events-none absolute left-[865px] top-[1250px] w-[200px] -rotate-3 drop-shadow-[6px_6px_0_rgba(92,4,4,0.45)]" />
      <img src="/images/avatars/08.png" alt="" className="pointer-events-none absolute left-[940px] top-[1760px] w-[120px] rotate-6 drop-shadow-[6px_6px_0_rgba(92,4,4,0.45)]" />

      {/* QR card */}
      <div className="paper-card absolute left-[90px] top-[850px] w-[300px] rotate-2 px-5 pb-5 pt-6 text-center">
        <span className="mx-auto mb-2 block size-3 rounded-full border-2 border-ink bg-blue" />
        <p className="text-[17px] font-extrabold tracking-[0.16em] text-ink/60">{m.scan}</p>
        <img src={qrUrl} alt="QR code to my work on Google Drive" className="mt-3 w-full rounded-[4px] bg-white" />
        <p className="mt-3 text-[12px] font-extrabold tracking-[0.1em] text-ink/70">{m.scanNote}</p>
        <p className="mt-1.5 text-[15px] font-bold text-blue">@{site.instagram}</p>
      </div>

      {/* Resume tag */}
      <div className="absolute left-[455px] top-[900px] w-[480px] -rotate-3 rounded-[6px] bg-cream px-6 py-5 shadow-[8px_8px_0_rgba(92,4,4,0.4)]">
        <p className="font-display text-[36px] leading-none text-red-ink">RESUME {m.resumeBig}</p>
        <p className="mt-2 text-[13px] font-extrabold tracking-[0.1em] text-ink/55">{m.resumeSmall}</p>
      </div>

      {/* Softwares */}
      <div className="absolute left-[90px] top-[1300px] w-[340px] -rotate-2 bg-paper px-5 py-3 font-display text-[32px] text-blue shadow-[5px_5px_0_rgba(92,4,4,0.4)]">
        {m.software}
      </div>
      <ul className="absolute left-[90px] top-[1452px] flex w-[900px] flex-wrap gap-[14px]">
        {software.map((s) => (
          <li
            key={s.name}
            className="grid h-[66px] w-[84px] place-items-center rounded-[10px] border-2 border-ink shadow-[3px_3px_0_rgba(92,4,4,0.45)]"
            style={{ background: s.color }}
          >
            <img src={s.logo} alt={s.name} title={s.name} className="h-8 w-8 object-contain" />
          </li>
        ))}
      </ul>

      {/* Contact */}
      <div className="lined-paper absolute left-[90px] top-[1560px] w-[900px] rounded-[6px] px-10 py-8 text-ink shadow-[8px_8px_0_rgba(92,4,4,0.4)]">
        <p className="font-display text-[52px] leading-none text-ink">{m.contact}</p>
        <div className="mt-5 grid gap-2 text-[22px]">
          <p className="flex gap-4">
            <span className="w-28 font-bold text-ink/60">{m.gmail}</span>
            <span className="font-semibold">{site.email}</span>
          </p>
          <p className="flex gap-4">
            <span className="w-28 font-bold text-ink/60">{m.instagram}</span>
            <span className="font-semibold">@{site.instagram}</span>
          </p>
        </div>
        <p className="mt-4 text-[15px] text-ink/60">{m.contactNote}</p>
      </div>
    </div>
  )
}
