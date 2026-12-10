import {
  Box,
  Circle,
  Container,
  Flex,
  Heading,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react'

const steps = [
  {
    number: '01',
    title: 'Understand the goal',
    description: 'Clarify the problem, audience, scope, and what a useful result should look like.',
    details: ['Requirements and priorities', 'User flow and project boundaries', 'Practical technical direction'],
  },
  {
    number: '02',
    title: 'Plan and build',
    description: 'Turn the plan into a working product with steady progress and clear communication.',
    details: ['Interface and application structure', 'Core features and integrations', 'Reviewable, maintainable code'],
  },
  {
    number: '03',
    title: 'Test and refine',
    description: 'Check the details, improve rough edges, and prepare the product for its next stage.',
    details: ['Responsive and functional checks', 'Bug fixes and performance review', 'Handover and next steps'],
  },
]

export const DevelopmentProcess = () => (
  <Box as="section" id="process" py={{ base: 20, md: 28 }} bg="surface.page">
    <Container maxW="1240px" px={{ base: 4, md: 7 }}>
      <VStack align="stretch" spacing={10}>
        <Box maxW="720px">
          <Text color="brand.600" fontWeight="700" fontSize="xs" letterSpacing="0.16em" mb={3}>
            HOW I WORK
          </Text>
          <Heading as="h2" fontSize={{ base: '3xl', md: '4xl' }} mb={4}>
            A clear process, from first conversation to delivery.
          </Heading>
          <Text color="gray.600" fontSize="lg" lineHeight="1.8">
            Good collaboration keeps the work focused. I aim to make each stage understandable and keep expectations clear.
          </Text>
        </Box>

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={5}>
          {steps.map((step) => (
            <Box
              key={step.number}
              bg="white"
              rounded="2xl"
              border="1px solid"
              borderColor="gray.200"
              p={{ base: 6, md: 7 }}
              minH="290px"
            >
              <Flex align="center" justify="space-between" mb={6}>
                <Circle size="44px" bg="blue.50" color="brand.700" fontWeight="800">
                  {step.number}
                </Circle>
                <Box h="1px" flex="1" bg="gray.200" ml={4} />
              </Flex>
              <Heading as="h3" fontSize="xl" mb={3}>{step.title}</Heading>
              <Text color="gray.600" fontSize="sm" lineHeight="1.8" mb={5}>
                {step.description}
              </Text>
              <VStack align="stretch" spacing={2}>
                {step.details.map((detail) => (
                  <Flex key={detail} align="center" gap={2}>
                    <Box boxSize="6px" rounded="full" bg="brand.500" />
                    <Text color="gray.500" fontSize="xs">{detail}</Text>
                  </Flex>
                ))}
              </VStack>
            </Box>
          ))}
        </SimpleGrid>
      </VStack>
    </Container>
  </Box>
)
