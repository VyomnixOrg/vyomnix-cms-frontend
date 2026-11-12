import type { Metadata } from "next";
import { DemoSite } from "../demo-sites/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Clothing Store Demo | Vinyas", description: "A clothing store website powered by published Vinyas content." };
export default function ClothingStoreDemoPage() { return <DemoSite kind="clothing" />; }
