import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const client = await db();
    const result = await client.execute("SELECT count FROM visits WHERE id = 1");
    const count = Number(result.rows[0]?.count ?? 0);
    return NextResponse.json({ count });
  } catch (err) {
    console.error("GET /api/visits failed:", err);
    return NextResponse.json({ error: "Failed to load visits." }, { status: 500 });
  }
}

export async function POST() {
  try {
    const client = await db();
    const result = await client.execute(
      "UPDATE visits SET count = count + 1 WHERE id = 1 RETURNING count"
    );
    const count = Number(result.rows[0]?.count ?? 0);
    return NextResponse.json({ count });
  } catch (err) {
    console.error("POST /api/visits failed:", err);
    return NextResponse.json({ error: "Failed to record visit." }, { status: 500 });
  }
}
