import {redirect} from "next/navigation";
export const metadata={title:"Eleeveon",robots:{index:false,follow:true}};
export default function Layout({children:_children}:{children:import("react").ReactNode}){redirect("/schools");}
