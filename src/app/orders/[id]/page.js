import { cartProductPrice } from "@/components/AppContext";
import AddressInputs from "@/components/layout/AddressInputs";
import SectionHeaders from "@/components/layout/SectionHeaders";
import CartProduct from "@/components/menu/CartProduct";
import { dbConnect } from "@/libs/mongoose";
import { Order } from "@/models/Order";
import ClearCart from "@/components/layout/ClearCart";

export default async function OrderPage({ params }) {
  const { id } = await params;
  await dbConnect();
  
  const order = await Order.findById(id).lean();

  let subtotal = 0;
  if (order?.cartProducts) {
    for (const product of order.cartProducts) {
      subtotal += cartProductPrice(product);
    }
  }

  if (!order) {
    return (
      <section className="max-w-2xl mx-auto mt-8 text-center">
        <SectionHeaders mainHeader="Order not found" />
      </section>
    );
  }

  return (
    <section className="max-w-2xl mx-auto mt-8">
      <ClearCart />
      <div className="text-center">
        <SectionHeaders mainHeader="Your order" />
        <div className="mt-4 mb-8">
          <p className="text-green-600 font-semibold">Thanks for your order! 🎉</p>
          <p className="text-gray-500 text-sm mt-1">We will call you when your order is on the way.</p>
        </div>
      </div>

      {/* Payment Status */}
      <div className={`mb-6 p-4 rounded-xl text-center font-semibold ${
        order.paid
          ? 'bg-green-50 text-green-700 border border-green-200'
          : 'bg-amber-50 text-amber-700 border border-amber-200'
      }`}>
        {order.paid ? '✅ Payment Confirmed' : '⏳ Payment Under Review'}
      </div>

      <div className="grid md:grid-cols-2 md:gap-8">
        <div>
          {order.cartProducts.map((product, index) => (
            <CartProduct key={index} product={product} />
          ))}
          <div className="text-right py-4 text-gray-500 text-sm">
            Subtotal:
            <span className="text-black font-bold inline-block w-20 text-right">{subtotal} ج.م</span>
            <br />
            Delivery:
            <span className="text-black font-bold inline-block w-20 text-right">30 ج.م</span>
            <br />
            <span className="text-base">Total:</span>
            <span className="text-primary font-bold text-lg inline-block w-20 text-right">
              {subtotal + 30} ج.م
            </span>
          </div>
        </div>
        <div>
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
            <h3 className="font-semibold mb-2 text-sm text-gray-700">Delivery Details</h3>
            <AddressInputs
              disabled={true}
              addressProps={order}
            />
          </div>
          {order.paymentMethod && (
            <div className="mt-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
              <h3 className="font-semibold mb-2 text-sm text-gray-700">Payment</h3>
              <p className="text-sm">
                Method: <span className="font-semibold">
                  {order.paymentMethod === 'vodafone' ? '📱 Vodafone Cash' : '🏦 InstaPay'}
                </span>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
