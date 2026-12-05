'use client'

import { useState, useEffect, memo, useMemo } from 'react'
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps'
import { HardHat } from 'lucide-react'
import { motion, viewport, fadeUp, slideFromLeft, slideFromRight, staggerContainer, blurIn } from '@/lib/motion'

const GEO_URL = '/data/world-110m.json'

const CITY_COORDS = {
  'Delhi NCR': [77.1025, 28.7041],
  'Mumbai': [72.8777, 19.0760],
  'Bangalore': [77.5946, 12.9716],
  'Chennai': [80.2707, 13.0827],
  'Hyderabad': [78.4867, 17.3850],
  'Kolkata': [88.3639, 22.5726],
  'Pune': [73.8567, 18.5204],
  'Ahmedabad': [72.5714, 23.0225],
  'Jaipur': [75.7873, 26.9124],
  'Lucknow': [80.9462, 26.8467],
  'Chandigarh': [76.7794, 30.7333],
  'Bhopal': [77.4126, 23.2599],
  'Nagpur': [79.0882, 21.1458],
  'Indore': [75.8577, 22.7196],
  'Surat': [72.8311, 21.1702],
  'Kochi': [76.2673, 9.9312],
  'Coimbatore': [76.9558, 11.0168],
  'Dehradun': [78.0322, 30.3165],
  'Patna': [85.1376, 25.6093],
  'Guwahati': [91.7362, 26.1445],
  'Bhubaneswar': [85.8245, 20.2961],
  'Ranchi': [85.3096, 23.3441],
  'Raipur': [81.6296, 21.2514],
  'Visakhapatnam': [83.2185, 17.6868],
  'Thiruvananthapuram': [76.9366, 8.5241],
  'Noida': [77.3910, 28.5355],
  'Gurugram': [77.0266, 28.4595],
  'Howrah': [88.2636, 22.5958],
  'Uluberia': [88.1073, 22.4710],
  'Panchla': [88.0786, 22.5283],
  'Dhulagarh': [88.0892, 22.5500],
  'Jhargram': [86.9842, 22.4544],
  'Kharagpur': [87.3119, 22.3460],
  'Mejia': [87.1200, 23.5300],
  'Bankura': [87.0724, 23.2328],
  'Shillong': [91.8933, 25.5788],
  'Meghalaya': [91.8933, 25.5788],
  'Kurnool': [78.0373, 15.8281],
}

const DEFAULT_LOCATIONS = [
  { name: 'Uluberia', projects: 1 },
  { name: 'Panchla', projects: 1 },
  { name: 'Jhargram', projects: 1 },
  { name: 'Kharagpur', projects: 1 },
  { name: 'Mejia', projects: 1 },
  { name: 'Meghalaya', projects: 1 },
  { name: 'Kurnool', projects: 1 },
  { name: 'Dhulagarh', projects: 1 },
]

const INDIA_ID = '356'
const NEIGHBOR_IDS = ['586', '156', '524', '050', '104', '144', '064', '004']

const MapChart = memo(function MapChart({ locations, hoveredCity, setHoveredCity }) {
  return (
    <ComposableMap
      projection="geoMercator"
      projectionConfig={{ scale: 900, center: [82, 22] }}
      width={500}
      height={550}
      style={{ width: '100%', height: 'auto' }}
    >
      <Geographies geography={GEO_URL}>
        {({ geographies }) =>
          geographies.map(geo => {
            const id = geo.id
            const isIndia = id === INDIA_ID
            const isNeighbor = NEIGHBOR_IDS.includes(id)

            if (!isIndia && !isNeighbor) return null

            return (
              <Geography
                key={geo.rsmKey || geo.id}
                geography={geo}
                fill={isIndia ? 'var(--color-accent, #ED8B00)' : '#E8E8E8'}
                stroke={isIndia ? 'var(--color-background, #fff)' : '#D4D4D4'}
                strokeWidth={isIndia ? 0.8 : 0.3}
                style={{
                  default: { outline: 'none' },
                  hover: { outline: 'none', fill: isIndia ? 'var(--color-accent, #ED8B00)' : '#E0E0E0' },
                  pressed: { outline: 'none' },
                }}
              />
            )
          })
        }
      </Geographies>

      {locations.map(loc => {
        const coords = CITY_COORDS[loc.name]
        if (!coords) return null
        const isHovered = hoveredCity === loc.name

        return (
          <Marker
            key={loc.name}
            coordinates={coords}
            onMouseEnter={() => setHoveredCity(loc.name)}
            onMouseLeave={() => setHoveredCity(null)}
          >
            <circle r={isHovered ? 7 : 4} fill="var(--color-primary, #022C42)" stroke="#fff" strokeWidth={2} style={{ cursor: 'pointer', transition: 'r 0.2s' }} />
            <text
              textAnchor="middle"
              y={-12}
              style={{
                fontFamily: 'var(--font-body, sans-serif)',
                fontSize: 10,
                fontWeight: 500,
                fill: 'var(--color-primary, #022C42)',
                opacity: isHovered ? 1 : 0,
                transition: 'opacity 0.2s',
              }}
            >
              {loc.name}
            </text>
          </Marker>
        )
      })}
    </ComposableMap>
  )
})

