import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

const ALLOWED_AVATARS = ["aria", "maya", "kabir", "veer"];
const MAX_NAME = 40;
const MAX_MESSAGE = 400;

export async function GET() {
  try {
    const client = await db();
    const result = await client.execute(
      "SELECT id, name, avatar, message, created_at FROM comments ORDER BY id DESC LIMIT 100"
    );
    return NextResponse.json({ comments: result.rows });
  } catch (err) {
    console.error("GET /api/comments failed:", err);
    return NextResponse.json(
      { error: "Failed to load comments." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const name = String(body.name ?? "").trim();
    const avatar = String(body.avatar ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !message) {
      return NextResponse.json(
        { error: "Name and message are required." },
        { status: 400 }
      );
    }
    if (name.length > MAX_NAME) {
      return NextResponse.json(
        { error: `Name must be ${MAX_NAME} characters or fewer.` },
        { status: 400 }
      );
    }
    if (message.length > MAX_MESSAGE) {
      return NextResponse.json(
        { error: `Message must be ${MAX_MESSAGE} characters or fewer.` },
        { status: 400 }
      );
    }
    const safeAvatar = ALLOWED_AVATARS.includes(avatar) ? avatar : ALLOWED_AVATARS[0];

    const client = await db();
    const result = await client.execute({
      sql: "INSERT INTO comments (name, avatar, message) VALUES (?, ?, ?) RETURNING id, name, avatar, message, created_at",
      args: [name, safeAvatar, message],
    });

    return NextResponse.json({ comment: result.rows[0] }, { status: 201 });
  } catch (err) {
    console.error("POST /api/comments failed:", err);
    return NextResponse.json(
      { error: "Failed to post comment." },
      { status: 500 }
    );
  }
}
