"use server";
import { connect } from "@/lib/db";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

    const itemsCollection = await connect("items");
    const query = { _id: new ObjectId(id) };
    const result = await itemsCollection.findOne(query);

    if (!result) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({
      error: error.message,
      status: 500,
    });
  }
}
