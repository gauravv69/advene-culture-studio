export const brand = {
  name: 'Advene Culture',
  tagline: 'Your story, strategically told.',
  intro: 'We offer creative services that elevate brands and leave a lasting impression by building everything, from branding to visuals, with purpose and passion.',
  about: 'Advene Culture is an independent creative and strategic agency shaping brands through branding, media, PR and digital innovation. From social media and public relations to website development and digital experiences, we turn ideas into impactful brand identities through strategy and creativity. Your story, strategically told.',
  founder: 'Founded by Adwaita Patil, a media strategist with a love for storytelling and digital culture.',
  instagram: 'https://www.instagram.com/adveneculture',
  whatsapp: 'https://wa.me/919923200206', // +91 assumed
}
// Add flyer / design images to public/flyers and list them here, e.g. { src: '/flyers/one.jpg', title: 'Diwali flyer' }
export const flyers: { src: string; title: string }[] = [
  { src: '/flyers/01.png', title: 'Flyer 01' },
  { src: '/flyers/36.jpeg', title: 'Flyer 36' },
  { src: '/flyers/51.jpeg', title: 'Flyer 51' },
  { src: '/flyers/94.jpeg', title: 'Flyer 94' },
  { src: '/flyers/mexico.jpg', title: 'Mexico' },
  { src: '/flyers/saffron_sunscreen.png', title: 'Saffron Sunscreen' },
]

export const resultsReviews: { src: string; title: string }[] = [
  { src: '/Results & Reviews/page-01.png', title: 'Result 01' },
  { src: '/Results & Reviews/page-02.png', title: 'Result 02' },
  { src: '/Results & Reviews/page-03.png', title: 'Result 03' },
  { src: '/Results & Reviews/page-04.png', title: 'Result 04' },
  { src: '/Results & Reviews/page-05.png', title: 'Result 05' },
  { src: '/Results & Reviews/page-06.png', title: 'Result 06' },
  { src: '/Results & Reviews/page-07.png', title: 'Result 07' },
  { src: '/Results & Reviews/page-08.png', title: 'Result 08' },
  { src: '/Results & Reviews/page-09.png', title: 'Result 09' },
  { src: '/Results & Reviews/page-10.png', title: 'Result 10' },
]

