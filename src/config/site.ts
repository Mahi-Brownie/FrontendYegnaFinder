export const siteConfig = {
  name: "YegnaFinder",
  description: "Find trusted services and businesses across Ethiopia.",
  url: "https://yegnafinder.com",
  colors: {
    primary: "#0B5C8E",
    secondary: "#1673A6",
    navy: "#0A1B2B",
    backgroundGray: "#F4F8FB",
    borderGray: "#E5EAF0",
  },
  fonts: {
    primary: "Poppins",
    secondary: "Inter",
    amharic: "Noto Sans Ethiopic",
  },
  breakpoint: {
    md: 768,
  },
} as const;

export const defaultMetadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
} as const;
