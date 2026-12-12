import type { Metadata } from "next";
import { ProductPage } from "@/app/components/eleeveon/Corporate";
export const metadata: Metadata = {title: "Eleeveon Learn | Eleeveon", description: "A planned platform for structured learning, independent study and interactive educational content.", alternates: {canonical: "https://eleeveon.com/learn"}};
export default function Page() { return <ProductPage slug="learn"/>; }
