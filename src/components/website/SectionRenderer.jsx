'use client'

import HeroVideo from './sections/HeroVideo'
import SplitImageText from './sections/SplitImageText'
import Statistics from './sections/Statistics'
import ServicesGrid from './sections/ServicesGrid'
import ProjectShowcase from './sections/ProjectShowcase'
import Testimonials from './sections/Testimonials'
import CtaBanner from './sections/CtaBanner'
import ClientLogos from './sections/ClientLogos'
import IndiaMap from './sections/IndiaMap'

const sectionComponents = {
  hero_video: HeroVideo,
  hero_image: HeroVideo,
  split_image_text: SplitImageText,
  statistics: Statistics,
  services_grid: ServicesGrid,
  project_showcase: ProjectShowcase,
  testimonials: Testimonials,
  cta_banner: CtaBanner,
  client_logos: ClientLogos,
  india_map: IndiaMap,
}

export default function SectionRenderer({ sections = [], data = {} }) {
  return (
    <>
      {sections
        .filter(s => s.isEnabled)
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map(section => {
          const Component = sectionComponents[section.type]
          if (!Component) return null

          let config = {}
          try {
            config = JSON.parse(section.config)
          } catch {}

          const extraProps = {}
          if (section.type === 'services_grid') extraProps.services = data.services || []
          if (section.type === 'project_showcase') extraProps.projects = data.projects || []
          if (section.type === 'testimonials') extraProps.testimonials = data.testimonials || []
          if (section.type === 'client_logos') extraProps.clients = data.clients || []
          if (section.type === 'india_map') extraProps.locations = config.locations || data.locations || []

          return <Component key={section.id} config={config} {...extraProps} />
        })}
    </>
  )
}
