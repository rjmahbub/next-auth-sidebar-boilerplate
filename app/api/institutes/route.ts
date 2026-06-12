import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const institutes = await prisma.institutes.findMany({
      orderBy: { created_at: "desc" },
    });

    const data = JSON.parse(
      JSON.stringify(institutes, (_, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    );

    return NextResponse.json(
      { success: true, data },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching institutes:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch institutes" },
      { status: 500 }
    );
  }
}