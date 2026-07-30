import { NextResponse } from "next/server";

export async function GET() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const isConfigured = clientId && clientId !== "YOUR_GOOGLE_CLIENT_ID_HERE" && clientId !== "GOOGLE_CLIENT_ID_PLACEHOLDER";
  return NextResponse.json({ googleConfigured: !!isConfigured });
}
