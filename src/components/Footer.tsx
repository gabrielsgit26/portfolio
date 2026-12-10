import {
  Box,
  Button,
  Container,
  Divider,
  Flex,
  HStack,
  Icon,
  Link,
  Text,
  VStack,
} from '@chakra-ui/react'
import { FaArrowRight, FaEnvelope, FaGithub } from 'react-icons/fa'

export const Footer = () => (
  <Box as="footer" id="contact" bg="#0b1220" color="white" pt={{ base: 16, md: 20 }} pb={8}>
    <Container maxW="1240px" px={{ base: 4, md: 7 }}>
      <Flex
        direction={{ base: 'column', md: 'row' }}
        justify="space-between"
        align={{ base: 'flex-start', md: 'center' }}
        gap={8}
        pb={{ base: 12, md: 16 }}
      >
        <Box maxW="650px">
          <Text color="blue.300" fontWeight="700" fontSize="xs" letterSpacing="0.16em" mb={3}>
            LET&apos;S CONNECT
          </Text>
          <Text fontFamily="heading" fontWeight="800" fontSize={{ base: '3xl', md: '4xl' }} lineHeight="1.15" mb={4}>
            Have an idea to build?
            <Text as="span" color="blue.300"> Let&apos;s talk.</Text>
          </Text>
          <Text color="gray.400" lineHeight="1.8" maxW="560px">
            Share a little about the product, problem, or improvement you have in mind. I&apos;ll be happy to talk through the next steps.
          </Text>
        </Box>
        <VStack align={{ base: 'stretch', md: 'flex-start' }} spacing={3} w={{ base: '100%', md: 'auto' }}>
          <Button
            as="a"
            href="mailto:apextechnicalconsulting@gmail.com"
            colorScheme="blue"
            size="lg"
            rightIcon={<FaArrowRight />}
          >
            Send me an email
          </Button>
          <Button
            as="a"
            href="https://github.com/gabrielsgit26"
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            color="white"
            borderColor="whiteAlpha.400"
            leftIcon={<FaGithub />}
            _hover={{ bg: 'whiteAlpha.100', borderColor: 'whiteAlpha.700' }}
          >
            View GitHub profile
          </Button>
        </VStack>
      </Flex>

      <Divider borderColor="whiteAlpha.200" />
      <Flex
        direction={{ base: 'column', md: 'row' }}
        justify="space-between"
        align={{ base: 'flex-start', md: 'center' }}
        gap={4}
        pt={7}
      >
        <Box>
          <Text fontWeight="800" fontFamily="heading">Gabriel Rios</Text>
          <Text color="gray.500" fontSize="xs" mt={1}>Full-Stack Developer · Web, SaaS & Interactive Products</Text>
        </Box>
        <HStack spacing={5}>
          <Link href="mailto:apextechnicalconsulting@gmail.com" aria-label="Email Gabriel" color="gray.400" _hover={{ color: 'white' }}>
            <Icon as={FaEnvelope} boxSize={5} />
          </Link>
          <Link href="https://github.com/gabrielsgit26" isExternal aria-label="GitHub profile" color="gray.400" _hover={{ color: 'white' }}>
            <Icon as={FaGithub} boxSize={5} />
          </Link>
          <Text color="gray.500" fontSize="xs">© {new Date().getFullYear()} Gabriel Rios</Text>
        </HStack>
      </Flex>
    </Container>
  </Box>
)
