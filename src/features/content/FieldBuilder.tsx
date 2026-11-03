"use client";
import { Button } from "@/common/components/ui/button";
import type { Field, FieldType } from "./api";

const options: { value: FieldType; label: string }[] = [
  { value: "text", label: "Short text" }, { value: "longText", label: "Long text" },
  { value: "number", label: "Number" }, { value: "boolean", label: "Yes / no" },
  { value: "date", label: "Date" }, { value: "image", label: "Image" },
  { value: "images", label: "Multiple images" },
];
const inputClass = "w-full rounded-md border bg-background px-3 py-2 text-sm";
export function FieldBuilder({ fields, onChange }: { fields: Field[]; onChange: (fields: Field[]) => void }) {
  const update = (index: number, patch: Partial<Field>) => onChange(fields.map((field, i) => i === index ? { ...field, ...patch } : field));
  return <div className="space-y-3">
    <div className="flex items-center justify-between"><h3 className="font-medium">Fields</h3><Button type="button" variant="outline" onClick={() => onChange([...fields, { key: "", label: "", type: "text", required: false }])}>Add field</Button></div>
    {fields.map((field, index) => <div key={index} className="grid gap-2 rounded-lg border p-3 sm:grid-cols-[1fr_1fr_1fr_auto_auto]">
      <label className="text-xs">Key<input className={inputClass} value={field.key} onChange={e => update(index, { key: e.target.value })} placeholder="heroTitle" /></label>
      <label className="text-xs">Label<input className={inputClass} value={field.label} onChange={e => update(index, { label: e.target.value })} placeholder="Hero title" /></label>
      <label className="text-xs">Type<select className={inputClass} value={field.type} onChange={e => update(index, { type: e.target.value as FieldType })}>{options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
      <label className="flex items-end gap-2 pb-2 text-sm"><input type="checkbox" checked={field.required} onChange={e => update(index, { required: e.target.checked })} />Required</label>
      <Button type="button" variant="outline" onClick={() => onChange(fields.filter((_, i) => i !== index))}>Remove</Button>
    </div>)}
  </div>;
}
