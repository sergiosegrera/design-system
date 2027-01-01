"use client";

import { Tree, TreeGroup, TreeItem, TreeItemIndicator, TreeItemLabel } from "@ui-sdk/react/tree";
import { ChevronRight, FileText, Folder } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export type Node = { name: string; children?: Node[] };

export type FileTreeProps = Omit<ComponentProps<"div">, "children" | "defaultValue" | "defaultChecked" | "onChange" | "onSelect"> & {
  nodes: Node[];
  /** Names the tree for screen readers. */
  label: string;
  /** The selected path, such as `/app/page.tsx`. `null` selects nothing. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  /** The paths of the open folders. */
  expanded?: string[];
  /** The top folders when left out. */
  defaultExpanded?: string[];
  onExpandedChange?: (expanded: string[]) => void;
  /** Runs when a row is pressed or Enter is pressed on it, to open a file. A Promise keeps the row pending. */
  onAction?: (path: string) => unknown;
  /** Takes the full width. */
  fill?: boolean;
};

/** Folders and files. Each row is known by its path of names, starting with `/`. */
export function FileTree({ nodes, label, value, defaultValue, onValueChange, expanded, defaultExpanded, onExpandedChange, onAction, fill, className, ...props }: FileTreeProps) {
  const render = (items: Node[], prefix: string) =>
    items.map((node) => {
      const path = `${prefix}/${node.name}`;
      const Icon = node.children ? Folder : FileText;
      return (
        <TreeItem key={path} value={path}>
          <TreeItemLabel className="group flex h-8 items-center gap-2 rounded-lg px-2 text-muted-foreground pointer-coarse:h-11 hover:bg-muted data-selected:bg-card data-selected:text-foreground">
            {node.children ? (
              <TreeItemIndicator>
                <ChevronRight className="size-3.5 transition-transform group-data-expanded:rotate-90 motion-reduce:transition-none" />
              </TreeItemIndicator>
            ) : (
              <span className="size-3.5" />
            )}
            <Icon aria-hidden className="size-4" />
            {node.name}
          </TreeItemLabel>
          {node.children && <TreeGroup className="pl-4">{render(node.children, path)}</TreeGroup>}
        </TreeItem>
      );
    });
  return (
    <Tree
      aria-label={label}
      {...props}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(next)}
      expanded={expanded}
      defaultExpanded={defaultExpanded ?? nodes.map((node) => `/${node.name}`)}
      onExpandedChange={(next: string[]) => onExpandedChange?.(next)}
      onAction={onAction && ((path: string) => onAction(path))}
      className={cn("w-64", fill && "w-full", className)}
    >
      {render(nodes, "")}
    </Tree>
  );
}
