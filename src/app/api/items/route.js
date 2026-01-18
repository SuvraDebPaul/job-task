import { connect } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const itemsCollection = connect("items");
    const result = await itemsCollection.find().toArray();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({
      error: error.message,
      status: 500,
    });
  }
}

export async function POST(request) {
  try {
    const newItem = await request.json();
    const itemsCollection = connect("items");
    const query = { name: newItem.name };
    const alreadyExist = await itemsCollection.findOne(query);
    if (alreadyExist) {
      return NextResponse.json({
        message: "Item Already Exists",
      });
    }
    const now = new Date().toISOString();
    const item = {
      ...newItem,
      createdAt: now,
      updatedAt: now,
    };

    const result = await itemsCollection.insertOne(item);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({
      error: error.message,
      status: 500,
    });
  }
}
