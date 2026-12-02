// Site-wide settings. Edit these instead of hunting through pages.
export const site = {
  name: 'Wraymatter',
  tagline: 'Independent technology and commercial consultancy',
  description:
    'Wraymatter helps businesses take control of their data, put AI to work, fix their cloud and media workflows, and get their commercial systems right.',
  email: '[CONTACT EMAIL]',
};

export const consultationLink = (subject = 'Consultation request') =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
