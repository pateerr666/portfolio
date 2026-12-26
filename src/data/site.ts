// All portfolio data lives here. Both languages read from the same shape.

export type Lang = 'en' | 'id'
export type SkillVariant = 'branding' | 'social' | 'content' | 'ai'
export interface Skill {
  no: string
  variant: SkillVariant
  title: string
  desc: string
  avatar: string
}

export const site = {
  name: 'Fathir Rahman',
  nick: 'pateer',
  studio: 'Pateer Studio',
  year: '2026',
  email: 'fathirrahman1805@gmail.com',
  instagram: 'pateerr.jpg',
  instagramUrl: 'https://instagram.com/pateerr.jpg',
  emailUrl: 'mailto:fathirrahman1805@gmail.com',
  whatsapp: '6281999862100',
  // QR code target: portfolio folder on Google Drive.
  workUrl: 'https://drive.google.com/drive/folders/1xdL8eWEf61cOzcr8S1PN7McM-Gr4SUlZ?usp=sharing',
  // ID card photo. When empty, the site shows the illustrated character instead.
  photo: '/images/fathir-photo.jpg',
}

export const software = [
  { name: 'CapCut', logo: '/images/software/capcut.png', color: '#0E1630' },
  { name: 'Canva', logo: '/images/software/canva.png', color: '#008FDC' },
  { name: 'Affinity', logo: '/images/software/affinity.png', color: '#F8568D' },
  { name: 'Lightroom', logo: '/images/software/lightroom.png', color: '#1C3E8F' },
  { name: 'ChatGPT', logo: '/images/software/chatgpt.png', color: '#139A65' },
  { name: 'Codex', logo: '/images/software/codex.png', color: '#5528C2' },
  { name: 'Claude', logo: '/images/software/claude.png', color: '#EF4C39' },
  { name: 'Freebuff', logo: '/images/software/freebuff.png', color: '#F9B64A' },
]

export const palette = [
  { name: 'Amber', hex: '#F9B64A' },
  { name: 'Pink', hex: '#F8568D' },
  { name: 'Red', hex: '#EF4C39' },
  { name: 'Purple', hex: '#5528C2' },
  { name: 'Green', hex: '#139A65' },
  { name: 'Cyan', hex: '#008FDC' },
  { name: 'Deep Red', hex: '#C60707' },
  { name: 'Deep Shade', hex: '#900505' },
  { name: 'Ink', hex: '#0E1630' },
  { name: 'Paper', hex: '#F4F1E7' },
]

type Copy = {
  nav: { skills: string; about: string; contact: string }
  meta: string[]
  headlineSmall: string[]
  headlineBig: string
  skills: Skill[]
  roles: string[]
  mockup: {
    badgeRole: string
    badgeNote: string
    clip: string
    hello: string
    role: string
    bioLead: string
    bio: string
    resumeBig: string
    resumeSmall: string
    scan: string
    scanNote: string
    software: string
    contact: string
    contactNote: string
    gmail: string
    instagram: string
  }
  footer: string
}

