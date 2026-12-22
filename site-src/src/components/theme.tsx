import { useEffect, useState } from 'react'
import { MoonIcon, SunIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try { localStorage.setItem('kaab-theme', dark ? 'dark' : 'light') } catch { /* storage may be unavailable */ }
  }, [dark])
  return (
    <Button variant="ghost" size="icon" aria-label={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'} onClick={() => setDark((d) => !d)}>
      {dark ? <SunIcon /> : <MoonIcon />}
    </Button>
  )
}
