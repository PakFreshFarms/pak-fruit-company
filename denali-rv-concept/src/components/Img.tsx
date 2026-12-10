import type { ImgHTMLAttributes } from 'react'

// Images that also have a 1600px variant in /public/images
const LARGE = new Set([
  'double-twin', 'double-twin-alt', 'family-suite-bath', 'family-suite-bedroom', 'family-suite-kitchen',
  'family-suite-room', 'family-suite-twins', 'hero-rainbow', 'hero-rainbow-alt', 'mountain-suite-bedroom',
  'mountain-suite-bunks', 'mountain-suite-kitchen', 'mountain-suite-living', 'one-double', 'park-map',
  'room-bath', 'rv-picnic-trail', 'rv-row', 'rv-site-trees', 'trail-walk', 'two-double', 'two-singles',
  'wild-aurora', 'wild-bear', 'wild-fox', 'wild-hikers', 'wild-rafting', 'wild-valley',
])
const XL = new Set(['hero-rainbow', 'park-map'])

export function srcFor(name: string, size: 'sm' | 'lg' = 'lg') {
  if (size === 'lg' && LARGE.has(name)) return `/images/${name}-1600.webp`
  return `/images/${name}-800.webp`
}

export function srcSetFor(name: string) {
  const parts = [`/images/${name}-800.webp 800w`]
  if (LARGE.has(name)) parts.push(`/images/${name}-1600.webp 1600w`)
  if (XL.has(name)) parts.push(`/images/${name}-2400.webp 2400w`)
  return parts.join(', ')
}

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  name: string
  alt: string
  priority?: boolean
}

export function Img({ name, alt, priority, sizes = '100vw', className = '', ...rest }: Props) {
  return (
    <img
      src={srcFor(name, 'sm')}
      srcSet={srcSetFor(name)}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      className={className}
      {...rest}
    />
  )
}
