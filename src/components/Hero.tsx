import {
  Badge, Box, Button, Container, Flex, Heading, HStack, Icon, SimpleGrid, Text, VStack,
} from '@chakra-ui/react'
import { Link as ScrollLink } from 'react-scroll'
import { FaArrowRight, FaEnvelope, FaGithub, FaCode, FaGamepad, FaRobot } from 'react-icons/fa'

const highlights = [
  { icon: FaCode, label: 'Websites & SaaS products' },
  { icon: FaRobot, label: 'Automation & AI integrations' },
  { icon: FaGamepad, label: 'Interactive game experiences' },
]

const stats = [
  { value: '10 yrs', label: 'Development experience' },
  { value: '6', label: 'Featured projects' },
  { value: 'End to end', label: 'Product development' },
]

export const Hero = () => (
  <Box as="section" id="home" position="relative" overflow="hidden" bg="#0b1220" color="white"
    pt={{ base: '122px', md: '148px' }} pb={{ base: 20, md: 28 }}>
    <Box position="absolute" inset="0" pointerEvents="none" opacity={0.4}
      backgroundImage="linear-gradient(rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.08) 1px, transparent 1px)"
      backgroundSize="54px 54px" />
    <Box position="absolute" top="-250px" right="-140px" w={{ base: '340px', md: '600px' }}
      h={{ base: '340px', md: '600px' }} rounded="full" bg="rgba(37,99,235,0.24)"
      filter="blur(100px)" pointerEvents="none" />
    <Container maxW="1240px" px={{ base: 4, md: 7 }} position="relative">
      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={{ base: 12, lg: 16 }} alignItems="center">
        <VStack align="flex-start" spacing={{ base: 5, md: 6 }}>
          <Badge bg="rgba(59,130,246,0.14)" color="blue.200"
            border="1px solid rgba(96,165,250,0.28)" px={3} py={2} rounded="full"
            textTransform="uppercase" letterSpacing="0.12em" fontSize="xs">
            Independent developer · Open to projects
          </Badge>
          <Box>
            <Text color="blue.300" fontWeight="600" mb={3} letterSpacing="0.08em" fontSize="sm">
              HELLO, I&apos;M GABRIEL
            </Text>
            <Heading as="h1" color="white" fontFamily="heading"
              fontSize={{ base: '4xl', sm: '5xl', lg: '6xl' }}
              lineHeight={{ base: 1.08, md: 1.04 }} letterSpacing="-0.055em" maxW="720px">
              I build digital products that{' '}
              <Text as="span" color="blue.300">solve real problems.</Text>
            </Heading>
          </Box>
          <Text color="gray.300" fontSize={{ base: 'md', md: 'lg' }} lineHeight="1.85" maxW="620px">
            Full-stack development for websites, SaaS platforms, automation tools, and interactive experiences.
            I focus on practical solutions, clear user experiences, and code that is maintainable.
          </Text>
          <Flex wrap="wrap" gap={3} pt={1}>
            <ScrollLink to="projects" smooth duration={500} offset={-82}>
              <Button colorScheme="blue" size="lg" rightIcon={<FaArrowRight />} px={6}>Explore my work</Button>
            </ScrollLink>
            <Button as="a" href="mailto:apextechnicalconsulting@gmail.com" size="lg" variant="outline"
              borderColor="whiteAlpha.400" color="white" leftIcon={<FaEnvelope />}
              _hover={{ bg: 'whiteAlpha.100', borderColor: 'whiteAlpha.700' }}>
              Get in touch
            </Button>
          </Flex>
          <HStack spacing={4} pt={2}>
            <Button as="a" href="https://github.com/gabrielsgit26" target="_blank" rel="noopener noreferrer"
              variant="ghost" color="gray.300" size="sm" leftIcon={<FaGithub />}
              _hover={{ color: 'white', bg: 'whiteAlpha.100' }}>GitHub</Button>
            <Text color="whiteAlpha.400" fontSize="xs">•</Text>
            <Text color="gray.400" fontSize="sm">Web · SaaS · AI · Games</Text>
          </HStack>
        </VStack>

        <Box bg="rgba(15,23,42,0.72)" border="1px solid rgba(148,163,184,0.22)"
          rounded="3xl" p={{ base: 5, md: 7 }} boxShadow="0 30px 90px rgba(0,0,0,0.34)"
          backdropFilter="blur(18px)" position="relative">
          <Flex align="center" justify="space-between" mb={7}>
            <HStack spacing={2}>
              <Box w="9px" h="9px" rounded="full" bg="#fb7185" />
              <Box w="9px" h="9px" rounded="full" bg="#fbbf24" />
              <Box w="9px" h="9px" rounded="full" bg="#34d399" />
            </HStack>
            <Text color="gray.500" fontSize="xs" letterSpacing="0.12em" textTransform="uppercase">
              Developer overview
            </Text>
          </Flex>
          <Text color="blue.300" fontSize="sm" fontWeight="700" mb={2}>BUILDING WITH PURPOSE</Text>
          <Heading color="white" fontSize={{ base: '2xl', md: '3xl' }} lineHeight="1.2" mb={3}>
            From first idea to a product people can use.
          </Heading>
          <Text color="gray.400" fontSize="sm" lineHeight="1.8" mb={7}>
            A balanced mix of frontend craft, backend engineering, and product thinking—without losing sight
            of the people using the software.
          </Text>
          <VStack align="stretch" spacing={3} mb={7}>
            {highlights.map((item) => (
              <HStack key={item.label} bg="rgba(30,41,59,0.72)"
                border="1px solid rgba(148,163,184,0.12)" rounded="xl" px={4} py={3} spacing={3}>
                <Flex boxSize="36px" rounded="lg" align="center" justify="center" bg="rgba(59,130,246,0.15)">
                  <Icon as={item.icon} color="blue.300" />
                </Flex>
                <Text color="gray.200" fontSize="sm" fontWeight="600">{item.label}</Text>
              </HStack>
            ))}
          </VStack>
          <SimpleGrid columns={3} spacing={2}>
            {stats.map((item) => (
              <Box key={item.label} borderTop="1px solid" borderColor="whiteAlpha.200" pt={4}>
                <Text color="white" fontWeight="800" fontSize={{ base: 'lg', md: 'xl' }}>{item.value}</Text>
                <Text color="gray.500" fontSize="xs" lineHeight="1.5" mt={1}>{item.label}</Text>
              </Box>
            ))}
          </SimpleGrid>
        </Box>
      </SimpleGrid>
    </Container>
  </Box>
)