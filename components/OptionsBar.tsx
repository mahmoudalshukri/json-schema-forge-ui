"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

interface OptionsBarProps {
  rootName: string;
  onRootNameChange: (name: string) => void;
  outputs: string[];
  onOutputsChange: (outputs: string[]) => void;
  loading: boolean;
  onGenerate: () => void;
}

export default function OptionsBar({
  rootName,
  onRootNameChange,
  outputs,
  onOutputsChange,
  loading,
  onGenerate,
}: OptionsBarProps) {
  const handleOutputToggle = (output: string) => {
    if (outputs.includes(output)) {
      onOutputsChange(outputs.filter((o) => o !== output));
    } else {
      onOutputsChange([...outputs, output]);
    }
  };

  return (
    <div className="border rounded-lg p-4 bg-card shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
        {/* Root Name Input */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="root-name">Root Name</Label>
          <Input
            id="root-name"
            type="text"
            value={rootName}
            onChange={(e) => onRootNameChange(e.target.value)}
            placeholder="Root"
            className="w-48"
          />
        </div>

        {/* Output Checkboxes */}
        <div className="flex flex-col gap-2">
          <Label>Generate</Label>

          <div className="flex items-center gap-6">
            {/* Schema */}
            <div className="flex items-center gap-2">
              <Checkbox
                id="schema"
                checked={outputs.includes("schema")}
                onCheckedChange={() => handleOutputToggle("schema")}
              />
              <Label
                htmlFor="schema"
                className="cursor-pointer font-normal text-sm">
                JSON Schema
              </Label>
            </div>

            {/* TS */}
            <div className="flex items-center gap-2">
              <Checkbox
                id="ts"
                checked={outputs.includes("ts")}
                onCheckedChange={() => handleOutputToggle("ts")}
              />
              <Label
                htmlFor="ts"
                className="cursor-pointer font-normal text-sm">
                TypeScript
              </Label>
            </div>

            {/* Python */}
            <div className="flex items-center gap-2">
              <Checkbox
                id="py"
                checked={outputs.includes("py")}
                onCheckedChange={() => handleOutputToggle("py")}
              />
              <Label
                htmlFor="py"
                className="cursor-pointer font-normal text-sm">
                Python
              </Label>
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <Button
          onClick={onGenerate}
          disabled={loading || outputs.length === 0}
          className="sm:w-auto w-full">
          {loading ? "Generating..." : "Generate"}
        </Button>
      </div>
    </div>
  );
}
