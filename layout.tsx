@import "tailwindcss";

@theme {
  --font-sans: var(--font-inter), 'Helvetica Neue', Arial, sans-serif;
  --font-serif: var(--font-serif), 'Georgia', 'Times New Roman', serif;
  
  --color-brown-dark: #3E2723;
  --color-brown-mid: #5D4037;
  --color-cream: #FDFBF7;
  --color-beige-dark: #EFEBE9;
  --color-forest: #4E6E58;
  --color-forest-dark: #2D4233;
  --color-text-main: #2C1810;
}

@layer base {
  html {
    scroll-behavior: smooth;
  }
  
  h1, h2, h3, h4, h5, h6 {
    @apply font-serif;
  }
  
  body {
    @apply antialiased;
  }
}
