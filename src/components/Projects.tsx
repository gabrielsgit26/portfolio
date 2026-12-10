import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  Image,
  Link,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  SimpleGrid,
  Text,
  useDisclosure,
  VStack,
} from '@chakra-ui/react'
import { useMemo, useState } from 'react'
import { FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa'
import { motion } from 'framer-motion'

const MotionBox = motion(Box)

type ProjectCategory = 'Web' | 'SaaS' | 'Games'
type FilterCategory = 'All' | ProjectCategory

interface Project {
  id: string
  title: string
  category: ProjectCategory
  status: string
  description: string
  details: string
  image: string
  stack: string[]
  features: string[]
  liveUrl?: string
}

const projects: Project[] = [
  {
    id: 'naijabet',
    title: 'NaijaBet — Sportsbook & Casino',
    category: 'Web',
    status: 'Live project',
    description: 'A sports betting and casino platform with live markets, event listings, and a responsive experience.',
    details: 'NaijaBet brings sports and casino content into one platform. The public site presents live sports markets, odds, popular sports, and casino games, with responsive layouts for desktop and mobile users.',
    image: '/assets/portfolio/naijabet.svg',
    stack: ['Sportsbook', 'Live markets', 'Casino', 'Responsive web'],
    features: ['Live event and market browsing', 'Sports and casino sections', 'Responsive desktop and mobile layouts'],
    liveUrl: 'https://naijabet.com/',
  },
  {
    id: 'growthsquad',
    title: 'GrowthSquad AI — Business Growth',
    category: 'Web',
    status: 'Website',
    description: 'A business-focused digital experience for presenting sales tools, performance tracking, and growth services.',
    details: 'The GrowthSquad AI website pairs a direct brand message with a product-style presentation. The visual direction uses a dark interface, bold orange accents, laptop and mobile previews, and clear paths into the business offering.',
    image: '/assets/portfolio/growthsquad.svg',
    stack: ['Website design', 'Responsive UI', 'Product presentation', 'Business growth'],
    features: ['Responsive landing-page layout', 'Clear service and benefit messaging', 'Desktop and mobile presentation'],
    liveUrl: 'https://growthsquadai.com/',
  },
  {
    id: 'harpoon-arena',
    title: 'Harpoon Arena — Multiplayer Game',
    category: 'Games',
    status: 'Playable in browser',
    description: 'A browser-based action game built around harpoon combat, grappling movement, and short multiplayer rounds.',
    details: 'Harpoon Arena focuses on a simple, readable gameplay loop: aim, fire a harpoon, hook and reel opponents, and use movement to stay in the fight. Players can create rooms, invite friends with a room code, or practice against bots.',
    image: '/assets/portfolio/harpoon.svg',
    stack: ['Browser game', 'Multiplayer', 'Game mechanics', 'Responsive controls'],
    features: ['Harpoon hook-and-reel combat', 'Private rooms with room codes', 'Solo practice against bots', 'Desktop and mobile controls'],
    liveUrl: 'https://game.harpooninnovation.com/',
  },
  {
    id: 'poker',
    title: 'Texas Hold’em — Telegram Poker Mini App',
    category: 'Games',
    status: 'Portfolio showcase',
    description: 'A mobile-friendly multiplayer poker experience designed to run inside Telegram.',
    details: 'The mini app concept brings Texas Hold’em tables into Telegram, with player profiles, chip balances, community cards, and familiar Fold, Check, Call, and Raise actions.',
    image: '/assets/portfolio/poker.svg',
    stack: ['Telegram Mini App', 'Multiplayer UI', 'Texas Hold’em', 'Mobile experience'],
    features: ['Poker table interface', 'Player profiles and chip balances', 'Fold, Check, Call, and Raise actions'],
  },
  {
    id: 'jewelry',
    title: 'Jewelry Website — Responsive Storefront',
    category: 'Web',
    status: 'Design showcase',
    description: 'An elegant jewelry website concept with a consistent presentation across desktop, tablet, and mobile.',
    details: 'This showcase focuses on visual hierarchy, refined typography, product presentation, and responsive layouts. The same brand experience is carried across desktop, tablet, and smartphone mockups.',
    image: '/assets/portfolio/jewelry.svg',
    stack: ['Responsive web design', 'UI/UX', 'E-commerce presentation', 'Mobile layouts'],
    features: ['Responsive multi-device layout', 'Editorial product presentation', 'Clear navigation and calls to action'],
  },
  {
    id: 'cold-outreach',
    title: 'Cold Outreach — Campaign Manager',
    category: 'SaaS',
    status: 'In development',
    description: 'A SaaS workspace for organizing contacts, campaign sequences, sender mailboxes, and outreach activity.',
    details: 'The project is being developed as a campaign management workspace. Its product direction includes contact imports and mapping, reusable templates, multi-step follow-ups, sender mailbox management, scheduling, and campaign reporting.',
    image: '/assets/portfolio/cold-outreach.svg',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Email automation'],
    features: ['Contact import and organization', 'Reusable email templates and follow-up sequences', 'Mailbox and sending configuration', 'Campaign activity and reporting'],
  },
]

const filters: FilterCategory[] = ['All', 'Web', 'SaaS', 'Games']

const ProjectCard = ({ project, onDetails }: { project: Project; onDetails: () => void }) => (
  <Box
    bg="white"
    border="1px solid"
    borderColor="gray.200"
    rounded="2xl"
    overflow="hidden"
    h="100%"
    display="flex"
    flexDirection="column"
    transition="all 0.25s ease"
    _hover={{
      transform: 'translateY(-5px)',
      boxShadow: '0 22px 48px rgba(15,23,42,0.11)',
      borderColor: 'blue.200',
    }}
  >
    <Box bg="gray.100" overflow="hidden" aspectRatio="4 / 3">
      <Image
        src={project.image}
        alt={project.title}
        w="100%"
        h="100%"
        objectFit="cover"
        loading="lazy"
        transition="transform 0.5s ease"
        _hover={{ transform: 'scale(1.035)' }}
      />
    </Box>
    <VStack align="stretch" spacing={4} p={{ base: 5, md: 6 }} flex="1">
      <Flex align="center" justify="space-between" gap={3}>
        <Badge colorScheme={project.category === 'Games' ? 'purple' : project.category === 'SaaS' ? 'orange' : 'blue'} rounded="full" px={3} py={1}>
          {project.category}
        </Badge>
        <Text color="gray.500" fontSize="xs" fontWeight="600">
          {project.status}
        </Text>
      </Flex>
      <Box>
        <Heading as="h3" fontSize="lg" lineHeight="1.35" mb={2}>
          {project.title}
        </Heading>
        <Text color="gray.600" fontSize="sm" lineHeight="1.75">
          {project.description}
        </Text>
      </Box>
      <Flex wrap="wrap" gap={2}>
        {project.stack.slice(0, 4).map((item) => (
          <Badge key={item} bg="gray.100" color="gray.700" textTransform="none" fontWeight="500" px={2} py={1} rounded="md">
            {item}
          </Badge>
        ))}
      </Flex>
      <Flex mt="auto" align="center" justify="space-between" gap={3}>
        <Button size="sm" variant="ghost" color="brand.700" px={0} rightIcon={<FaArrowRight />} onClick={onDetails}>
          Project details
        </Button>
        {project.liveUrl ? (
          <Link
            href={project.liveUrl}
            isExternal
            fontSize="sm"
            fontWeight="700"
            color="gray.700"
            _hover={{ color: 'brand.600', textDecoration: 'none' }}
            display="inline-flex"
            alignItems="center"
            gap={2}
          >
            Visit <FaExternalLinkAlt size={11} />
          </Link>
        ) : (
          <Text color="gray.400" fontSize="xs">No public demo</Text>
        )}
      </Flex>
    </VStack>
  </Box>
)

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const { isOpen, onOpen, onClose } = useDisclosure()

  const visibleProjects = useMemo(
    () => activeFilter === 'All' ? projects : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  )

  const openDetails = (project: Project) => {
    setSelectedProject(project)
    onOpen()
  }

  return (
    <Box as="section" id="projects" py={{ base: 20, md: 28 }} bg="white">
      <Container maxW="1240px" px={{ base: 4, md: 7 }}>
        <VStack align="stretch" spacing={10}>
          <Flex
            direction={{ base: 'column', md: 'row' }}
            align={{ base: 'flex-start', md: 'flex-end' }}
            justify="space-between"
            gap={6}
          >
            <Box maxW="720px">
              <Text color="brand.600" fontWeight="700" fontSize="xs" letterSpacing="0.16em" mb={3}>
                SELECTED WORK
              </Text>
              <Heading as="h2" fontSize={{ base: '3xl', md: '4xl' }} mb={4}>
                Projects built around real use cases.
              </Heading>
              <Text color="gray.600" fontSize="lg" lineHeight="1.8">
                A mix of web platforms, SaaS tools, and interactive experiences. Open a project to see what it does and the main features behind it.
              </Text>
            </Box>
            <HStack spacing={2} flexWrap="wrap">
              {filters.map((filter) => (
                <Button
                  key={filter}
                  size="sm"
                  variant={activeFilter === filter ? 'solid' : 'outline'}
                  colorScheme="blue"
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter === 'All' ? 'All projects' : filter}
                </Button>
              ))}
            </HStack>
          </Flex>

          <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} spacing={6}>
            {visibleProjects.map((project, index) => (
              <MotionBox
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.2) }}
              >
                <ProjectCard project={project} onDetails={() => openDetails(project)} />
              </MotionBox>
            ))}
          </SimpleGrid>
        </VStack>
      </Container>

      <Modal isOpen={isOpen} onClose={onClose} size="3xl" isCentered scrollBehavior="inside">
        <ModalOverlay backdropFilter="blur(8px)" bg="blackAlpha.600" />
        <ModalContent rounded="2xl" overflow="hidden" mx={3}>
          {selectedProject && (
            <>
              <ModalHeader pr={14} pb={2}>
                {selectedProject.title}
              </ModalHeader>
              <ModalCloseButton />
              <ModalBody pb={7}>
                <Box rounded="xl" overflow="hidden" bg="gray.100" mb={5}>
                  <Image src={selectedProject.image} alt={selectedProject.title} w="100%" maxH="460px" objectFit="contain" />
                </Box>
                <Badge mb={3} colorScheme="blue" rounded="full" px={3} py={1}>
                  {selectedProject.status}
                </Badge>
                <Text color="gray.700" lineHeight="1.85" mb={6}>
                  {selectedProject.details}
                </Text>
                <Heading as="h4" fontSize="md" mb={3}>Highlights</Heading>
                <VStack align="stretch" spacing={2} mb={6}>
                  {selectedProject.features.map((feature) => (
                    <HStack key={feature} align="flex-start" spacing={3}>
                      <Box mt="8px" boxSize="7px" rounded="full" bg="brand.500" flexShrink={0} />
                      <Text color="gray.600" fontSize="sm">{feature}</Text>
                    </HStack>
                  ))}
                </VStack>
                <Heading as="h4" fontSize="md" mb={3}>Tools & focus areas</Heading>
                <Flex wrap="wrap" gap={2} mb={6}>
                  {selectedProject.stack.map((item) => (
                    <Badge key={item} bg="gray.100" color="gray.700" textTransform="none" px={3} py={1.5}>
                      {item}
                    </Badge>
                  ))}
                </Flex>
                {selectedProject.liveUrl && (
                  <Button
                    as="a"
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    colorScheme="blue"
                    rightIcon={<FaExternalLinkAlt />}
                  >
                    Visit live project
                  </Button>
                )}
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </Box>
  )
}
