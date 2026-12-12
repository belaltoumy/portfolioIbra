export const site = {
  name: 'Ibrahim',
  title: 'Brand strategist & visual identity designer',
  description: 'Ibrahim helps businesses build brands with clarity, strategy, and purpose. Explore selected brand identities, visual systems, and creative projects.',
  hero: {
    eyebrow: 'Independent thinking. Purposeful design.',
    lineOne: 'Clarity in thought.',
    lineTwo: 'Character in design.',
    introduction: 'I help businesses build brands with clarity, strategy, and purpose.',
  },
  about: {
    heading: 'Good design starts with the right questions.',
    paragraphs: [
      'My work goes beyond visual aesthetics. It’s about understanding the challenge, defining the right direction, and creating identity systems that communicate with confidence.',
      'I believe great design isn’t decoration; it’s a tool that helps brands grow, connect, and stand out.',
    ],
    services: ['Brand strategy', 'Visual identity', 'Brand applications', 'Art direction'],
  },
  // Temporary PDF crops. Replace these with your original portraits.
  portraits: {
    hero: '/images/ibrahim-hero.webp',
    about: '/images/ibrahim-about.webp',
  },
  // Set the original SVG path when supplied. Until then, the header uses text.
  logo: '',
  // Add real contact details here; empty values never render fake links.
  email: '',
  socialLinks: [] as { label: string; url: string }[],
}
