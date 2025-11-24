"use client";

interface JsonInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function JsonInput({ value, onChange }: JsonInputProps) {
  return (
    <div className="border rounded-lg p-4 bg-card shadow-sm h-full">
      <label
        htmlFor="json-input"
        className="block text-sm font-medium mb-2 text-foreground">
        JSON Input
      </label>

      <p className="text-xs text-muted-foreground mb-3">
        Paste your JSON sample(s) here. Supports a single object or an array of
        objects.
      </p>

      <textarea
        id="json-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-[500px] font-mono text-sm rounded-md border bg-background border-muted p-3 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none resize-none"
        placeholder='{"name": "Alice", "age": 30}'
        spellCheck={false}
      />
    </div>
  );
}
