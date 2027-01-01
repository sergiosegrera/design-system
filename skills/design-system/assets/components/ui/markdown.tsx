import { streamingMarkdownExtension } from "@tanstack/markdown/extensions/streaming";
import { ScrollArea } from "./scroll-area";
import { Markdown as MarkdownBase, type MarkdownComponentProps } from "@tanstack/markdown/react";
import { isValidElement } from "react";
import { cn } from "@/lib/cn";
import { CodeBlock } from "./code-block";

type Code = { className?: string; children?: string };

/** A fence becomes a code block, named by its language. A `diff` fence shows its added and removed lines. */
function Pre({ children }: MarkdownComponentProps<"pre">) {
  if (!isValidElement<Code>(children)) return <pre>{children}</pre>;
  const lang = children.props.className?.replace("language-", "") ?? "plaintext";
  return <CodeBlock className="max-w-none" file={lang === "plaintext" ? "text" : lang} lang={lang} diff={lang === "diff"} code={String(children.props.children).replace(/\n$/, "")} />;
}

const anchor = (Tag: React.ElementType) =>
  function Anchor(props: MarkdownComponentProps<"a">) {
    return <Tag {...props} className="text-accent-blue underline underline-offset-2" />;
  };

// The house type: Newsreader from 24px up, reading text 12 on 20, section headings 14.
const components = {
  h1: (props: MarkdownComponentProps<"h1">) => <h1 {...props} className="font-serif text-2xl leading-8" />,
  h2: (props: MarkdownComponentProps<"h2">) => <h2 {...props} className="pt-3 text-sm font-medium" />,
  h3: (props: MarkdownComponentProps<"h3">) => <h3 {...props} className="pt-1 text-xs font-medium" />,
  p: (props: MarkdownComponentProps<"p">) => <p {...props} className="leading-5" />,
  ul: (props: MarkdownComponentProps<"ul">) => <ul {...props} className="flex list-disc flex-col gap-1 pl-4 leading-5 marker:text-muted-foreground" />,
  ol: (props: MarkdownComponentProps<"ol">) => <ol {...props} className="numeric flex list-decimal flex-col gap-1 pl-4 leading-5 marker:text-muted-foreground" />,
  blockquote: (props: MarkdownComponentProps<"blockquote">) => <blockquote {...props} className="rounded-lg bg-muted px-3 py-2 text-muted-foreground" />,
  code: (props: MarkdownComponentProps<"code">) => <code {...props} className={cn("rounded-sm bg-muted px-1 py-0.5 font-mono", props.className)} />,
  a: anchor("a"),
  pre: Pre,
  hr: () => <div role="separator" className="mx-auto h-px w-12 bg-border" />,
  table: (props: MarkdownComponentProps<"table">) => (
    <ScrollArea label="Table">
      <table {...props} className="w-full text-left [&_td]:h-8 [&_td]:px-2 [&_th]:h-8 [&_th]:bg-muted [&_th]:px-2 [&_th]:font-normal [&_th]:text-muted-foreground [&_th:first-child]:rounded-l-lg [&_th:last-child]:rounded-r-lg" />
    </ScrollArea>
  ),
  img: (props: MarkdownComponentProps<"img">) => (
    // Its size isn't known ahead, so an image loader has nothing to work from.
    // eslint-disable-next-line nextjs/no-img-element, jsx-a11y/alt-text
    <img {...props} className="max-w-full rounded-lg" />
  ),
};

const alphanumeric = /[\p{L}\p{N}]/u;

/** Where the last block that can hold inline syntax starts, or -1 when the text ends inside code. */
function lastBlock(source: string) {
  let fence = "";
  let start = 0;
  let offset = 0;
  let afterBlank = true;
  let code = false;
  for (const line of source.split("\n")) {
    const marks = /^[ \t>]*(?:(?:[-*+]|\d+[.)])[ \t]+)?(`{3,}|~{3,})(.*)$/.exec(line);
    const blank = /^[ \t>]*$/.test(line);
    if (fence) {
      if (marks && marks[1]!.startsWith(fence) && !marks[2]!.trim()) fence = "";
      start = offset + line.length + 1;
      afterBlank = true;
    } else if (marks && !(marks[1]![0] === "`" && marks[2]!.includes("`"))) {
      fence = marks[1]!;
    } else if (blank) {
      start = offset + line.length + 1;
      afterBlank = true;
      code = false;
    } else {
      const item = /^[ \t>]*(?:[-*+]|\d+[.)])[ \t]/.test(line);
      if (afterBlank) code = !item && /^(?: {4}|\t)/.test(line);
      if (item || /^[ \t>]*(?:#{1,6}[ \t]|\|)/.test(line) || /^ {0,3}#{1,6}[ \t]/.test(source.slice(start, offset))) start = offset;
      // Each table cell is its own run of text.
      if (/^[ \t>]*\|/.test(line)) start = offset + Math.max(0, line.replace(/`[^`]*`/g, (span) => "_".repeat(span.length)).lastIndexOf("|"));
      afterBlank = false;
    }
    offset += line.length + 1;
  }
  return fence || code ? -1 : Math.min(start, source.length);
}

