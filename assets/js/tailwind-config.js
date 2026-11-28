/* SHARED FILE: assets/js/tailwind-config.js
   Identical in every part. NEVER edit. Loaded right after the Tailwind CDN script.
   This is Tailwind theme configuration, not custom CSS. */
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        pine: '#082425',      /* darkest surface, footer, hero base */
        deep: '#0B292A',      /* dark surface, text on light */
        forest: '#17494A',    /* mid dark surface, headings accent on light */
        sea: '#3E9D8C',       /* large accents, icons, lines (never small text on cream) */
        mint: '#6BE3B3',      /* bright accent: buttons, highlights ON DARK only */
        cream: '#F7F5EE',     /* main light surface */
        mist: '#B8D2D1',      /* text on dark, soft borders on light */
        ink: { DEFAULT: '#0B292A', soft: '#4A6667' }, /* text on light: headings / body */
        danger: '#B42318',
      },
      maxWidth: { page: '80rem' },
      boxShadow: {
        lift: '0 40px 70px -35px rgba(8,36,37,0.55)',
        card: '0 1px 0 0 rgba(11,41,42,0.06), 0 18px 40px -24px rgba(11,41,42,0.28)',
        glow: '0 0 0 1px rgba(107,227,179,0.35), 0 12px 40px -10px rgba(107,227,179,0.45)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(60% 70% at 78% 40%, rgba(62,157,140,0.38) 0%, rgba(23,73,74,0.0) 70%), linear-gradient(160deg, #082425 0%, #0B292A 45%, #17494A 100%)',
        'band-gradient': 'linear-gradient(120deg, #0B292A 0%, #17494A 60%, #3E9D8C 130%)',
        'mint-gradient': 'linear-gradient(90deg, #6BE3B3 0%, #3E9D8C 100%)',
        'fade-down': 'linear-gradient(to bottom, rgba(8,36,37,0) 0%, #082425 100%)',
        'fade-cream': 'linear-gradient(to bottom, rgba(247,245,238,0) 0%, #F7F5EE 100%)',
        'veil-dark': 'linear-gradient(90deg, rgba(8,36,37,0.94) 0%, rgba(8,36,37,0.72) 45%, rgba(8,36,37,0.25) 100%)',
      },
      transitionTimingFunction: { out: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        cue: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(100%)' } },
        pulseDot: { '0%,100%': { opacity: '1', transform: 'scale(1)' }, '50%': { opacity: '0.4', transform: 'scale(1.6)' } },
        drawLine: { from: { strokeDashoffset: '1200' }, to: { strokeDashoffset: '0' } },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        riseIn: { from: { opacity: '0', transform: 'translateY(24px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        sweep: { from: { transform: 'translateX(-100%)' }, to: { transform: 'translateX(100%)' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        cue: 'cue 2.2s cubic-bezier(0.6,0,0.2,1) infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'draw-line': 'drawLine 2.4s ease-out forwards',
        'fade-in': 'fadeIn 1s ease-out both',
        'rise-in': 'riseIn 1s cubic-bezier(0.16,1,0.3,1) both',
        sweep: 'sweep 2.4s ease-in-out infinite',
      },
    },
  },
};
