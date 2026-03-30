import {authOptions} from "@/libs/authOptions";
import {MenuItem} from "@/models/MenuItem";
import {Order} from "@/models/Order";
import {getServerSession} from "next-auth";
import { dbConnect } from "@/libs/mongoose";
import { sendOrderToTelegram } from "@/libs/telegram";

export async function POST(req) {
  await dbConnect();

  const {cartProducts, address, paymentMethod, paymentScreenshot, customerName} = await req.json();
  const session = await getServerSession(authOptions);
  const userEmail = session?.user?.email;

  // Validate cart products prices server-side
  let totalPrice = 0;
  for (const cartProduct of cartProducts) {
    const productInfo = await MenuItem.findById(cartProduct._id);
    if (!productInfo) continue;

    let productPrice = productInfo.basePrice;
    if (cartProduct.size) {
      const size = productInfo.sizes
        .find(size => size._id.toString() === cartProduct.size._id.toString());
      if (size) productPrice += size.price;
    }
    if (cartProduct.extras?.length > 0) {
      for (const cartProductExtraThing of cartProduct.extras) {
        const extraThingInfo = productInfo.extraIngredientPrices
          .find(extra => extra._id.toString() === cartProductExtraThing._id.toString());
        if (extraThingInfo) productPrice += extraThingInfo.price;
      }
    }
    totalPrice += productPrice;
  }

  const orderDoc = await Order.create({
    userEmail,
    customerName,
    phone: address.phone,
    streetAddress: address.streetAddress,
    city: address.city,
    postalCode: address.postalCode,
    country: address.country,
    cartProducts,
    paymentMethod: paymentMethod || 'vodafone',
    paymentScreenshot: paymentScreenshot || '',
    paid: false,
  });

  // Send notification to Telegram
  try {
    await sendOrderToTelegram({
      ...orderDoc.toObject(),
      customerName,
    });
  } catch (e) {
    console.error('Telegram notification failed:', e);
    // Don't fail the order if telegram fails
  }

  return Response.json(orderDoc._id.toString());
}