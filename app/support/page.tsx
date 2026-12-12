import { Corporate, Section, Action } from "@/app/components/eleeveon/Corporate";
export const metadata = {title:"Support | Eleeveon"};
export default function Page(){return <Corporate><Section><h1 className="text-5xl font-semibold">Support</h1><p className="mt-6 max-w-3xl text-lg leading-8">Product support resources are being prepared. For existing school operations, use the Schools workspace.</p><div className="mt-8 flex flex-wrap gap-3"><Action href="https://schools.eleeveon.com">Open Schools</Action><Action href="/downloads">Download availability</Action></div></Section></Corporate>;}
