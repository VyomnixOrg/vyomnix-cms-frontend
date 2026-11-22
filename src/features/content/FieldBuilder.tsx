"use client";
import { Button } from "@/common/components/ui/button";
import { fieldKeyFromLabel } from "@/common/utils/identifiers";
import type { ContentType, Field, FieldConfig, FieldType } from "./api";

const options: { value: FieldType; label: string }[] = [
  { value: "text", label: "Text" }, { value: "longText", label: "Long text" }, { value: "number", label: "Number" }, { value: "boolean", label: "Boolean" }, { value: "color", label: "Color" }, { value: "date", label: "Date" }, { value: "enum", label: "Enum" }, { value: "media", label: "Media (image)" }, { value: "reference", label: "Reference" }, { value: "json", label: "JSON" }, { value: "array", label: "Array" }, { value: "seo", label: "SEO" },
];
const inputClass = "w-full rounded-md border bg-background px-3 py-2 text-sm";
const arrayTypes = options.filter(option => !["array", "seo", "longText"].includes(option.value));
export function FieldBuilder({ fields, onChange, models = [], lockedKeys = [] }: { fields: Field[]; onChange: (fields: Field[]) => void; models?: ContentType[]; lockedKeys?: string[] }) {
  const update = (index: number, patch: Partial<Field>) => onChange(fields.map((field, i) => i === index ? { ...field, ...patch } : field));
  const config = (index: number, patch: FieldConfig) => update(index, { config: { ...fields[index].config, ...patch } });
  return <div className="space-y-3">
    <div className="flex items-center justify-between"><h3 className="font-medium">Fields</h3><Button type="button" variant="outline" onClick={() => onChange([...fields, { key: "", label: "", type: "text", required: false, config: {} }])}>Add field</Button></div>
    {fields.map((field, index) => <div key={index} className="space-y-3 rounded-lg border p-3">
      <div className="grid gap-2 sm:grid-cols-[1fr_1fr_1fr_auto_auto]"><label className="text-xs">Label<input className={inputClass} value={field.label} onChange={e => update(index, { label: e.target.value, ...(!lockedKeys.includes(field.key) && (!field.key || field.key === fieldKeyFromLabel(field.label)) ? { key: fieldKeyFromLabel(e.target.value) } : {}) })} placeholder="Hero title" /></label><label className="text-xs">API key<input className={inputClass} value={field.key} onChange={e => update(index, { key: e.target.value })} placeholder="heroTitle" /></label><label className="text-xs">Type<select className={inputClass} value={field.type} onChange={e => update(index, { type: e.target.value as FieldType, config: {} })}>{options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label><label className="flex items-end gap-2 pb-2 text-sm"><input type="checkbox" checked={field.required} onChange={e => update(index, { required: e.target.checked })} />Required</label><Button type="button" variant="outline" onClick={() => onChange(fields.filter((_, i) => i !== index))}>Remove</Button></div>
      {(field.type === "enum" || (field.type === "array" && field.config?.itemType === "enum")) && <label className="block text-xs">Options <input className={inputClass} value={(field.config?.options ?? []).join(", ")} onChange={e => config(index, { options: e.target.value.split(",").map(value => value.trim()).filter(Boolean) })} placeholder="Draft, Published, Archived" /></label>}
      {(field.type === "reference" || (field.type === "array" && field.config?.itemType === "reference")) && <label className="block text-xs">Target model<select className={inputClass} value={field.config?.targetTypeId ?? ""} onChange={e => config(index, { targetTypeId: e.target.value })}><option value="">Choose a model</option>{models.map(model => <option key={model.id} value={model.id}>{model.name}</option>)}</select></label>}
      {field.type === "array" && <label className="block text-xs">Item type<select className={inputClass} value={field.config?.itemType ?? ""} onChange={e => config(index, { itemType: e.target.value as FieldType, options: [], targetTypeId: "" })}><option value="">Choose an item type</option>{arrayTypes.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>}
      {field.type === "seo" && <p className="text-xs text-muted-foreground">Includes title, description, canonical URL, no-index, and Open Graph image.</p>}
    </div>)}
  </div>;
}
