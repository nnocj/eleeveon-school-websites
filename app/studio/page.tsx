import type { Metadata } from "next";
import { ProductPage } from "@/app/components/eleeveon/Corporate";
export const metadata: Metadata = {title: "Eleeveon Studio | Eleeveon", description: "Create interactive scenes and experiences with tools built around Eleeveon Engine.", alternates: {canonical: "https://eleeveon.com/studio"}};
export default function Page() { return <ProductPage slug="studio"/>; }
