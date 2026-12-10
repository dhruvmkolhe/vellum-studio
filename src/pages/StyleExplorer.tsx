import StyleGallery from '../components/StyleGallery'
import { styles } from '../data/styles'
import { useSeo } from '../lib/seo'
import { SITE_URL } from '../lib/site'

const breadcrumbs = [
  { name: 'Home', path: '/' },
  { name: 'Styles', path: '/styles' },
]

export default function StyleExplorer() {
  useSeo({
    title: 'All 50 styles',
    description:
      'Browse, search, and filter 50 fully implemented website design styles across 9 visual categories and 15 industries, each with a live interactive preview.',
    canonicalPath: '/styles',
    breadcrumbs,
    jsonLd: {
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/styles#collection`,
      name: 'All 50 Website Design Styles — The Design Playground',
      url: `${SITE_URL}/styles`,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: styles.length,
        itemListElement: styles.map((s, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: s.name,
          url: `${SITE_URL}${s.route}`,
        })),
      },
    },
  })

  return (
    <div className="pt-16 md:pt-20">
      <StyleGallery headingAs="h1" breadcrumbs={breadcrumbs} />
    </div>
  )
}

