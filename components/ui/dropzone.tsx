"use client";

import { FileInput, FileInputDropzone, FileInputItem, FileInputItemRemove, FileInputList, FileInputTrigger } from "@ui-sdk/react/file-input";
import { FileText, Upload, X } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { buttonClass } from "./button";

/** Takes what `FileInput` takes, such as `value`, `onValueChange`, `accept`, `maxSize`, `onReject` and `name`. */
export type DropzoneProps = Omit<ComponentProps<typeof FileInput>, "children" | "className" | "title"> & {
  title?: React.ReactNode;
  browseLabel?: React.ReactNode;
  className?: string;
  fill?: boolean;
};

/** File rows are 56px in every state, so finishing an upload moves nothing. */
export function Dropzone({ title = "Drop files here", browseLabel = "Browse files", multiple = true, className, fill, ...props }: DropzoneProps) {
  return (
    <FileInput aria-label="Attachments" {...props} multiple={multiple} className={cn("flex w-full max-w-96 flex-col gap-2", fill && "max-w-none", className)}>
      <FileInputDropzone className="flex flex-col items-center gap-2 rounded-xl bg-muted p-6 data-dragging:bg-card">
        <Upload aria-hidden className="size-4 text-muted-foreground" />
        <p className="font-medium">{title}</p>
        <FileInputTrigger className={buttonClass("ghost", "sm")}>{browseLabel}</FileInputTrigger>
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
