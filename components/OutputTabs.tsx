"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CodeBlock from "@/components/CodeBlock";

interface OutputTabsProps {
  schema?: object;
  typescript?: string;
  python?: string;
}

export default function OutputTabs({
  schema,
  typescript,
  python,
}: OutputTabsProps) {
  const tabs = [
    {
      id: "schema",
      label: "JSON Schema",
      content: schema ? JSON.stringify(schema, null, 2) : null,
    },
    {
      id: "typescript",
      label: "TypeScript",
      content: typescript || null,
    },
    {
      id: "python",
      label: "Python",
      content: python || null,
    },
  ];

  const availableTabs = tabs.filter((tab) => tab.content !== null);

  if (availableTabs.length === 0) {
    return (
      <div className="border rounded-lg p-8 bg-card text-center shadow-sm">
        <p className="text-muted-foreground">No output generated</p>
      </div>
    );
  }

  return (
    <div className="border rounded-lg bg-card shadow-sm h-full">
      <Tabs defaultValue={availableTabs[0].id} className="h-full flex flex-col">
        <TabsList className="w-full justify-start rounded-none border-b bg-background">
          {availableTabs.map((tab) => (
            <TabsTrigger key={tab.id} value={tab.id}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {availableTabs.map((tab) => (
          <TabsContent
            key={tab.id}
            value={tab.id}
            className="flex-1 p-4 overflow-auto">
            {tab.content && <CodeBlock code={tab.content} language={tab.id} />}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
