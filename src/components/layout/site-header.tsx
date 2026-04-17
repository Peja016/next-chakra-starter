"use client";

import { Container, Flex, HStack, Spacer } from "@chakra-ui/react";
import { Button, Link, Text } from "@/components/ui";
import { profileLinks } from "@/config/profile";

export function SiteHeader() {
  return (
    <Container maxW="7xl" py={5}>
      <Flex
        as="header"
        align="center"
        gap={4}
        px={{ base: 4, md: 6 }}
        py={4}
        borderWidth="1px"
        borderColor="whiteAlpha.700"
        borderRadius="full"
        bg="rgba(255, 255, 255, 0.72)"
        boxShadow="0 18px 50px rgba(17, 24, 39, 0.06)"
        backdropFilter="blur(18px)"
      >
        <Text variant="eyebrow" mb="0">
          Next Chakra Starter
        </Text>

        <Spacer />

        <HStack
          spacing={{ base: 3, md: 6 }}
          display={{ base: "none", md: "flex" }}
        >
          <Link href="#hero" variant="nav">
            Home
          </Link>
          <Link href="#components" variant="nav">
            Components
          </Link>
          <Link href="#resources" variant="nav">
            Resources
          </Link>
        </HStack>

        <Button
          as="a"
          href={profileLinks.linkedIn.href}
          target="_blank"
          rel="noreferrer"
          size="sm"
        >
          {profileLinks.linkedIn.label}
        </Button>
      </Flex>
    </Container>
  );
}
