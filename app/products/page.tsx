import { Corporate, Section, ProductGrid } from "@/app/components/eleeveon/Corporate";
export const metadata = { title: "Products | Eleeveon" };
export default function Page(){return <Corporate><Section><h1 className="mb-8 text-5xl font-semibold">Products</h1><ProductGrid/></Section></Corporate>;}
