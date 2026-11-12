import type { Metadata } from "next";
import { DemoSite } from "../demo-sites/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Restaurant Demo | Vyomnix CMS", description: "A restaurant website powered by published Vyomnix CMS content." };
export default function RestaurantDemoPage() { return <DemoSite kind="restaurant" />; }
