import {NextRequest,NextResponse} from "next/server";
import {accountConfig,hostOK,readPreview,SESSION_COOKIE} from "@/lib/eleeveon/account-server";
export const dynamic="force-dynamic";
export function GET(req:NextRequest) {
  const cfg=accountConfig();
  const session=cfg&&hostOK(req,cfg)?readPreview(req.cookies.get(SESSION_COOKIE)?.value):null;
  return NextResponse.json(session?{signedIn:true,profile:session.profile,expiresAt:session.exp}:{signedIn:false},
    {headers:{"Cache-Control":"private, no-store","Vary":"Cookie","Referrer-Policy":"no-referrer"}});
}
