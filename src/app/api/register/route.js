import {User} from "@/models/User";
import bcrypt from "bcryptjs";
import { dbConnect } from "@/libs/mongoose";

export async function POST(req) {
  await dbConnect();
  const body = await req.json();
  const pass = body.password;
  if (!pass?.length || pass.length < 5) {
    return Response.json(
      { error: 'Password must be at least 5 characters' },
      { status: 400 }
    );
  }

  const notHashedPassword = pass;
  const salt = bcrypt.genSaltSync(10);
  body.password = bcrypt.hashSync(notHashedPassword, salt);

  try {
    const createdUser = await User.create(body);
    return Response.json(createdUser);
  } catch (error) {
    return Response.json(
      { error: 'Could not create user. Email might already exist.' },
      { status: 500 }
    );
  }
}