const POPULAR_FONTS = [
  'Host Grotesk', 'Manrope', 'Inter', 'Poppins', 'Roboto', 'Open Sans',
  'Lato', 'Montserrat', 'Raleway', 'Nunito', 'Work Sans', 'DM Sans',
  'Plus Jakarta Sans', 'Outfit', 'Sora', 'Space Grotesk', 'Albert Sans',
  'Urbanist', 'Figtree', 'Geist',
  'Playfair Display', 'Merriweather', 'Lora', 'Cormorant Garamond',
  'Libre Baskerville', 'Source Serif 4', 'DM Serif Display',
  'Josefin Sans', 'Oswald', 'Archivo', 'Barlow', 'Rubik',
  'Noto Sans', 'IBM Plex Sans', 'Red Hat Display', 'General Sans'
]

export function getGoogleFontsUrl(theme) {
  if (!theme?.typography) return null
  const fonts = new Set()
  const { headingFont, bodyFont, navFont } = theme.typography
  if (headingFont) fonts.add(headingFont)
  if (bodyFont) fonts.add(bodyFont)
  if (navFont) fonts.add(navFont)

  if (fonts.size === 0) return null

  const families = [...fonts]
    .map(f => `family=${f.replace(/ /g, '+')}:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700`)
    .join('&')

  return `https://fonts.googleapis.com/css2?${families}&display=swap`
}

export { POPULAR_FONTS }
