import type { Metadata } from "next";
import { ProductPage } from "@/app/components/eleeveon/Corporate";
export const metadata: Metadata = {title: "Zevotu | Eleeveon", description: "Explore an original fictional planet through open-world simulation and interactive experiences.", alternates: {canonical: "https://eleeveon.com/worlds/zevotu"}};
export default function Page() { return <ProductPage slug="worlds/zevotu"/>; }
