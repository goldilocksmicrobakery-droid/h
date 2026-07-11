@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;600&display=swap');
@import "tailwindcss";

@theme {
  --color-brand-peach: #F5C59F;
  --color-brand-light-peach: #FDF5EC;
  --color-brand-bg: #FCF6F0;
  --color-brand-cocoa: #5C2D11;
  --color-brand-honey: #E28743;
  --color-brand-gold: #FF9B05;
  --font-serif: "Playfair Display", "Georgia", serif;
  --font-sans: "Inter", system-ui, -apple-system, sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}

/* Custom scrollbar matching brand theme */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: var(--color-brand-bg);
}
::-webkit-scrollbar-thumb {
  background: var(--color-brand-peach);
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: var(--color-brand-honey);
}

/* Premium micro-effects */
.glow-gold {
  box-shadow: 0 0 15px rgba(255, 155, 5, 0.2);
}

/* Smooth active states */
.active-nav-link {
  color: var(--color-brand-honey);
  border-bottom-color: var(--color-brand-honey);
}

/* Logo braider background color style matching the exact logo picture */
.logo-bg {
  background-color: #f3be98;
}
