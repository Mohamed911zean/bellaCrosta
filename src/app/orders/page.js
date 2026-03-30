import SectionHeaders from "@/components/layout/SectionHeaders";
import UserTabs from "@/components/layout/UserTabs";
import {dbTimeForHuman} from "@/libs/datetime";
import Link from "next/link";
import {Order} from "@/models/Order";
import {UserInfo} from "@/models/UserInfo";
import {getServerSession} from "next-auth";
import {authOptions} from "@/libs/authOptions";
import { dbConnect } from "@/libs/mongoose";
import {isAdmin as checkAdmin} from "@/libs/adminCheck";

export default async function OrdersPage() {
  await dbConnect();
  const session = await getServerSession(authOptions);
  const userEmail = session?.user?.email;

  if (!userEmail) {
    return (
      <section className="mt-8 text-center">
        <SectionHeaders mainHeader="Orders" />
        <p className="mt-4 text-gray-500">Please log in to see your orders.</p>
      </section>
    );
  }

  const admin = await checkAdmin();
  let orders = [];
  
  try {
    if (admin) {
      orders = await Order.find().sort({createdAt: -1}).lean();
    } else {
      orders = await Order.find({userEmail}).sort({createdAt: -1}).lean();
    }
  } catch (error) {
    console.error('OrdersPage fetch error:', error);
  }

  return (
    <section className="mt-8 max-w-2xl mx-auto">
      <UserTabs isAdmin={admin} />
      <div className="mt-8">
        {orders?.length > 0 ? orders.map(order => (
          <div
            key={order._id}
            className="bg-gray-100 mb-2 p-4 rounded-lg flex flex-col md:flex-row items-center gap-6">
            <div className="grow flex flex-col md:flex-row items-center gap-6">
              <div>
                <div className={
                  (order.paid ? 'bg-green-500' : 'bg-red-400')
                  + ' p-2 rounded-md text-white w-24 text-center text-sm font-semibold'
                }>
                  {order.paid ? 'Paid' : 'Not paid'}
                </div>
              </div>
              <div className="grow text-gray-500 text-sm">
                <div className="flex gap-2 items-center mb-1">
                  <span className="text-black font-semibold">{order.userEmail}</span>
                </div>
                <div className="text-xs">
                  {dbTimeForHuman(order.createdAt)}
                </div>
              </div>
            </div>
            <div className="flex gap-2 items-center justify-end whitespace-nowrap">
              <Link href={"/orders/" + order._id} className="button">
                Show order
              </Link>
            </div>
          </div>
        )) : (
          <div className="text-center text-gray-500 mt-8">
            No orders found.
          </div>
        )}
      </div>
    </section>
  );
}