/** Closes or hides the syntax that is only half written, leaving code as it is. */
function completeInline(text: string) {
  // Markers that open the block, such as a bullet, are not emphasis.
  const prefix = /^[ \t>|]*(?:(?:[-*+]|\d+[.)])(?:[ \t]+|$))?(?:#{1,6}[ \t]+)?/.exec(text)![0];
  if (/^[ \t>]*([*_-])(?:[ \t]*\1){2,}[ \t]*$/.test(text)) return text;
  let out = prefix;
  let open: { mark: string; size: number; at: number }[] = [];
  let brackets: number[] = [];
  let closeCode = "";
  let index = prefix.length;
  while (index < text.length) {
    const char = text[index];
    let end = index + 1;
    if (char === "\\") {
      out += text.slice(index, index + 2);
      index += 2;
      continue;
    }
    while ((char === "`" || char === "*" || char === "_" || char === "~") && text[end] === char) end++;
    const run = text.slice(index, end);
    if (char === "`") {
      const closing = new RegExp(`(?<!\`)${run}(?!\`)`).exec(text.slice(end));
      if (closing) {
        const past = end + closing.index + run.length;
        out += text.slice(index, past);
        index = past;
        continue;
      }
      const rest = text.slice(end).trimEnd();
      if (!rest) break;
      out += run + rest;
      // Part of the closing run may already be here.
      closeCode = run.slice(Math.min(/`*$/.exec(rest)![0].length, run.length - 1));
      break;
    }
    const url = /^https?:\/\/[^\s)\]]+/.exec(text.slice(index));
    if (url) {
      out += url[0];
      index += url[0].length;
      continue;
    }
    if (char === "[") brackets.push(out.length);
    if (char === "]" && brackets.length) {
      const at = brackets.pop()!;
      // What was opened inside the label and not closed there stays as written.
      open = open.filter((entry) => entry.at < at);
      if (text[end] === "(") {
        let depth = 0;
        let close = end;
        for (; close < text.length; close++) {
          if (text[close] === "(") depth++;
          if (text[close] === ")" && --depth === 0) break;
        }
        if (close === text.length) {
          // Half an address would lead, or load, somewhere else. A link shows its label until it is whole.
          out = out[at - 1] === "!" ? out.slice(0, at - 1) : out.slice(0, at) + out.slice(at + 1);
          break;
        }
        out += text.slice(index, close + 1);
        index = close + 1;
        continue;
      }
    }
    if (char === "*" || char === "_" || (char === "~" && run.length === 2)) {
      const before = text[index - 1] ?? " ";
      const after = text[end] ?? " ";
      const canClose = !/\s/.test(before) && !(char === "_" && alphanumeric.test(after));
      const canOpen = !/\s/.test(after) && !(char === "_" && alphanumeric.test(before)) && !(/\d/.test(before) && /\d/.test(after));
      let size = run.length;
      while (canClose && size) {
        // Not `findLastIndex`, which needs a newer `lib` than many projects compile with.
        const marks = open.map((entry) => entry.mark);
        let match = open.map((entry) => (entry.size === size ? entry.mark : "")).lastIndexOf(char);
        if (match < 0) match = marks.lastIndexOf(char);
        if (match < 0) break;
        const used = Math.min(size, open[match]!.size);
        open[match]!.size -= used;
        size -= used;
        open = open.slice(0, open[match]!.size ? match + 1 : match);
      }
      if (size && canOpen) open.push({ mark: char, size, at: out.length });
      // A marker with nothing after it yet.
      else if (size === run.length && end === text.length && /\s/.test(before)) break;
    }
    out += run;
    index = end;
  }
  // A label that never closed shows as plain text, and an image waits until it is whole.
  for (const at of brackets.reverse()) {
    const image = out[at - 1] === "!";
    if (image) {
      out = out.slice(0, at - 1);
      open = open.filter((entry) => entry.at < at - 1);
    } else {
      out = out.slice(0, at) + out.slice(at + 1);
      for (const entry of open) if (entry.at > at) entry.at--;
    }
  }
  out = out.trimEnd();
  const closers = open
    .reverse()
    .map(({ mark, size, at }) => {
      if (out.length > at + size) return mark.repeat(size);
      out = out.slice(0, at).trimEnd();
      return "";
    })
    .join("");
  return out + closeCode + closers;
}

function complete(source: string) {
  const start = lastBlock(source);
  return start < 0 ? source : source.slice(0, start) + completeInline(source.slice(start));
}

const extensions = [streamingMarkdownExtension()];

/** Shown instead of an image, so nothing is requested from its address. */
const altText = ({ alt }: MarkdownComponentProps<"img">) => <span className="text-muted-foreground">{alt}</span>;

/**
 * Text written in Markdown, set in the house type. Raw HTML in the source shows as text.
 * Pass `streaming` while a reply is still arriving. Pass `images={false}` for text you don't trust,
 * so that showing it loads nothing.
 */
export function Markdown({ children, className, linkAs, fill, streaming, images = true }: { children: string; className?: string; linkAs?: React.ElementType; fill?: boolean; streaming?: boolean; images?: boolean }) {
  return (
    <div className={cn("flex w-full max-w-140 flex-col gap-3 text-xs", fill && "max-w-none", className)}>
      <MarkdownBase components={{ ...components, ...(linkAs && { a: anchor(linkAs) }), ...(!images && { img: altText }) }} extensions={streaming ? extensions : undefined}>
        {streaming ? complete(children) : children}
      </MarkdownBase>
    </div>
  );
}
