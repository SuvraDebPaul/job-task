import { NextResponse } from "next/server";

export async function GET() {
  try {
    return NextResponse.json("JOB TASK API IS RUNNING");
  } catch (error) {
    return NextResponse.json({
      error: error.message,
      status: 500,
    });
  }
}
