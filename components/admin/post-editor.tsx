"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

interface PostEditorProps {
  value: string;
  onChange: (content: string) => void;
  disabled?: boolean;
}

export default function PostEditor({
  value,
  onChange,
  disabled = false,
}: PostEditorProps) {
  const [tab, setTab] = useState("write");

  const insertMarkdown = (before: string, after: string = "") => {
    const textarea = document.querySelector(
      "textarea[data-editor]"
    ) as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);
    const newContent =
      value.substring(0, start) +
      before +
      selectedText +
      after +
      value.substring(end);

    onChange(newContent);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => insertMarkdown("# ", "")}
          disabled={disabled}
          className="px-3 py-1 text-sm border rounded hover:bg-muted disabled:opacity-50"
        >
          H1
        </button>
        <button
          type="button"
          onClick={() => insertMarkdown("## ", "")}
          disabled={disabled}
          className="px-3 py-1 text-sm border rounded hover:bg-muted disabled:opacity-50"
        >
          H2
        </button>
        <button
          type="button"
          onClick={() => insertMarkdown("**", "**")}
          disabled={disabled}
          className="px-3 py-1 text-sm border rounded hover:bg-muted disabled:opacity-50"
        >
          Bold
        </button>
        <button
          type="button"
          onClick={() => insertMarkdown("*", "*")}
          disabled={disabled}
          className="px-3 py-1 text-sm border rounded hover:bg-muted disabled:opacity-50"
        >
          Italic
        </button>
        <button
          type="button"
          onClick={() => insertMarkdown("[", "](url)")}
          disabled={disabled}
          className="px-3 py-1 text-sm border rounded hover:bg-muted disabled:opacity-50"
        >
          Link
        </button>
        <button
          type="button"
          onClick={() => insertMarkdown("```\n", "\n```")}
          disabled={disabled}
          className="px-3 py-1 text-sm border rounded hover:bg-muted disabled:opacity-50"
        >
          Code
        </button>
        <button
          type="button"
          onClick={() => insertMarkdown("- ", "")}
          disabled={disabled}
          className="px-3 py-1 text-sm border rounded hover:bg-muted disabled:opacity-50"
        >
          List
        </button>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="write">Write</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>

        <TabsContent value="write" className="mt-4">
          <Textarea
            data-editor
            value={value}
            onChange={(e) => onChange(e.target.value)}
            disabled={disabled}
            placeholder="Write your post in Markdown..."
            className="min-h-[500px] font-mono text-sm"
          />
        </TabsContent>

        <TabsContent value="preview" className="mt-4">
          <div className="min-h-[500px] rounded-lg border bg-card p-6 prose dark:prose-invert prose-sm max-w-none">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeRaw]}
              components={{
                a: ({ node, ...props }) => (
                  <a {...props} target="_blank" rel="noopener noreferrer" />
                ),
                code: ({ node, inline, ...props }) =>
                  inline ? (
                    <code className="bg-muted px-2 py-1 rounded text-sm" {...props} />
                  ) : (
                    <code className="bg-muted p-4 rounded block overflow-x-auto text-sm" {...props} />
                  ),
                h1: ({ node, ...props }) => (
                  <h1 className="text-3xl font-bold mt-6 mb-4" {...props} />
                ),
                h2: ({ node, ...props }) => (
                  <h2 className="text-2xl font-bold mt-5 mb-3" {...props} />
                ),
                h3: ({ node, ...props }) => (
                  <h3 className="text-xl font-bold mt-4 mb-2" {...props} />
                ),
                p: ({ node, ...props }) => (
                  <p className="leading-7 my-4" {...props} />
                ),
              }}
            >
              {value || "Nothing to preview yet..."}
            </ReactMarkdown>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
