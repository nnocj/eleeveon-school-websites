import type { Metadata } from "next";
import { ProductPage } from "@/app/components/eleeveon/Corporate";
export const metadata: Metadata = {title: "Eleeveon Worlds | Eleeveon", description: "Explore simulated worlds, develop skills and discover new experiences.", alternates: {canonical: "https://eleeveon.com/worlds"}};
export default function Page() { return <ProductPage slug="worlds"/>; }
