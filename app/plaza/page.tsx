import { Metadata } from 'next'
import Link from 'next/link'
import Masonry from '@/app/components/justified-grid'
import { getFloor } from '@/app/lib/floors'

const title = 'The Plaza | Mox'
const description =
  'The Plaza is the ground floor of Mox SF — reception, event spaces, lounge areas, and kitchen.'
// Static copy of a Plaza photo for link previews: Airtable attachment URLs
// expire after a few hours, so they can't be used for og:image.
const shareImage = {
  url: '/images/plaza-share.jpg',
  width: 1200,
  height: 800,
  alt: 'An event in the Plaza at Mox SF',
}

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: 'https://moxsf.com/plaza',
    siteName: 'Mox SF',
    type: 'website',
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [shareImage.url],
  },
}

// Photos come from the "Floor 1" record in the Airtable Floors table (Images field),
// fetched fresh on every request, so updating Airtable updates this page.
export default async function PlazaPage() {
  const floor = await getFloor('1')
  const images = floor?.images ?? []

  const sizes: Record<string, [number, number]> = {}
  for (const img of images) {
    sizes[img.url] = [img.width || 1600, img.height || 1200]
  }

  return (
    <div className="min-h-screen bg-background-page dark:bg-background-page-dark text-text-primary dark:text-text-primary-dark">
      {/* Header */}
      <div className="relative py-16 sm:py-20 px-4 sm:px-6 text-center border-b border-gray-200 dark:border-gray-700">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5 dark:invert"
          style={{ backgroundImage: 'url(/images/mox_sketch.png)' }}
        />
        <div className="relative z-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-200 font-display mb-4">
            The Plaza
          </h1>
          {floor?.description && (
            <p className="text-lg text-text-secondary dark:text-text-secondary-dark max-w-2xl mx-auto whitespace-pre-line">
              {floor.description.trim()}
            </p>
          )}
        </div>
      </div>

      {/* Photos */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        {images.length > 0 ? (
          <Masonry images={images.map((img) => img.url)} sizes={sizes} />
        ) : (
          <p className="text-center text-text-secondary dark:text-text-secondary-dark">
            Photos coming soon.
          </p>
        )}

        <p className="mt-12 text-center text-text-secondary dark:text-text-secondary-dark">
          See all four floors on the{' '}
          <Link href="/floorplans#floor-1" className="underline hover:no-underline">
            floorplans page
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
