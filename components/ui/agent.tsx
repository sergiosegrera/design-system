"use client";

import { FileInput, FileInputDropzone, FileInputItem, FileInputItemRemove, FileInputList, FileInputTrigger } from "@ui-sdk/react/file-input";
import { Copy, FileText, Terminal, Upload, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { ScrollArea } from "./scroll-area";
import { Button, buttonClass } from "./button";

export function ToolCall({ verb, target }: { verb: string; target: string }) {
  return (
    <p className="flex items-center gap-2 text-xs text-muted-foreground">
      <Terminal aria-hidden className="size-3.5" />
      <span className="font-medium">{verb}</span>
      <span>{target}</span>
    </p>
  );
}

const keywords = /(\b(?:const|let|for|of|if|await|return|function|import|from)\b|"[^"]*"|\b\w+(?=\())/g;

const tone = (token: string) => (token.startsWith('"') ? "text-accent-green" : /^(const|let|for|of|if|await|return|function|import|from)$/.test(token) ? "text-accent-purple" : "text-accent-blue");

export function CodeBlock({ file, code, className }: { file: string; code: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <figure className={cn("w-full max-w-120 rounded-lg bg-muted p-3", className)}>
      <figcaption className="flex items-center justify-between text-xs text-muted-foreground">
        {file}
        <button type="button" onClick={() => navigator.clipboard.writeText(code).then(() => setCopied(true))} className="touch-target relative -my-1 flex h-6 items-center gap-1">
          <Copy aria-hidden className="size-3" />
          {copied ? "Copied" : "Copy"}
        </button>
      </figcaption>
      <ScrollArea label={file} className="mt-2">
        <pre className="font-mono text-xs leading-5">
          {code.split(keywords).map((part, index) => (index % 2 ? <span key={index} className={tone(part)}>{part}</span> : part))}
        </pre>
      </ScrollArea>
    </figure>
  );
}

export function PermissionCard({ question, command }: { question: string; command: string }) {
  const [answer, setAnswer] = useState<string>();
  return (
    <div className="w-full max-w-120 rounded-xl bg-muted p-3">
      <p className="flex items-center gap-2 font-medium">
        <Terminal aria-hidden className="size-4 text-muted-foreground" />
        {question}
      </p>
      <pre className="mt-3 rounded-lg bg-sheet px-3 py-2 font-mono text-xs">{command}</pre>
      <div className="mt-3 flex h-7 items-center justify-end gap-1">
        {answer ? (
          <p role="status" className="text-xs text-muted-foreground">{answer}</p>
        ) : (
          <>
            <Button variant="ghost" size="sm" onClick={() => setAnswer("Denied")}>Deny</Button>
            <Button variant="ghost" size="sm" onClick={() => setAnswer("Always allowed")}>Always allow</Button>
            <Button size="sm" onClick={() => setAnswer("Allowed once")}>Allow once</Button>
          </>
        )}
      </div>
    </div>
  );
}

export function QuestionCard({ question, options }: { question: string; options: string[] }) {
  const [picked, setPicked] = useState(0);
  return (
    <fieldset className="w-full max-w-120 rounded-xl bg-muted p-3">
      <legend className="sr-only">{question}</legend>
      <p aria-hidden className="mb-3 px-1 font-medium">{question}</p>
      <div className="flex flex-col gap-0.5">
        {options.map((option, index) => (
          <label key={option} className="flex h-8 cursor-pointer items-center gap-2 rounded-lg bg-sheet px-2 has-focus-visible:outline-2 pointer-coarse:h-11">
            <input type="radio" name={question} checked={picked === index} onChange={() => setPicked(index)} className="sr-only" />
            <span className={cn("numeric grid size-5 place-items-center rounded-sm text-xs", picked === index ? "bg-foreground text-background" : "bg-card text-muted-foreground")}>{index + 1}</span>
            {option}
          </label>
        ))}
      </div>
      <div className="mt-3 flex justify-end gap-1">
        <Button variant="ghost" size="sm">Type instead</Button>
        <Button size="sm">Next</Button>
      </div>
    </fieldset>
  );
}

/** File rows are 56px in every state, so finishing an upload moves nothing. */
export function Dropzone() {
  return (
    <FileInput multiple aria-label="Attachments" className="flex w-full max-w-96 flex-col gap-2">
      <FileInputDropzone className="flex flex-col items-center gap-2 rounded-xl bg-muted p-6 data-dragging:bg-card">
        <Upload aria-hidden className="size-4 text-muted-foreground" />
        <p className="font-medium">Drop files here</p>
        <FileInputTrigger className={buttonClass("ghost", "sm")}>Browse files</FileInputTrigger>
      </FileInputDropzone>
      <FileInputList aria-label="Files" className="flex flex-col gap-2">
        <FileInputItem className="flex h-14 items-center gap-3 rounded-lg bg-muted px-3">
          {({ file }: { file: File }) => (
            <>
              <FileText aria-hidden className="size-4 text-muted-foreground" />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{file.name}</span>
                <span className="numeric block text-xs text-muted-foreground">{Math.ceil(file.size / 1024)} KB</span>
              </span>
              <FileInputItemRemove aria-label={`Remove ${file.name}`} className={buttonClass("ghost", "icon-sm")}>
                <X className="size-4" />
              </FileInputItemRemove>
            </>
          )}
        </FileInputItem>
      </FileInputList>
    </FileInput>
  );
}
