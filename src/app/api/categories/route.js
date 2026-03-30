import {isAdmin} from "@/libs/adminCheck";
import {Category} from "@/models/Category";
import { dbConnect } from "@/libs/mongoose";

export async function POST(req) {
  try {
    await dbConnect();
    const {name} = await req.json();
    if (await isAdmin()) {
      const categoryDoc = await Category.create({name});
      return Response.json(categoryDoc);
    } else {
      return Response.json({error: 'Unauthorized'}, {status: 401});
    }
  } catch (error) {
    console.error('Category POST error:', error);
    return Response.json({error: error.message}, {status: 500});
  }
}

export async function PUT(req) {
  try {
    await dbConnect();
    const {_id, name} = await req.json();
    if (await isAdmin()) {
      await Category.updateOne({_id}, {name});
      return Response.json(true);
    } else {
      return Response.json({error: 'Unauthorized'}, {status: 401});
    }
  } catch (error) {
    console.error('Category PUT error:', error);
    return Response.json({error: error.message}, {status: 500});
  }
}

export async function GET() {
  try {
    await dbConnect();
    return Response.json(
      await Category.find()
    );
  } catch (error) {
    console.error('Category GET error:', error);
    return Response.json({error: error.message}, {status: 500});
  }
}

export async function DELETE(req) {
  try {
    await dbConnect();
    const url = new URL(req.url);
    const _id = url.searchParams.get('_id');
    if (await isAdmin()) {
      await Category.deleteOne({_id});
      return Response.json(true);
    } else {
      return Response.json({error: 'Unauthorized'}, {status: 401});
    }
  } catch (error) {
    console.error('Category DELETE error:', error);
    return Response.json({error: error.message}, {status: 500});
  }
}