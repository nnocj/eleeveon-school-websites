import type { Metadata } from "next";
import { ProductPage } from "@/app/components/eleeveon/Corporate";
export const metadata: Metadata = {title: "Eleeveon Hub | Eleeveon", description: "Discover, install and manage Eleeveon native applications and development tools.", alternates: {canonical: "https://eleeveon.com/hub"}};
export default function Page() { return <ProductPage slug="hub"/>; }
