type JsonLdProps = {
  data: Record<string, unknown>;
};

/** Typed JSON-LD rendered as a script tag. `<` is escaped so the payload cannot close the tag. */
export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script dangerouslySetInnerHTML={{ __html: json }} type="application/ld+json" />;
}
