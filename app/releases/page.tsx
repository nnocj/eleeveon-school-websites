import { Corporate, Section, Action } from "@/app/components/eleeveon/Corporate";
export const metadata = {title:"Release information | Eleeveon"};
export default function Page(){return <Corporate><Section><h1 className="text-5xl font-semibold">Release information</h1><p className="mt-6 max-w-3xl text-lg leading-8">Verified release notes and versioned public packages will be listed as they become available.</p><div className="mt-8 flex flex-wrap gap-3"><Action href="/downloads">Downloads</Action></div></Section></Corporate>;}
