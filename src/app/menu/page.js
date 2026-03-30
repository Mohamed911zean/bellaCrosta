import SectionHeaders from "@/components/layout/SectionHeaders";
import MenuItem from "@/components/menu/MenuItem";
import {Category} from "@/models/Category";
import {MenuItem as MenuItemModel} from "@/models/MenuItem";
import { dbConnect } from "@/libs/mongoose";

export default async function MenuPage() {
  let categories = [];
  let menuItems = [];
  let error = null;

  try {
    await dbConnect();
    categories = await Category.find().lean();
    menuItems = await MenuItemModel.find().lean();
  } catch (e) {
    console.error("MenuPage fetch error:", e);
    error = "Could not load menu. Please check your database connection.";
  }

  if (error) {
    return (
      <section className="mt-8 text-center text-red-500">
        <SectionHeaders mainHeader="Error" />
        <p className="mt-4">{error}</p>
      </section>
    );
  }

  return (
    <section className="mt-8">
      {categories?.length > 0 ? categories.map(c => (
        <div key={c._id.toString()}>
          <div className="text-center">
            <SectionHeaders mainHeader={c.name} />
          </div>
          <div className="grid sm:grid-cols-3 gap-4 mt-6 mb-12">
            {menuItems
              .filter(item => item.category?.toString() === c._id.toString())
              .map(item => (
                <MenuItem key={item._id.toString()} {...JSON.parse(JSON.stringify(item))} />
              ))}
          </div>
        </div>
      )) : (
        <div className="text-center text-gray-500 mt-8">
          <SectionHeaders mainHeader="Menu" />
          <p className="mt-4">No categories found. Please add them in the admin panel.</p>
        </div>
      )}
    </section>
  );
}