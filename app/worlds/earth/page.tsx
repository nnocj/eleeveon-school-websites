import type { Metadata } from "next";
import { ProductPage } from "@/app/components/eleeveon/Corporate";
export const metadata: Metadata = {title: "Earth | Eleeveon", description: "A planned universe package inspired by our own planet.", alternates: {canonical: "https://eleeveon.com/worlds/earth"}};
export default function Page() { return <ProductPage slug="worlds/earth"/>; }
