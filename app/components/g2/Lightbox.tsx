'use client'

import { useEffect, useState } from 'react'

const PHOTOS = 'main figure img,.photos img,.plaza-grid img,.g-photos img,#plaza-hero img'

/** Click a photo to see it large; click outside it or press Esc to close. */
export default function Lightbox() {
  const [photo, setPhoto] = useState<{ src: string; alt: string } | null>(null)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const img = (e.target as Element | null)?.closest?.<HTMLImageElement>(PHOTOS)
      if (!img || img.closest('.lb')) return
      e.preventDefault()
      const a = img.closest('a')
      const src =
        a && /\.(jpe?g|png|webp|gif)(\?|$)|airtableusercontent/i.test(a.href) ? a.href : img.currentSrc || img.src
      setPhoto({ src, alt: img.alt || '' })
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPhoto(null)
    }
    document.addEventListener('click', onClick)
    addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onClick)
      removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <div
      className={photo ? 'lb open' : 'lb'}
      role="dialog"
      aria-label="Photo"
      onClick={(e) => {
        if ((e.target as Element).tagName !== 'IMG') setPhoto(null)
      }}
    >
      <button type="button" aria-label="Close">
        ×
      </button>
      {photo && <img src={photo.src} alt={photo.alt} />}
    </div>
  )
}
