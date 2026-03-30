'use client';
import AddToCartButton from "@/components/menu/AddToCartButton";

export default function MenuItemTile({onAddToCart, ...item}) {
  const {image, description, name, basePrice,
    sizes, extraIngredientPrices,
  } = item;
  const hasSizesOrExtras = sizes?.length > 0 || extraIngredientPrices?.length > 0;
  return (
    <div className="bg-gray-50 p-4 rounded-2xl text-center
      group hover:bg-white hover:shadow-xl hover:shadow-black/10 transition-all duration-300 border border-gray-100">
      <div className="text-center">
        <img src={image} className="max-h-auto max-h-28 block mx-auto group-hover:scale-105 transition-transform duration-300" alt={name || 'menu item'}/>
      </div>
      <h4 className="font-bold text-lg my-3">{name}</h4>
      <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed">
        {description}
      </p>
      <AddToCartButton
        image={image}
        hasSizesOrExtras={hasSizesOrExtras}
        onClick={onAddToCart}
        basePrice={basePrice}
      />
    </div>
  );
}