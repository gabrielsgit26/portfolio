import { Box, Container, Heading, Icon, SimpleGrid, Text, VStack } from '@chakra-ui/react'
import { FaCompass, FaLayerGroup, FaComments } from 'react-icons/fa'
import type { IconType } from 'react-icons'

const principles: { icon: IconType; title: string; description: string }[] = [
  {
    icon: FaCompass,
    title: 'Practical problem-solving',
    description: 'Start with the actual need, understand the constraints, and build a solution that is useful beyond the demo.',
  },
  {
    icon: FaLayerGroup,
    title: 'Thoughtful engineering',
    description: 'Keep the architecture understandable, the interface responsive, and the codebase maintainable as a product grows.',
  },
  {
    icon: FaComments,
    title: 'Clear collaboration',
    description: 'Communicate progress, set realistic expectations, and make decisions together instead of leaving people guessing.',
  },
]

export const About = () => (
  <Box as="section" id="about" py={{ base: 20, md: 28 }} bg="white">
    <Container maxW="1240px" px={{ base: 4, md: 7 }}>
      <VStack align="stretch" spacing={{ base: 10, md: 14 }}>
        <Box maxW="780px">
          <Text color="brand.600" fontWeight="700" fontSize="xs" letterSpacing="0.16em" mb={3}>ABOUT</Text>
          <Heading as="h2" fontSize={{ base: '3xl', md: '4xl' }} mb={5}>
            A developer who cares about how the whole product works.
          </Heading>
          <Text color="gray.600" fontSize={{ base: 'md', md: 'lg' }} lineHeight="1.9">
            I&apos;m a software developer with around 10 years of experience building websites, web applications,
            and digital products. My work spans business websites, SaaS platforms, automation tools, and
            browser-based games. I enjoy turning ideas into practical solutions, and I care about clean
            implementation, an easy-to-use interface, and honest communication throughout a project.
          </Text>
        </Box>
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={5}>
          {principles.map((item) => (
            <Box key={item.title} bg="surface.page" border="1px solid" borderColor="gray.200"
              rounded="2xl" p={{ base: 6, md: 7 }} minH="220px"
              transition="all 0.2s ease"
              _hover={{ transform: 'translateY(-4px)', boxShadow: 'soft', borderColor: 'blue.200' }}>
              <Box display="inline-flex" alignItems="center" justifyContent="center"
                boxSize="44px" rounded="xl" bg="blue.50" color="brand.600">
                <Icon as={item.icon} boxSize={5} />
              </Box>
              <Heading as="h3" fontSize="lg" mt={5} mb={3}>{item.title}</Heading>
              <Text color="gray.600" fontSize="sm" lineHeight="1.8">{item.description}</Text>
            </Box>
          ))}
        </SimpleGrid>
      </VStack>
    </Container>
  </Box>
)