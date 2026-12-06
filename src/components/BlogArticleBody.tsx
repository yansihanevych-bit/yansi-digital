import type { Locale } from "@/i18n/routing";
import { bt } from "@/content/detail-types";
import type { BlogBlock, BlogSection } from "@/content/blog-types";

function Block({ block, locale }: { block: BlogBlock; locale: Locale }) {
  if (block.type === "p") {
    return <p dangerouslySetInnerHTML={{ __html: bt(block.html, locale) }} />;
  }
  if (block.type === "callout") {
    return <div className="callout" dangerouslySetInnerHTML={{ __html: bt(block.html, locale) }} />;
  }
  return (
    <ul>
      {block.items.map((item) => (
        <li key={item.en} dangerouslySetInnerHTML={{ __html: bt(item, locale) }} />
      ))}
    </ul>
  );
}

export function BlogArticleBody({ sections, locale }: { sections: BlogSection[]; locale: Locale }) {
  return (
    <>
      {sections.map((section) => (
        <div key={section.id}>
          <h2 id={section.id}>{bt(section.heading, locale)}</h2>
          {section.blocks.map((block, i) => (
            <Block block={block} locale={locale} key={i} />
          ))}
        </div>
      ))}
    </>
  );
}
