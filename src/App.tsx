import { ChakraProvider, Box } from '@chakra-ui/react'
import theme from './theme'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { DevelopmentProcess } from './components/DevelopmentProcess'
import { Footer } from './components/Footer'

function App() {
  return (
    <ChakraProvider theme={theme}>
      <Box minH="100vh" w="100%" bg="surface.page" overflowX="hidden">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <DevelopmentProcess />
        </main>
        <Footer />
      </Box>
    </ChakraProvider>
  )
}

export default App
