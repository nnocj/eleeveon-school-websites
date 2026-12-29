import type {Metadata} from "next";
import {ProductPage} from "@/app/components/eleeveon/Corporate";
export const metadata:Metadata={
 title:"Eleeveon",
 description:"Discover Eleeveon Schools: school management, assessments, finance and educational document production.",
 alternates:{canonical:"https://eleeveon.com/"},
};
export default function Home(){return <ProductPage slug="schools"/>;}
