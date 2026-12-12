import type { Metadata } from "next";
import type { ReactNode } from "react";
export const metadata: Metadata = { title:"School Websites | Eleeveon", description:"Discover website publishing as part of Eleeveon Schools.", alternates:{canonical:"https://eleeveon.com/schools/websites"} };
export default function Layout({children}:{children:ReactNode}) { return children; }
