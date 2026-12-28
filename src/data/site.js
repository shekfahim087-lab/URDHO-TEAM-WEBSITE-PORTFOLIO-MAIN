// Public contact configuration. Values come from environment variables (.env).
// Empty values stay hidden on the website. Nothing is invented.
export const WHATSAPP = '8801407736765'
export const waLink = (text = 'Hello Team URDHO!') => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`

export const siteConfig = {
  whatsapp: waLink(),
  email: import.meta.env.VITE_CONTACT_EMAIL || 'urdho.team@gmail.com',
  facebook: import.meta.env.VITE_FACEBOOK_URL || 'https://www.facebook.com/Urdhoteam',
  linkedin: import.meta.env.VITE_LINKEDIN_URL || '',
  github: import.meta.env.VITE_GITHUB_URL || '',
}
export const navItems = ['home', 'about', 'team', 'projects', 'services', 'innovation', 'contact']
