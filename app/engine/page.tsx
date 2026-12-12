import type { Metadata } from "next";
import { ProductPage } from "@/app/components/eleeveon/Corporate";
export const metadata: Metadata = {title: "Eleeveon Engine | Eleeveon", description: "A foundation for graphics, simulation and interactive applications, with an independently distributable SDK planned.", alternates: {canonical: "https://eleeveon.com/engine"}};
export default function Page() { return <ProductPage slug="engine"/>; }
