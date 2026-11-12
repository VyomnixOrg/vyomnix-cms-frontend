import type { Metadata } from "next";
import { DemoSite } from "../demo-sites/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Restaurant Demo | Vinyas", description: "A restaurant website powered by published Vinyas content." };
export default function RestaurantDemoPage() { return <DemoSite kind="restaurant" />; }
