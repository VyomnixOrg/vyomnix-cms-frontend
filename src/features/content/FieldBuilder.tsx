"use client";

import { Button } from "@/common/components/ui/button";
import { fieldKeyFromLabel } from "@/common/utils/identifiers";
import type { ContentType, Field, FieldConfig, FieldType } from "./api";
import styles from "./content-models.module.css";

const options: { value: FieldType; label: string }[] = [
  { value: "text", label: "Text" }, { value: "longText", label: "Long text" }, { value: "number", label: "Number" }, { value: "boolean", label: "Boolean" }, { value: "date", label: "Date" }, { value: "image", label: "Image" }, { value: "images", label: "Multiple images" }, { value: "color", label: "Color" }, { value: "enum", label: "Enum" }, { value: "media", label: "Media (image)" }, { value: "reference", label: "Reference" }, { value: "json", label: "JSON" }, { value: "array", label: "Array" }, { value: "seo", label: "SEO" },
];
const inputClass = "w-full rounded-md border bg-background px-3 py-2 text-sm";
const arrayTypes = options.filter(option => !["array", "seo", "image", "images"].includes(option.value));

export function FieldBuilder({ fields, onChange, models = [], lockedKeys = [], appearance = "default" }: { fields: Field[]; onChange: (fields: Field[]) => void; models?: ContentType[]; lockedKeys?: string[]; appearance?: "default" | "model" }) {
  const styled = appearance === "model";
  const update = (index: number, patch: Partial<Field>) => onChange(fields.map((field, i) => i === index ? { ...field, ...patch } : field));
  const config = (index: number, patch: FieldConfig) => update(index, { config: { ...fields[index].config, ...patch } });
  return <div className={styled ? styles.fieldBuilder : "space-y-3"}>
    <div className={styled ? styles.builderHeading : "flex items-center justify-between"}><h3 className="font-medium">Fields</h3><Button className={styled ? styles.secondaryButton : ""} type="button" variant="outline" onClick={() => onChange([...fields, { key: "", label: "", type: "text", required: false, config: {} }])}>Add field</Button></div>
    {fields.map((field, index) => <div key={index} role="group" aria-label={`Field ${index + 1}`} className={styled ? styles.fieldRow : "space-y-3 rounded-lg border p-3"}>
      <div className={styled ? styles.fieldColumns : "grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]"}>
        <label className="text-xs">Label<input required className={styled ? "" : inputClass} value={field.label} onChange={event => update(index, { label: event.target.value, ...(!lockedKeys.includes(field.key) && (!field.key || field.key === fieldKeyFromLabel(field.label)) ? { key: fieldKeyFromLabel(event.target.value) } : {}) })} placeholder="Title" /></label>
        <label className="text-xs">API Key<input required pattern="[a-z][a-zA-Z0-9]*" title="Use a camelCase key starting with a lowercase letter" className={styled ? "" : inputClass} value={field.key} onChange={event => update(index, { key: event.target.value })} placeholder="title" /></label>
        <label className="text-xs">Type<select className={styled ? "" : inputClass} value={field.type} onChange={event => update(index, { type: event.target.value as FieldType, config: {} })}>{options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
        <div className={styled ? styles.fieldActions : "flex flex-col gap-3"}><Button className={styled ? styles.secondaryButton : ""} type="button" variant="outline" disabled={fields.length === 1} title={fields.length === 1 ? "A model needs at least one field" : undefined} onClick={() => onChange(fields.filter((_, i) => i !== index))}>Remove</Button><label className={styled ? styles.required : "flex items-center gap-2 text-sm"}><input type="checkbox" checked={field.required} onChange={event => update(index, { required: event.target.checked })} />Required</label></div>
      </div>
      {(field.type === "enum" || (field.type === "array" && field.config?.itemType === "enum")) && <div className={styled ? styles.fieldConfig : "mt-3"}><label className="block text-xs">Options<input required className={styled ? "" : inputClass} value={(field.config?.options ?? []).join(", ")} onChange={event => config(index, { options: event.target.value.split(",").map(value => value.trim()) })} placeholder="Draft, Published, Archived" /></label></div>}
      {(field.type === "reference" || (field.type === "array" && field.config?.itemType === "reference")) && <div className={styled ? styles.fieldConfig : "mt-3"}><label className="block text-xs">Target model<select required className={styled ? "" : inputClass} value={field.config?.targetTypeId ?? ""} onChange={event => config(index, { targetTypeId: event.target.value })}><option value="">Choose a model</option>{models.map(model => <option key={model.id} value={model.id}>{model.name}</option>)}</select></label></div>}
      {field.type === "array" && <div className={styled ? styles.fieldConfig : "mt-3"}><label className="block text-xs">Item type<select required className={styled ? "" : inputClass} value={field.config?.itemType ?? ""} onChange={event => config(index, { itemType: event.target.value as FieldType, options: [], targetTypeId: "" })}><option value="">Choose an item type</option>{arrayTypes.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label></div>}
      {field.type === "seo" && <div className={styled ? styles.fieldConfig : "mt-3"}><p className="text-xs text-muted-foreground">Includes title, description, canonical URL, no-index, and Open Graph image.</p></div>}
    </div>)}
  </div>;
}
