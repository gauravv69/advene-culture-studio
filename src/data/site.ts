export const brand = {
  name: 'Advene Culture',
  tagline: 'Your story, strategically told.',
  intro: 'We offer creative services that elevate brands and leave a lasting impression by building everything, from branding to visuals, with purpose and passion.',
  about: 'Advene Culture is a youthful and bold media agency focused on social media management and PR solutions. We help local brands turn their stories into standout digital moments with strategy, creativity and vibe.',
  founder: 'Founded by Adwaita Patil, a media strategist with a love for storytelling and digital culture.',
  instagram: 'https://www.instagram.com/adveneculture',
  whatsapp: 'https://wa.me/919923200206', // +91 assumed
}
// Add flyer / design images to public/flyers and list them here, e.g. { src: '/flyers/one.jpg', title: 'Diwali flyer' }
export const flyers: { src: string; title: string }[] = [
  { src: '/flyers/ak77.jpg', title: 'AK77' },
  { src: '/flyers/masalee.jpg', title: 'Masalee' },
  { src: '/flyers/mexico.jpg', title: 'Mexico' },
  { src: '/flyers/moonlight.jpg', title: 'Moonlight' },
  { src: '/flyers/one_earth.mp4', title: 'One Earth' },
  { src: '/flyers/saffron.jpg', title: 'Saffron' },
]

// Replace with real clients, then set sampleClients to false. Images can live in public/clients.
export const sampleClients = true
export const clients = [
  { name: 'Client name 01', work: 'Reels', detail: 'Which reels you shot and edited for this client.', image: '/img/Food02.webp' },
  { name: 'Client name 02', work: 'Flyers', detail: 'Which flyers or campaigns you designed.', image: '/img/Dr04.webp' },
  { name: 'Client name 03', work: 'Designs', detail: 'Branding, product visuals or other design work.', image: '/img/Pro01.webp' },
  { name: 'Client name 04', work: 'Website development', detail: 'The website you built and what it does.', image: '/img/Ven01.webp' },
]
export const services = [
  ['Website development', 'Responsive, modern, high-performing websites that represent your brand and give users a seamless experience.'],
  ['Social media management', 'Growing your presence on Instagram and Facebook, from content planning to posting and engagement.'],
  ['PR & digital strategy', 'Public relations, digital storytelling, influencer outreach and campaign strategy tailored to your audience.'],
  ['Creative content production', 'Flyers, reels and product visuals that connect with your audience and boost your online identity.'],
]
export const works = [
  { id: 'hospitality', category: 'Hotels & Cafes', title: 'Hospitality', image: '/img/Hos04.webp', text: 'Visual storytelling focused on mood, atmosphere and interior aesthetics for curated hospitality spaces.' },
  { id: 'product-shoot', category: 'Brand & Packaging', title: 'Product shoot', image: '/img/Dr04.webp', text: 'High-impact product photography built to highlight packaging, lighting, texture and clarity.' },
  { id: 'client-collage', category: 'Campaigns', title: 'Client collage', image: '/img/Food02.webp', text: 'Curated visual grids and brand moments showcasing real results across our client roster.' },
  { id: 'engagement-driven', category: 'Social Content', title: 'Engagement driven', image: '/img/Pro01.webp', text: 'Scroll-stopping content crafted specifically to spark shares, saves and real audience conversation.' },
  { id: 'lifestyle', category: 'Editorial', title: 'Lifestyle', image: '/img/Peop01.webp', text: 'Authentic lifestyle visuals capturing real moods, personalities and everyday brand stories.' },
  { id: 'mock-ups', category: 'Design & Identity', title: 'Mock-ups', image: '/img/Ven01.webp', text: 'Polished brand and packaging mock-ups presenting creative concepts in real-world context.' },
]

// Put a portrait in public/crew and set photo, e.g. '/crew/gaurav.webp'. Without one, initials are shown.
export const crew = [
  { name: 'Adwaita Patil', alias: 'The Visionary', role: 'Founder', photo: '/img/about-perfil-02.webp' },
  { name: 'Gaurav Kadam', alias: 'The Co-Creator', role: 'Co-founder', photo: '' },
  { name: 'Aditya Nikam', alias: 'The Frame Architect', role: 'Editor', photo: '' },
  { name: 'Atharva Naik', alias: 'The Growth Strategist', role: 'Head of Outreach', photo: '' },
  { name: 'Satwasheel Patil', alias: 'The Sidekick', role: 'Creative Assistant', photo: '' },
]
