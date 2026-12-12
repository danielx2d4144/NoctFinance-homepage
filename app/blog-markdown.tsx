import type { ReactNode } from "react";

function renderInline(text: string): ReactNode[] {
  return text.split(/(https?:\/\/[^\s)]+)/g).map((part, index) => {
    if (!part.startsWith("http://") && !part.startsWith("https://")) {
      return part;
    }

    const url = part.replace(/[.,;:!?]+$/, "");
    const trailingText = part.slice(url.length);
    return (
      <span key={index}>
        <a href={url} target="_blank" rel="noopener noreferrer">
          {url}
        </a>
        {trailingText}
      </span>
    );
  });
}

export function BlogMarkdown({ source }: { source: string }) {
  const blocks = source.trim().split(/\n\s*\n/);
  const sections: ReactNode[][] = [];
  let currentSection: ReactNode[] = [];

  for (let index = 0; index < blocks.length; index += 1) {
    const lines = blocks[index].split(/\r?\n/);
    const heading = /^(#{2,3})\s+(.+)$/.exec(lines[0]);
    if (heading) {
      if (heading[1].length === 2 && currentSection.length) {
        sections.push(currentSection);
        currentSection = [];
      }
      const Heading = heading[1].length === 2 ? "h2" : "h3";
      currentSection.push(<Heading key={index}>{renderInline(heading[2])}</Heading>);
      continue;
    }

    if (lines.every((line) => /^[-*]\s+/.test(line))) {
      const items = [...lines];
      while (index + 1 < blocks.length) {
        const nextLines = blocks[index + 1].split(/\r?\n/);
        if (!nextLines.every((line) => /^[-*]\s+/.test(line))) break;
        items.push(...nextLines);
        index += 1;
      }
      currentSection.push(
        <ul key={index}>
          {items.map((line, lineIndex) => (
            <li key={lineIndex}>{renderInline(line.replace(/^[-*]\s+/, ""))}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (lines.every((line) => /^>\s?/.test(line))) {
      currentSection.push(
        <blockquote key={index}>
          {lines.map((line, lineIndex) => (
            <p key={lineIndex}>{renderInline(line.replace(/^>\s?/, ""))}</p>
          ))}
        </blockquote>,
      );
      continue;
    }

    currentSection.push(<p key={index}>{renderInline(lines.join(" "))}</p>);
  }

  if (currentSection.length) sections.push(currentSection);

  return (
    <div className="blog-body">
      {sections.map((section, index) => (
        <section className="reveal" key={index}>
          {section}
        </section>
      ))}
    </div>
  );
}
