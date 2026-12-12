import type { Metadata } from "next";
import { ProductPage } from "@/app/components/eleeveon/Corporate";
export const metadata: Metadata = {title: "Eleeveon Rewire Learning Series | Eleeveon", description: "A learning series designed to build practical understanding and mastery.", alternates: {canonical: "https://eleeveon.com/rewire"}};
export default function Page() { return <ProductPage slug="rewire"/>; }
