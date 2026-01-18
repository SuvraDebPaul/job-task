import clientPromise, { connect } from "@/lib/db";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const users = connect("users");

    const password = body.password.trim();
    const email = body.email.toLowerCase();

    // 1. Hash the password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 2. Build user object
    const now = new Date().toISOString();
    const user = {
      name: body.name,
      email: email,
      passwordHash: hashedPassword, // store hash, not plain password
      imageUrl: body.imageUrl, // from imgbb upload
      role: "user",
      status: "active",
      createdAt: now,
      updatedAt: now,
    };
    const query = { email: body.email };

    const alreadyExist = await users.findOne(query);
    if (alreadyExist) {
      return NextResponse.json(
        { message: "User Already Exist" },
        { status: 409 }
      );
    }

    // 3. Insert into MongoDB
    const result = await users.insertOne(user);

    return NextResponse.json(
      { success: true, id: result.insertedId },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
