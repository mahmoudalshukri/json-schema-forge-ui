"use client";

import { useState } from "react";
import JsonInput from "@/components/JsonInput";
import OutputTabs from "@/components/OutputTabs";
import OptionsBar from "@/components/OptionsBar";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ThemeToggle } from "@/components/ThemeToggle";

interface GenerateResponse {
  schema?: object;
  typescript?: string;
  python?: string;
}

export default function Home() {
  const [jsonInput, setJsonInput] = useState(
    `{
  "name": "Alice",
  "age": 30,
  "email": "alice@example.com"
}`,
  );

  const [outputs, setOutputs] = useState<string[]>(["schema", "ts", "py"]);
  const [rootName, setRootName] = useState("Root");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<GenerateResponse | null>(null);

  const handleGenerate = async () => {
    setError(null);
    setLoading(true);

    try {
      // Parse JSON input
      let samples: any[];
      try {
        const parsed = JSON.parse(jsonInput);
        samples = Array.isArray(parsed) ? parsed : [parsed];
      } catch (e) {
        throw new Error("Invalid JSON input. Please check your syntax.");
      }

      // API URL (use environment variable)
      const apiBase =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

      const response = await fetch(`${apiBase}/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          samples,
          outputs,
          rootName,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Generation failed");
      }

      const data = await response.json();
      setResults(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6 bg-background">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <header className="border-b bg-card shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">
                  JSON Schema Forge
                </h1>
                <p className="text-sm text-muted-foreground mt-2">
                  Generate JSON Schema, TypeScript types, and Pydantic models
                  from JSON samples
                </p>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </header>

        {/* Options Bar */}
        <OptionsBar
          rootName={rootName}
          onRootNameChange={setRootName}
          outputs={outputs}
          onOutputsChange={setOutputs}
          loading={loading}
          onGenerate={handleGenerate}
        />

        {/* Error Display */}
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* JSON Input */}
          <JsonInput value={jsonInput} onChange={setJsonInput} />

          {/* Output */}
          {results ? (
            <OutputTabs
              schema={results.schema}
              typescript={results.typescript}
              python={results.python}
            />
          ) : (
            <div className="border rounded-lg p-8 bg-card shadow-sm h-full flex items-center justify-center text-center">
              <p className="text-muted-foreground">
                Enter JSON and click{" "}
                <span className="font-semibold">Generate</span> to see results.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