const en: Copy = {
  nav: { skills: 'Skills', about: 'About', contact: 'Contact' },
  meta: ['Multidisciplinary Creative', '2026'],
  headlineSmall: ['Multidisciplinary'],
  headlineBig: 'Creative',
  skills: [
    { no: '01', variant: 'branding', avatar: '/images/avatars/05.png', title: 'Branding', desc: 'Build a strong visual identity that reflects your values and personality.' },
    { no: '02', variant: 'social', avatar: '/images/avatars/06.png', title: 'Social Media', desc: 'Grow an audience with one clear voice and content people want to share.' },
    { no: '03', variant: 'content', avatar: '/images/avatars/03.png', title: 'Creative Content', desc: 'Photos, videos and stories that capture attention and make your message relatable.' },
    { no: '04', variant: 'ai', avatar: '/images/avatars/08.png', title: 'AI Prompt', desc: 'Turn rough ideas into finished work faster with AI tools and sharp prompting.' },
  ] as Skill[],
  roles: [
    'Multidisciplinary Creative',
    'Photographer',
    'Videographer',
    'Social Media Specialist',
    'Event Director',
    'Content Creator',
    'AI Prompt Engineer',
  ],
  mockup: {
    badgeRole: 'MULTIDISCIPLINARY CREATIVE',
    badgeNote: 'IS HERE BUDDY!',
    clip: 'PORTOFOLIO.',
    hello: "Hello I'm",
    role: 'Multidisciplinary Creative',
    bioLead: 'I love editing existing things and creating new!',
    bio: 'A creative mind in visual identity, branding, photography, video and digital media. I turn rough ideas into clean, impactful visuals — from brand systems and social content to events and AI-assisted workflows.',
    resumeBig: '2026 — NOW',
    resumeSmall: 'MY CREATIVE JOURNEY JUST BEGAN',
    scan: 'SCAN IT',
    scanNote: 'TO SEE MY RECENT WORK',
    software: 'THE SOFTWARES',
    contact: 'Contact*',
    contactNote: '*Better than the contact list above. That one is not me. Say hello here instead.',
    gmail: 'Gmail',
    instagram: 'Instagram',
  },
  footer: 'Portfolio of Fathir Rahman',
}

const id: Copy = {
  nav: { skills: 'Skill', about: 'Tentang', contact: 'Kontak' },
  meta: ['Multidisciplinary Creative', '2026'],
  headlineSmall: ['Multidisciplinary'],
  headlineBig: 'Creative',
  skills: [
    { no: '01', variant: 'branding', avatar: '/images/avatars/05.png', title: 'Branding', desc: 'Bangun visual identity yang kuat dan mencerminkan nilai serta karakter kamu.' },
    { no: '02', variant: 'social', avatar: '/images/avatars/06.png', title: 'Social Media', desc: 'Kembangkan audiens dengan satu suara yang jelas dan konten yang menarik untuk dibagikan.' },
    { no: '03', variant: 'content', avatar: '/images/avatars/03.png', title: 'Creative Content', desc: 'Foto, video, dan cerita yang menarik perhatian dan mudah dipahami audiens.' },
    { no: '04', variant: 'ai', avatar: '/images/avatars/08.png', title: 'AI Prompt', desc: 'Ubah ide kasar menjadi hasil siap pakai dengan alat AI dan prompt yang tepat.' },
  ] as Skill[],
  roles: [
    'Multidisciplinary Creative',
    'Photographer',
    'Videographer',
    'Social Media Specialist',
    'Event Director',
    'Content Creator',
    'AI Prompt Engineer',
  ],
  mockup: {
    badgeRole: 'MULTIDISCIPLINARY CREATIVE',
    badgeNote: 'SIAP MEMBANTU!',
    clip: 'PORTOFOLIO.',
    hello: 'Halo, saya',
    role: 'Multidisciplinary Creative',
    bioLead: 'Saya suka mengedit yang sudah ada dan membuat hal baru!',
    bio: 'Kreator di bidang visual identity, branding, fotografi, video, dan digital media. Saya mengubah ide kasar menjadi karya visual yang bersih dan berdampak — dari brand system dan social content hingga event dan AI-assisted workflow.',
    resumeBig: '2026 — SEKARANG',
    resumeSmall: 'PERJALANAN KREATIF BARU DIMULAI',
    scan: 'SCAN',
    scanNote: 'UNTUK LIHAT KARYA TERBARU SAYA',
    software: 'SOFTWARE',
    contact: 'Kontak*',
    contactNote: '*Lebih ramah dari daftar kontak di atas. Yang itu bukan saya. Sapa saya di sini.',
    gmail: 'Gmail',
    instagram: 'Instagram',
  },
  footer: 'Portofolio Fathir Rahman',
}

export const content = { en, id }
export type { Copy }
