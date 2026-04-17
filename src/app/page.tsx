"use client";

import { Container, Flex, HStack, SimpleGrid, Stack } from "@chakra-ui/react";
import { Box, Button, Heading, Link, Text } from "@/components/ui";

export default function Home() {
  return (
    <Container maxW="7xl" py={{ base: 6, md: 10 }}>
      <Stack spacing={{ base: 10, md: 16 }}>
        <Box
          id="hero"
          variant="surface"
          px={{ base: 6, md: 10 }}
          py={{ base: 8, md: 12 }}
        >
          <Stack spacing={7}>
            <Text variant="eyebrow">Next.js + Chakra UI starter</Text>
            <Flex
              gap={8}
              direction={{ base: "column", lg: "row" }}
              justify="space-between"
              align={{ base: "flex-start", lg: "flex-end" }}
            >
              <Stack spacing={5} maxW="3xl">
                <Heading as="h1" variant="h1">
                  A clean starter with Chakra theme variants wired in from day
                  one.
                </Heading>
                <Text variant="body" maxW="2xl">
                  This template includes base wrapper components for Button,
                  Box, Text, Heading, and Link. Their variants are defined
                  centrally in Chakra&apos;s extendTheme, so your design tokens
                  stay in one place.
                </Text>
              </Stack>

              <HStack spacing={3} flexWrap="wrap">
                <Button size="lg">Primary action</Button>
                <Button size="lg" variant="outline">
                  Secondary
                </Button>
                <Button size="lg" variant="subtle">
                  Ghost-ish
                </Button>
              </HStack>
            </Flex>
          </Stack>
        </Box>

        <SimpleGrid
          id="components"
          columns={{ base: 1, md: 2, xl: 3 }}
          spacing={6}
        >
          <Box variant="surface" p={6}>
            <Stack spacing={4}>
              <Text variant="eyebrow">Button</Text>
              <Heading as="h2" variant="h3">
                Theme-driven actions
              </Heading>
              <Text variant="muted">
                Solid, outline, and subtle variants are registered inside the
                Chakra theme.
              </Text>
              <HStack spacing={3} flexWrap="wrap">
                <Button>Solid</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="subtle">Subtle</Button>
              </HStack>
            </Stack>
          </Box>

          <Box variant="outline" p={6}>
            <Stack spacing={4}>
              <Text variant="eyebrow">Typography</Text>
              <Heading as="h2" variant="h3">
                Shared text rhythm
              </Heading>
              <Text>
                Use the wrapper components to keep typography variants
                consistent across screens.
              </Text>
              <Text variant="muted">
                Muted copy, eyebrow labels, and section headings are all
                theme-configured.
              </Text>
            </Stack>
          </Box>

          <Box variant="accent" p={6}>
            <Stack spacing={4}>
              <Text variant="eyebrow" color="whiteAlpha.800">
                Link
              </Text>
              <Heading as="h2" variant="h3" color="white">
                Lightweight wrapper, centralized styling
              </Heading>
              <Text color="whiteAlpha.900">
                Link variants live in the theme, while the component remains a
                thin extension of Chakra.
              </Text>
              <Link
                href="https://chakra-ui.com"
                target="_blank"
                rel="noreferrer"
                color="white"
              >
                View Chakra UI docs
              </Link>
            </Stack>
          </Box>
        </SimpleGrid>

        <Box id="resources" variant="outline" p={{ base: 6, md: 8 }}>
          <Stack spacing={4}>
            <Text variant="eyebrow">Resources</Text>
            <Heading as="h2" variant="h2">
              Ready for your next page, section, or design system layer.
            </Heading>
            <Text maxW="3xl">
              The shared Header and Footer are now wired at the app layout
              level, so any new route you add will inherit the same shell
              automatically.
            </Text>
            <HStack spacing={5} flexWrap="wrap">
              <Link
                href="https://nextjs.org/docs"
                target="_blank"
                rel="noreferrer"
              >
                Explore Next.js
              </Link>
              <Link
                href="https://chakra-ui.com/docs/styled-system/customize-theme"
                target="_blank"
                rel="noreferrer"
              >
                Theme customization
              </Link>
            </HStack>
          </Stack>
        </Box>
      </Stack>
    </Container>
  );
}
