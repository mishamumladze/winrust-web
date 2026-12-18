import type {
  BreadcrumbList,
  FAQPage,
  Graph,
  SoftwareApplication,
  SoftwareSourceCode,
  WithContext,
} from "schema-dts";
import { site } from "./site";

export function websiteGraph(
  latest?: {
    version: string;
    fileSize: string;
    publishedAt: string;
  } | null,
): Graph {
  const software: WithContext<SoftwareApplication> = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    description: site.description,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Windows 10, Windows 11 (x64)",
    url: site.url,
    downloadUrl: site.github.latestReleaseUrl,
    license: "https://opensource.org/licenses/MIT",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    ...(latest
      ? {
          softwareVersion: latest.version,
          fileSize: latest.fileSize,
          datePublished: latest.publishedAt,
        }
      : {}),
    author: {
      "@type": "Organization",
      name: "WinRust contributors",
      url: site.github.url,
    },
  };

  const source: WithContext<SoftwareSourceCode> = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: site.name,
    description: site.description,
    codeRepository: site.github.url,
    programmingLanguage: "Rust",
    license: "https://opensource.org/licenses/MIT",
    codeSampleType: "source code",
  };

  return {
    "@context": "https://schema.org",
    "@graph": [software, source],
  };
}

export function breadcrumbGraph(
  items: { name: string; path: string }[],
): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, site.url).toString(),
    })),
  };
}

export function faqGraph(items: { question: string; answer: string }[]): WithContext<FAQPage> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
