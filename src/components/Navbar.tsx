import {
  Box,
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  Flex,
  IconButton,
  Progress,
  Text,
  VStack,
  useBreakpointValue,
  useDisclosure,
} from '@chakra-ui/react'
import { HamburgerIcon } from '@chakra-ui/icons'
import { useEffect, useState } from 'react'
import { Link as ScrollLink } from 'react-scroll'

const navLinks = [
  { label: 'About', to: 'about' },
  { label: 'Skills', to: 'skills' },
  { label: 'Projects', to: 'projects' },
  { label: 'Process', to: 'process' },
  { label: 'Contact', to: 'contact' },
]

export const Navbar = () => {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeSection, setActiveSection] = useState('home')
  const { isOpen, onOpen, onClose } = useDisclosure()
  const isMobile = useBreakpointValue({ base: true, lg: false })

  useEffect(() => {
    const updateScrollState = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0
      setScrollProgress(Math.min(100, Math.max(0, progress)))

      const sections = ['home', 'about', 'skills', 'projects', 'process', 'contact']
      let current = 'home'
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId)
        if (element && element.getBoundingClientRect().top <= 140) current = sectionId
      }
      setActiveSection(current)
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)
    return () => {
      window.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [])

  const links = (mobile = false) => navLinks.map((item) => (
    <ScrollLink
      key={item.to}
      to={item.to}
      smooth
      duration={500}
      offset={-82}
      onClick={mobile ? onClose : undefined}
      style={{ display: 'inline-flex' }}
    >
      <Button
        variant="ghost"
        size="sm"
        px={3}
        color={activeSection === item.to ? 'brand.600' : 'gray.600'}
        fontWeight={activeSection === item.to ? '700' : '500'}
        _hover={{ color: 'brand.700', bg: 'blue.50' }}
        w={mobile ? '100%' : 'auto'}
        justifyContent={mobile ? 'flex-start' : 'center'}
      >
        {item.label}
      </Button>
    </ScrollLink>
  ))

  return (
    <Box
      as="nav"
      aria-label="Main navigation"
      position="fixed"
      top="0"
      left="0"
      right="0"
      zIndex={1000}
      bg="rgba(255,255,255,0.88)"
      backdropFilter="saturate(180%) blur(18px)"
      borderBottom="1px solid"
      borderColor="rgba(226,232,240,0.82)"
    >
      <Progress value={scrollProgress} size="2px" colorScheme="blue" borderRadius="0" />
      <Flex
        maxW="1240px"
        mx="auto"
        px={{ base: 4, md: 7 }}
        h="76px"
        align="center"
        justify="space-between"
      >
        <ScrollLink to="home" smooth duration={500} style={{ cursor: 'pointer' }}>
          <Flex align="center" gap={3}>
            <Flex
              align="center"
              justify="center"
              boxSize="38px"
              rounded="xl"
              bg="gray.900"
              color="white"
              fontWeight="800"
              fontSize="sm"
              letterSpacing="-0.06em"
              boxShadow="0 8px 18px rgba(15,23,42,0.15)"
            >
              GR
            </Flex>
            <Box>
              <Text fontWeight="800" color="gray.900" lineHeight="1.05" fontFamily="heading">
                Gabriel Rios
              </Text>
              <Text fontSize="xs" color="gray.500" mt={1}>
                Full-Stack Developer
              </Text>
            </Box>
          </Flex>
        </ScrollLink>

        {isMobile ? (
          <>
            <IconButton
              aria-label="Open navigation menu"
              icon={<HamburgerIcon />}
              variant="ghost"
              color="gray.700"
              onClick={onOpen}
            />
            <Drawer placement="right" onClose={onClose} isOpen={isOpen}>
              <DrawerOverlay />
              <DrawerContent bg="white">
                <DrawerCloseButton />
                <DrawerBody pt={16}>
                  <VStack align="stretch" spacing={2}>
                    {links(true)}
                    <Button
                      as="a"
                      href="mailto:apextechnicalconsulting@gmail.com"
                      mt={4}
                      colorScheme="blue"
                      onClick={onClose}
                    >
                      Contact me
                    </Button>
                  </VStack>
                </DrawerBody>
              </DrawerContent>
            </Drawer>
          </>
        ) : (
          <Flex align="center" gap={1}>
            {links()}
            <Button
              as="a"
              href="mailto:apextechnicalconsulting@gmail.com"
              size="sm"
              colorScheme="blue"
              ml={3}
              px={5}
            >
              Let&apos;s talk
            </Button>
          </Flex>
        )}
      </Flex>
    </Box>
  )
}
