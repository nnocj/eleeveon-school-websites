import { Corporate, Section, Action } from "@/app/components/eleeveon/Corporate";
export const metadata = {title:"About Eleeveon | Eleeveon"};
export default function Page(){return <Corporate><Section><h1 className="text-5xl font-semibold">About Eleeveon</h1><p className="mt-6 max-w-3xl text-lg leading-8">Eleeveon develops software, learning platforms, interactive experiences and tools for creators.</p><div className="mt-8 flex flex-wrap gap-3"><Action href="/products">Explore products</Action></div></Section></Corporate>;}
