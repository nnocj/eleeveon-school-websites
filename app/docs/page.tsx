import { Corporate, Section, Action } from "@/app/components/eleeveon/Corporate";
export const metadata = {title:"Documentation | Eleeveon"};
export default function Page(){return <Corporate><Section><h1 className="text-5xl font-semibold">Documentation</h1><p className="mt-6 max-w-3xl text-lg leading-8">Documentation for the native ecosystem is in preparation. Explore product pages for current availability.</p><div className="mt-8 flex flex-wrap gap-3"><Action href="/engine">Engine</Action><Action href="/hub">Hub</Action></div></Section></Corporate>;}
