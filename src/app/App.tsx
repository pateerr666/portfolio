import { useEffect, useState } from 'react'

import { Board } from './pages/Board'
import { Home } from './pages/Home'
import { Preloader } from './components/Preloader'
import type { Lang } from '../data/site'

const STORAGE_KEY = 'portfolio-lang'

function initialLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  const saved = window.localStorage.getItem(STORAGE_KEY)
  return saved === 'id' || saved === 'en' ? saved : 'en'
}

export function App() {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang
  }, [lang])


  // Print boards for export: /?board=poster and /?board=resume
  // Add &fit=1 to show the board scaled down in one screen for capture.
  const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams()
  const board = params.get('board')
  if (board === 'poster' || board === 'resume') {
    if (params.get('fit') === '1') {
      return (
        <div className="fixed left-0 top-[44px] h-[1920px] w-[1080px] origin-top-left scale-[0.44]">
          <Board kind={board} />
        </div>
      )
    }
    return (
      <div className="w-[1080px]">
        <Board kind={board} />
      </div>
    )
  }

  return (
    <>
      <Preloader />
      <Home lang={lang} onLangChange={setLang} />
    </>
  )
}
