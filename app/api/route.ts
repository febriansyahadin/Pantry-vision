import { signup } from "../lib/servicefirebase";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();

  const result = await new Promise<{ status: string; message: string }>(
    (resolve) => {
      signup(body, (result: { status: string; message: string }) => {
        resolve(result);
      });
    }
  );

  if (result.status === "success") {
    return NextResponse.json({ status: true, message: result.message }, { status: 200 });
  } else {
    return NextResponse.json({ status: false, message: result.message }, { status: 400 });
  }
}