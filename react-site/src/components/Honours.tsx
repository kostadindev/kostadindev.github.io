import { honours } from '../data/content';
import Highlight from './Highlight';
import SectionHeader, { Section } from './SectionHeader';
import { Body, ItemTitle, Meta } from './typography';

/** Renders *italic* spans in a plain description string. */
function withItalics(text: string) {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? <em key={i}>{part.slice(1, -1)}</em> : part
  );
}

export default function Honours() {
  return (
    <Section id="honours">
      <SectionHeader id="honours-title" title="Honours & Fellowships" />

      <ul className="grid gap-6">
        {honours.map((h) => (
          <li key={h.title}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <ItemTitle>{h.title}</ItemTitle>
              <Meta>{h.date}</Meta>
            </div>
            <Body>
              <Highlight href={h.link}>{h.organization}</Highlight>
            </Body>
            <Body muted className="mt-1">{withItalics(h.description)}</Body>
          </li>
        ))}
      </ul>
    </Section>
  );
}
