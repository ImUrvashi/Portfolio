// Your contact details and links. Everything in [square brackets] is a placeholder:
// replace it and the whole site updates.

export const SITE = {
  name: 'Urvashi Bansal',
  shortName: 'Urvashi',
  url: 'https://urvashi-portfolio-nine.vercel.app', // used for link previews
  description:
    'Urvashi Bansal: M.Tech in AI at IISc Bangalore. I build AI that listens in the languages India speaks, and test it until the numbers are honest.',
  email: '[your email]',
  linkedin: '[your linkedin url]', // e.g. https://www.linkedin.com/in/...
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
