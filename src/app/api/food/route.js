import { connectDB } from "@/lib/db";
import Food from "@/models/Food";

// GET
export async function GET() {
  await connectDB();
  const foods = await Food.find();
  return Response.json(foods);
}

// POST
export async function POST(req) {
  await connectDB();
  const body = await req.json();

  const food = await Food.create(body);

  return Response.json(food);
}