export default function IndiaMap({ config = {}, locations = [] }) {
  const [hoveredCity, setHoveredCity] = useState(null)
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  const {
    heading = 'Our Presence Across India',
    description = 'Delivering infrastructure projects that drive regional development across the nation.'
  } = config

  const displayLocations = useMemo(() => {
    if (locations.length > 0) return locations
    return DEFAULT_LOCATIONS
  }, [locations])

  return (
    <section className="relative py-[var(--section-spacing,100px)] overflow-hidden" style={{ background: 'var(--color-surface, #F5F5F5)' }}>
      <div className="relative z-10 mx-auto max-w-[var(--container-width,1280px)] px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          variants={blurIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <h2 className="text-3xl lg:text-[2.75rem] leading-tight mb-4" style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 'var(--font-weight-heading, 500)',
            color: 'var(--color-heading-text, #212529)'
          }}>
            {heading}
          </h2>
          <p className="text-base max-w-xl mx-auto leading-relaxed" style={{ color: 'var(--color-muted-text, #6B7280)', fontFamily: 'var(--font-body)' }}>
            {description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          <motion.div
            className="lg:col-span-3 relative"
            variants={slideFromLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            {mounted && (
              <MapChart
                locations={displayLocations}
                hoveredCity={hoveredCity}
                setHoveredCity={setHoveredCity}
              />
            )}
          </motion.div>

          <motion.div
            className="lg:col-span-2"
            variants={slideFromRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <div className="text-xs font-medium tracking-wide mb-4" style={{ color: 'var(--color-muted-text, #6B7280)' }}>
              {displayLocations.length} Active Locations
            </div>

            <motion.div
              className="border overflow-hidden"
              style={{ borderColor: 'var(--color-border, #E5E7EB)', borderRadius: 'var(--radius-base, 4px)', background: 'var(--color-background, #fff)' }}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
            >
              {displayLocations.map((loc, i) => (
                <motion.div
                  key={loc.name}
                  variants={fadeUp}
                  custom={i}
                  className="flex items-center gap-3 px-5 py-4 transition-colors duration-200"
                  style={{
                    borderBottom: i < displayLocations.length - 1 ? '1px solid var(--color-border, #E5E7EB)' : 'none',
                    backgroundColor: hoveredCity === loc.name ? 'color-mix(in srgb, var(--color-accent, #ED8B00) 6%, var(--color-background, #fff))' : 'transparent'
                  }}
                  onMouseEnter={() => setHoveredCity(loc.name)}
                  onMouseLeave={() => setHoveredCity(null)}
                >
                  <div className="w-8 h-8 shrink-0 flex items-center justify-center rounded" style={{ background: 'color-mix(in srgb, var(--color-accent, #ED8B00) 10%, transparent)' }}>
                    <HardHat className="w-4 h-4" style={{ color: 'var(--color-accent, #ED8B00)' }} />
                  </div>
                  <div className="flex-1">
                    <span className="text-sm font-medium" style={{ color: 'var(--color-heading-text, #212529)', fontFamily: 'var(--font-heading)' }}>
                      {loc.name}
                    </span>
                  </div>
                  {loc.projects && (
                    <span className="text-xs tabular-nums px-2.5 py-1 rounded-full font-medium" style={{
                      color: 'var(--color-accent, #ED8B00)',
                      background: 'color-mix(in srgb, var(--color-accent, #ED8B00) 8%, transparent)'
                    }}>
                      {loc.projects} projects
                    </span>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
