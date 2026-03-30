import {authOptions} from "@/libs/authOptions";
import {isAdmin} from "@/libs/adminCheck";
import {Order} from "@/models/Order";
import {getServerSession} from "next-auth";
import { dbConnect } from "@/libs/mongoose";

export async function GET(req) {
  try {
    await dbConnect();

    const session = await getServerSession(authOptions);
    const userEmail = session?.user?.email;
    const admin = await isAdmin();

    const url = new URL(req.url);
    const _id = url.searchParams.get('_id');
    if (_id) {
      return Response.json( await Order.findById(_id) );
    }

    if (admin) {
      return Response.json( await Order.find() );
    }

    if (userEmail) {
      return Response.json( await Order.find({userEmail}) );
    }

    return Response.json([]);
  } catch (error) {
    console.error('Orders GET error:', error);
    return Response.json({error: error.message}, {status: 500});
  }
}