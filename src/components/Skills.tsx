import { Badge, Box, Container, Heading, Icon, SimpleGrid, Text, VStack, Flex } from '@chakra-ui/react'
import { FaCode, FaServer, FaRobot } from 'react-icons/fa'
import type { IconType } from 'react-icons'

const groups: { title: string; description: string; icon: IconType; skills: string[] }[] = [
  {
    title: 'Frontend development',
    description: 'Interfaces that feel clear, responsive, and consistent across devices.',
    icon: FaCode,
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Responsive UI', 'UI/UX implementation'],
  },
  {
    title: 'Backend & data',
    description: 'Application logic, integrations, and data models that support real workflows.',
    icon: FaServer,
    skills: ['Node.js', 'Python', 'REST APIs', 'PostgreSQL', 'Prisma', 'SQL', 'SMTP / IMAP', 'Authentication'],
  },
  {
    title: 'Automation & products',
    description: 'Tools that connect services, reduce repetitive work, and make products more useful.',
    icon: FaRobot,
    skills: ['SaaS development', 'Workflow automation', 'AI API integration', 'Email campaign systems', 'Multiplayer game systems', 'Git & GitHub'],
  },
]

export const Skills = () => (
  <Box as="section" id="skills" py={{ base: 20, md: 28 }} bg="surface.page">
    <Container maxW="1240px" px={{ base: 4, md: 7 }}>
      <VStack align="stretch" spacing={10}>
        <Box maxW="720px">
          <Text color="brand.600" fontWeight="700" fontSize="xs" letterSpacing="0.16em" mb={3}>WHAT I WORK WITH</Text>
          <Heading as="h2" fontSize={{ base: '3xl', md: '4xl' }} mb={4}>
            Skills for building complete products.
          </Heading>
          <Text color="gray.600" fontSize="lg" lineHeight="1.8">
            A practical toolkit across the interface, application layer, and the systems that connect them.
          </Text>
        </Box>
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={5}>
          {groups.map((group) => (
            <Box key={group.title} bg="white" border="1px solid" borderColor="gray.200"
              rounded="2xl" p={{ base: 6, md: 7 }} boxShadow="0 8px 28px rgba(15,23,42,0.04)" h="100%">
              <Flex display="inline-flex" alignItems="center" justifyContent="center"
                boxSize="46px" rounded="xl" bg="blue.50" color="brand.600" mb={5}>
                <Icon as={group.icon} boxSize={5} />
              </Flex>
              <Heading as="h3" fontSize="lg" mb={2}>{group.title}</Heading>
              <Text color="gray.600" fontSize="sm" lineHeight="1.7" minH={{ md: '72px' }}>
                {group.description}
              </Text>
              <Flex wrap="wrap" gap={2} mt={5}>
                {group.skills.map((skill) => (
                  <Badge key={skill} bg="gray.100" color="gray.700" fontSize="xs"
                    fontWeight="600" rounded="md" px={2.5} py={1.5} textTransform="none">
                    {skill}
                  </Badge>
                ))}
              </Flex>
            </Box>
          ))}
        </SimpleGrid>
      </VStack>
    </Container>
  </Box>
)