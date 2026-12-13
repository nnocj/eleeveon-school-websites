import { complete } from "../../../../lib/eleeveon/account-server";
import type { NextRequest } from "next/server";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export function GET(request:NextRequest) { return complete(request); }
