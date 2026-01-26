/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta extraída da imagem H-care
        primary: {
          DEFAULT: '#7C3AED', // Roxo vibrante (Botões/Destaques)
          light: '#A78BFA',
          bg: '#F5F3FF', // Fundo sutil roxo
        },
        secondary: {
          DEFAULT: '#10B981', // Verde (Ações positivas)
          bg: '#ECFDF5',
        },
        accent: {
          orange: '#F59E0B',
          pink: '#EC4899',
          blue: '#3B82F6'
        },
        surface: {
          50: '#F8FAFC', // Fundo da página (off-white)
          100: '#FFFFFF', // Cartões (Branco puro)
          200: '#E2E8F0', // Bordas sutis
        },
        text: {
          main: '#1E293B', // Cinza escuro para leitura
          muted: '#64748B', // Cinza médio para legendas
        }
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)', // Sombra difusa estilo SaaS moderno
        'glow': '0 0 15px rgba(124, 58, 237, 0.3)', // Brilho suave no primário
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'], // Fonte limpa
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem', // Bordas bem arredondadas como na imagem
      }
    },
  },
  plugins: [],
}