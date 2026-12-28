// Your contact details and links. Everything in [square brackets] is a placeholder:
// replace it and the whole site updates.

export const SITE = {
  name: 'Urvashi Bansal',
  shortName: 'Urvashi',
  url: 'https://urvashi-portfolio-nine.vercel.app', // used for link previews
  description:
    'Urvashi Bansal: M.Tech in AI at IISc Bangalore. Curious first, engineer second. I want to understand AI well enough to make it useful to everyone.',
  email: 'urvashibansal2025@gmail.com',
  linkedin: 'https://www.linkedin.com/in/burvashi',
  github: 'https://github.com/ImUrvashi',
  cv: '/cv.pdf', // put your CV at web/public/cv.pdf
  emailSubject: 'Reaching out from your portfolio',
};

// true when a value is still a [placeholder]
export const isPlaceholder = (v: string) => /\[.*\]/.test(v);

export const mailto = () =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(SITE.emailSubject)}`;

// a link that does nothing yet if it is still a placeholder
export const safeHref = (v: string) => (isPlaceholder(v) ? '#' : v);
