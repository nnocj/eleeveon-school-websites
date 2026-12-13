import { begin } from "../../../../lib/eleeveon/account-server";
import type { NextRequest } from "next/server";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export function POST(request:NextRequest) { return begin(request,"google"); }
