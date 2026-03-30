import {isAdmin} from "@/libs/adminCheck";
import {MenuItem} from "@/models/MenuItem";
import { dbConnect } from "@/libs/mongoose";

export async function POST(req) {
  try {
    await dbConnect();
    const data = await req.json();
    if (await isAdmin()) {
      const menuItemDoc = await MenuItem.create(data);
      return Response.json(menuItemDoc);
    } else {
      return Response.json({error: 'Unauthorized'}, {status: 401});
    }
  } catch (error) {
    console.error('MenuItem POST error:', error);
    return Response.json({error: error.message}, {status: 500});
  }
}

export async function PUT(req) {
  try {
    await dbConnect();
    if (await isAdmin()) {
      const {_id, ...data} = await req.json();
      await MenuItem.findByIdAndUpdate(_id, data);
      return Response.json(true);
    } else {
      return Response.json({error: 'Unauthorized'}, {status: 401});
    }
  } catch (error) {
    console.error('MenuItem PUT error:', error);
    return Response.json({error: error.message}, {status: 500});
  }
}

export async function GET() {
  try {
    await dbConnect();
    return Response.json(
      await MenuItem.find()
    );
  } catch (error) {
    console.error('MenuItem GET error:', error);
    return Response.json({error: error.message}, {status: 500});
  }
}

export async function DELETE(req) {
  try {
    await dbConnect();
    const url = new URL(req.url);
    const _id = url.searchParams.get('_id');
    if (await isAdmin()) {
      await MenuItem.deleteOne({_id});
      return Response.json(true);
    } else {
      return Response.json({error: 'Unauthorized'}, {status: 401});
    }
  } catch (error) {
    console.error('MenuItem DELETE error:', error);
    return Response.json({error: error.message}, {status: 500});
  }
}