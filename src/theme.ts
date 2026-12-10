import { extendTheme, type ThemeConfig } from '@chakra-ui/react'

const config: ThemeConfig = {
  initialColorMode: 'light',
  useSystemColorMode: false,
}

const theme = extendTheme({
  config,
  fonts: {
    heading: '"Plus Jakarta Sans", Inter, system-ui, sans-serif',
    body: 'Inter, system-ui, sans-serif',
  },
  colors: {
    brand: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a8a',
    },
    surface: {
      page: '#f7f9fc',
      card: '#ffffff',
      dark: '#0b1220',
      muted: '#f1f5f9',
    },
  },
  radii: {
    xl: '1rem',
    '2xl': '1.35rem',
    '3xl': '1.75rem',
  },
  shadows: {
    soft: '0 12px 36px rgba(15, 23, 42, 0.07)',
    elevated: '0 24px 60px rgba(15, 23, 42, 0.14)',
  },
  styles: {
    global: {
      body: {
        bg: 'surface.page',
        color: '#172033',
      },
      'html, body': {
        scrollBehavior: 'smooth',
      },
      'a:focus-visible, button:focus-visible': {
        outline: '3px solid rgba(37, 99, 235, 0.45)',
        outlineOffset: '3px',
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: '600',
        borderRadius: 'full',
        transition: 'all 0.2s ease',
      },
      variants: {
        solid: {
          bg: 'brand.600',
          color: 'white',
          _hover: {
            bg: 'brand.700',
            transform: 'translateY(-1px)',
            boxShadow: '0 10px 24px rgba(37, 99, 235, 0.22)',
            _disabled: { transform: 'none', boxShadow: 'none' },
          },
        },
        outline: {
          borderColor: 'gray.300',
          color: 'gray.700',
          _hover: { bg: 'gray.50', borderColor: 'gray.400' },
        },
      },
    },
    Heading: {
      baseStyle: {
        color: '#101828',
        letterSpacing: '-0.035em',
      },
    },
  },
})

export default theme
