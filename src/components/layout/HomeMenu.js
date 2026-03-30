import SectionHeaders from "@/components/layout/SectionHeaders";
import MenuItem from "@/components/menu/MenuItem";
import Image from "next/image";
import {MenuItem as MenuItemModel} from "@/models/MenuItem";
import { dbConnect } from "@/libs/mongoose";

export default async function HomeMenu() {
  let bestSellers = [];
  let error = null;

  try {
    await dbConnect();
    const menuItems = await MenuItemModel.find().lean();
    bestSellers = menuItems.slice(-3);
  } catch (e) {
    console.error("HomeMenu fetch error:", e);
    error = "Could not load menu items.";
  }

  return (
    <section className="">
      <div className="absolute left-0 right-0 w-full justify-start">
        <div className="absolute left-0 -top-[70px] text-left -z-10">
          <Image src={'/sallad1.png'} width={109} height={189}  alt={'sallad'} />
        </div>
        <div className="absolute -top-[100px] right-0 -z-10">
          <Image src={'/sallad2.png'} width={107} height={195} alt={'sallad'} />
        </div>
      </div>
      <div className="text-center mb-4">
        <SectionHeaders
          subHeader={'check out'}
          mainHeader={'Our Best Sellers'} />
      </div>
      {error && <div className="text-center text-red-500 mt-4">{error}</div>}
      <div className="grid sm:grid-cols-3 gap-4">
        {bestSellers?.length > 0 ? bestSellers.map(item => (
          <MenuItem key={item._id.toString()} {...JSON.parse(JSON.stringify(item))} />
        )) : (
          <div className="text-center text-gray-500 mt-4 col-span-3">
            No menu items found.
          </div>
        )}
      </div>
    </section>
  );
}