import {isAdmin} from "@/libs/adminCheck";
import {User} from "@/models/User";
import { dbConnect } from "@/libs/mongoose";

export async function GET() {
  try {
    await dbConnect();
    if (await isAdmin()) {
      const users = await User.find();
      return Response.json(users);
    } else {
      return Response.json([], {status: 401});
    }
  } catch (error) {
    console.error('Users GET error:', error);
    return Response.json({error: error.message}, {status: 500});
  }
}