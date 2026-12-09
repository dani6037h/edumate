import type { ReactNode } from 'react';

function renderInlineMarkdown(text: string) {
  const tokens = text.split(/(\[[^\]]+\]\(https?:\/\/[^)\s]+\)|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((token, index) => {
    const link = /^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/.exec(token);
    if (link) {
      try {
        const url = new URL(link[2]);
        if (url.protocol === 'https:' || url.protocol === 'http:') {
          return <a key={index} href={url.href} target="_blank" rel="noopener noreferrer nofollow" className="font-semibold text-fuchsia-300 underline decoration-fuchsia-300/40 underline-offset-2 hover:text-fuchsia-200">{link[1]}</a>;
        }
      } catch { /* Render malformed links as plain text. */ }
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return <code key={index} className="rounded-md bg-neutral-100 px-1.5 py-0.5 font-mono text-[0.9em] text-primary-800">{token.slice(1, -1)}</code>;
    }
    if (token.startsWith('**') && token.endsWith('**')) {
      return <strong key={index} className="font-extrabold text-neutral-900">{token.slice(2, -2)}</strong>;
    }
    if (token.startsWith('*') && token.endsWith('*')) {
      return <em key={index}>{token.slice(1, -1)}</em>;
    }
    return <span key={index}>{token}</span>;
  });
}

export function MarkdownRenderer({ source }: { source: string }) {
  const lines = source.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) { index += 1; continue; }

    if (line.trim().startsWith('```')) {
      const codeLines: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith('```')) {
        codeLines.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      blocks.push(<pre key={`code-${index}`} dir="ltr" className="my-2 overflow-x-auto rounded-xl bg-neutral-950 p-3 text-left text-xs leading-6 text-neutral-100"><code>{codeLines.join('\n')}</code></pre>);
      continue;
    }

    const heading = /^(#{1,3})\s+(.+)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      const content = renderInlineMarkdown(heading[2]);
      blocks.push(level === 1
        ? <h3 key={`heading-${index}`} className="my-2 text-lg font-extrabold text-neutral-900">{content}</h3>
        : level === 2
          ? <h4 key={`heading-${index}`} className="my-2 text-base font-bold text-neutral-900">{content}</h4>
          : <h5 key={`heading-${index}`} className="my-2 text-sm font-bold text-neutral-800">{content}</h5>);
      index += 1;
      continue;
    }

    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\s*[-*]\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*[-*]\s+/, ''));
        index += 1;
      }
      blocks.push(<ul key={`list-${index}`} className="my-2 list-inside list-disc space-y-1 pr-1 text-sm leading-7 text-neutral-700">{items.map((item, itemIndex) => <li key={itemIndex}>{renderInlineMarkdown(item)}</li>)}</ul>);
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quote: string[] = [];
      while (index < lines.length && /^>\s?/.test(lines[index])) {
        quote.push(lines[index].replace(/^>\s?/, ''));
        index += 1;
      }
      blocks.push(<blockquote key={`quote-${index}`} className="my-2 border-r-2 border-primary-400 pr-3 text-sm leading-7 text-neutral-600">{quote.map((item, itemIndex) => <p key={itemIndex}>{renderInlineMarkdown(item)}</p>)}</blockquote>);
      continue;
    }

    const paragraph: string[] = [];
    while (index < lines.length && lines[index].trim() && !/^(#{1,3})\s+/.test(lines[index]) && !/^\s*[-*]\s+/.test(lines[index]) && !/^>\s?/.test(lines[index]) && !lines[index].trim().startsWith('```')) {
      paragraph.push(lines[index]);
      index += 1;
    }
    blocks.push(<p key={`paragraph-${index}`} className="my-1 whitespace-pre-wrap break-words text-sm leading-7 text-neutral-700">{renderInlineMarkdown(paragraph.join('\n'))}</p>);
  }

  return <div className="min-h-24 flex-1 break-words">{blocks.length ? blocks : <p className="text-sm text-neutral-400">این یادداشت هنوز محتوایی ندارد.</p>}</div>;
}

