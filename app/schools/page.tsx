import type { Metadata } from "next";
import { ProductPage } from "@/app/components/eleeveon/Corporate";
export const metadata: Metadata = {title: "Eleeveon Schools | Eleeveon", description: "Manage school records, assessments, reports and everyday operations in connected workspaces.", alternates: {canonical: "https://eleeveon.com/schools"}};
export default function Page() { return <ProductPage slug="schools"/>; }