// Replace with real clients, then set sampleClients to false. Images can live in public/clients.
export const sampleClients = false
export const clients = Array.from({ length: 19 }, (_, idx) => {
  const n = idx + 1
  const both = n === 4 || n === 16
  return {
    name: `Client ${String(n).padStart(2, '0')}`,
    work: both ? 'Website & Social Media' : 'Social Media Management',
    detail: both ? 'Website development and social media management.' : 'Social media management.',
    image: `/Clients/${n}.png`,
  }
})
export const services = [
  ['Website development', 'Responsive, modern, high-performing websites that represent your brand and give users a seamless experience.'],
  ['Social media management', 'Growing your presence on Instagram and Facebook, from content planning to posting and engagement.'],
  ['PR & digital strategy', 'Public relations, digital storytelling, influencer outreach and campaign strategy tailored to your audience.'],
  ['Creative content production', 'Flyers, reels and product visuals that connect with your audience and boost your online identity.'],
]
export const works: { id: string; category: string; title: string; image: string; text: string; gallery?: string[] }[] = [
  {
    id: 'hospitality',
    category: 'Hotels & Cafes',
    title: 'Hospitality',
    image: '/Hospitality/51.jpeg',
    text: 'Visual storytelling focused on mood, atmosphere and interior aesthetics for curated hospitality spaces.',
    gallery: [
      '/Hospitality/51.jpeg',
      '/Hospitality/52.jpeg',
      '/Hospitality/53.jpeg',
      '/Hospitality/59.jpeg',
      '/Hospitality/71.jpeg',
      '/Hospitality/73.jpeg',
      '/Hospitality/75.jpeg',
      '/Hospitality/77.jpeg',
      '/Hospitality/81.jpeg',
      '/Hospitality/88.jpeg',
      '/Hospitality/89.jpeg',
      '/Hospitality/94.jpeg',
      '/Hospitality/96.jpeg',
      '/Hospitality/114.jpeg',
    ],
  },
  {
    id: 'product-shoot',
    category: 'Brand & Packaging',
    title: 'Product shoot',
    image: '/Product Shoot/saffron_sunscreen.png',
    text: 'High-impact product photography built to highlight packaging, lighting, texture and clarity.',
    gallery: [
      '/Product Shoot/saffron_sunscreen.png',
      '/Product Shoot/10.jpeg',
      '/Product Shoot/11.jpeg',
      '/Product Shoot/16.jpeg',
      '/Product Shoot/91.jpeg',
      '/Product Shoot/97.jpeg',
      '/Product Shoot/99.jpeg',
      '/Product Shoot/100.jpeg',
      '/Product Shoot/101.jpeg',
      '/Product Shoot/102.jpeg',
      '/Product Shoot/105.jpeg',
      '/Product Shoot/107.jpeg',
      '/Product Shoot/109.jpeg',
    ],
  },
  {
    id: 'client-collage',
    category: 'Campaigns',
    title: 'Client collage',
    image: '/Client Collage/saffron.png',
    text: 'Curated visual grids and brand moments showcasing real results across our client roster.',
    gallery: [
      '/Client Collage/saffron.png',
      '/Client Collage/namah.png',
      '/Client Collage/ghatge stars.png',
      '/Client Collage/arbaaz.jpg',
      '/Client Collage/deshpande.png',
      '/Client Collage/deshpande copy.png',
      '/Client Collage/03.jpeg',
      '/Client Collage/04.jpeg',
      '/Client Collage/06.jpeg',
      '/Client Collage/12.jpeg',
      '/Client Collage/32.jpeg',
      '/Client Collage/35.jpeg',
      '/Client Collage/36.jpeg',
      '/Client Collage/64.PNG',
      '/Client Collage/65.PNG',
    ],
  },
  {
    id: 'engagement-driven',
    category: 'Social Content',
    title: 'Engagement driven',
    image: '/Engagement Driven/38.jpeg',
    text: 'Scroll-stopping content crafted specifically to spark shares, saves and real audience conversation.',
    gallery: [
      '/Engagement Driven/38.jpeg',
      '/Engagement Driven/39.jpeg',
      '/Engagement Driven/40.jpeg',
      '/Engagement Driven/41.jpeg',
      '/Engagement Driven/42.jpeg',
      '/Engagement Driven/43.jpeg',
      '/Engagement Driven/44.jpeg',
      '/Engagement Driven/45.jpeg',
    ],
  },
  {
    id: 'lifestyle',
    category: 'Editorial',
    title: 'Lifestyle',
    image: '/Lifestyle/107.jpeg',
    text: 'Authentic lifestyle visuals capturing real moods, personalities and everyday brand stories.',
    gallery: [
      '/Lifestyle/107.jpeg',
      '/Lifestyle/108.jpeg',
      '/Lifestyle/109.jpeg',
      '/Lifestyle/110.jpeg',
      '/Lifestyle/111.jpeg',
      '/Lifestyle/112.jpeg',
      '/Lifestyle/113.jpeg',
      '/Lifestyle/114.jpeg',
      '/Lifestyle/115.jpeg',
    ],
  },
  {
    id: 'mock-ups',
    category: 'Design & Identity',
    title: 'Mock-ups',
    image: '/Mockups/01.jpg',
    text: 'Polished brand and packaging mock-ups presenting creative concepts in real-world context.',
    gallery: [
      '/Mockups/01.jpg',
      '/Mockups/02.jpg',
      '/Mockups/03.jpg',
      '/Mockups/05.jpg',
      '/Mockups/06.jpg',
      '/Mockups/07.jpg',
      '/Mockups/08.jpg',
      '/Mockups/09.jpg',
      '/Mockups/10.jpg',
      '/Mockups/11.jpg',
      '/Mockups/12.jpg',
      '/Mockups/13.jpg',
      '/Mockups/14.jpg',
      '/Mockups/15.jpg',
      '/Mockups/16.jpg',
      '/Mockups/17.jpg',
      '/Mockups/18.jpg',
    ],
  },
]

// Put a portrait in public/crew and set photo, e.g. '/crew/gaurav.webp'. Without one, initials are shown.
export const crew = [
  { name: 'Adwaita Patil', alias: 'The Visionary', role: 'Founder', photo: '/img/about-perfil-02.webp' },
  { name: 'Gaurav Kadam', alias: 'The Co-Creator', role: 'Co-founder', photo: '' },
  { name: 'Aditya Nikam', alias: 'The Frame Architect', role: 'Editor', photo: '' },
  { name: 'Atharva Naik', alias: 'The Growth Strategist', role: 'Head of Outreach', photo: '' },
  { name: 'Satwasheel Patil', alias: 'The Sidekick', role: 'Creative Assistant', photo: '' },
]
