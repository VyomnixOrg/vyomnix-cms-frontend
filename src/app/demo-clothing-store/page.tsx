import type { Metadata } from "next";
import { DemoSite } from "../demo-sites/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Clothing Store Demo | Vyomnix CMS", description: "A clothing store website powered by published Vyomnix CMS content." };
export default function ClothingStoreDemoPage() { return <DemoSite kind="clothing" />; }
