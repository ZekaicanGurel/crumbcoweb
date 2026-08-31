export const siteNavigation = [
  { label: 'Ana Sayfa', href: '#top' },
  { label: 'Ürünler', href: '#signature' },
  { label: 'Hakkımızda', href: '#hakkimizda' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'İletişim', href: '#iletisim' },
] as const

export const siteFacts = {
  brandName: 'Crumb & Co.',
  descriptor: 'Patisserie & Cafe',
  location: 'Eyüp / İstanbul',
  address: 'Karadolap, Gülüm Sk. No:18/4, 34065 Eyüpsultan/İstanbul',
  phoneDisplay: '0542 295 02 28',
  phoneHref: 'tel:+905422950228',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Crumb+Co.+Patisserie+%26+Cafe+Ey%C3%BCpsultan',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Crumb%20Co.%20Patisserie%20%26%20Cafe%20Karadolap%20G%C3%BCl%C3%BCm%20Sk.%20No%3A18%2F4%20Ey%C3%BCpsultan&output=embed',
  delivery: 'İstanbul içi ücretli teslimat',
  payment: 'Kredi kartı ile ödeme',
} as const
