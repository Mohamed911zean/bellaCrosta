'use client';
import {CartContext} from "@/components/AppContext";
import MenuItemTile from "@/components/menu/MenuItemTile";
import Image from "next/image";
import {useContext, useState} from "react";
import FlyingButton from "react-flying-item"; 
import toast from "react-hot-toast";

export default function MenuItem(menuItem) {
  const {
    image,name,description,basePrice,
    sizes, extraIngredientPrices,
  } = menuItem;
  const [
    selectedSize, setSelectedSize
  ] = useState(sizes?.[0] || null);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const {addToCart} = useContext(CartContext);

  async function handleAddToCartButtonClick() {
    const hasOptions = sizes?.length > 0 || extraIngredientPrices?.length > 0;
    if (hasOptions && !showPopup) {
      setShowPopup(true);
      return;
    }
    addToCart(menuItem, selectedSize, selectedExtras);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setShowPopup(false);
    toast.success('Added to cart!');
  }

  function handleExtraThingClick(ev, extraThing) {
    const checked = ev.target.checked;
    if (checked) {
      setSelectedExtras(prev => [...prev, extraThing]);
    } else {
      setSelectedExtras(prev => {
        return prev.filter(e => e.name !== extraThing.name);
      });
    }
  }

  let selectedPrice = basePrice;
  if (selectedSize) {
    selectedPrice += selectedSize.price;
  }
  if (selectedExtras?.length > 0) {
    for (const extra of selectedExtras) {
      selectedPrice += extra.price;
    }
  }

  return (
    <>
      {showPopup && (
        <div
          onClick={() => setShowPopup(false)}
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div
            onClick={ev => ev.stopPropagation()}
            className="my-8 bg-white p-4 rounded-2xl max-w-md w-full mx-4 shadow-2xl">
            <div
              className="overflow-y-auto p-2"
              style={{maxHeight:'calc(100vh - 100px)'}}>
              <Image
                src={image}
                alt={name}
                width={300} height={200}
                className="mx-auto rounded-xl" />
              <h2 className="text-lg font-bold text-center mb-2 mt-3">{name}</h2>
              <p className="text-center text-gray-500 text-sm mb-3">
                {description}
              </p>
              {sizes?.length > 0 && (
                <div className="py-2">
                  <h3 className="text-center text-gray-700 font-semibold mb-2">Pick your size</h3>
                  {sizes.map(size => (
                    <label
                      key={size._id}
                      className={`flex items-center gap-2 p-3 border-2 rounded-xl mb-2 cursor-pointer transition-all ${
                        selectedSize?.name === size.name
                          ? 'border-primary bg-red-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}>
                      <input
                        type="radio"
                        onChange={() => setSelectedSize(size)}
                        checked={selectedSize?.name === size.name}
                        name="size"
                        className="sr-only" />
                      <span className="grow">{size.name}</span>
                      <span className="font-semibold">{basePrice + size.price} ج.م</span>
                    </label>
                  ))}
                </div>
              )}
              {extraIngredientPrices?.length > 0 && (
                <div className="py-2">
                  <h3 className="text-center text-gray-700 font-semibold mb-2">Any extras?</h3>
                  {extraIngredientPrices.map(extraThing => (
                    <label
                      key={extraThing._id}
                      className={`flex items-center gap-2 p-3 border-2 rounded-xl mb-2 cursor-pointer transition-all ${
                        selectedExtras.map(e => e._id).includes(extraThing._id)
                          ? 'border-primary bg-red-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}>
                      <input
                        type="checkbox"
                        onChange={ev => handleExtraThingClick(ev, extraThing)}
                        checked={selectedExtras.map(e => e._id).includes(extraThing._id)}
                        name={extraThing.name}
                        className="sr-only" />
                      <span className="grow">{extraThing.name}</span>
                      <span className="font-semibold text-primary">+{extraThing.price} ج.م</span>
                    </label>
                  ))}
                </div>
              )}
              <FlyingButton
                targetTop={'5%'}
                targetLeft={'95%'}
                src={image}>
                <div className="primary sticky bottom-2 text-center"
                     onClick={handleAddToCartButtonClick}>
                  Add to cart — {selectedPrice} ج.م
                </div>
              </FlyingButton>
              <button
                className="mt-2"
                onClick={() => setShowPopup(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      <MenuItemTile
        onAddToCart={handleAddToCartButtonClick}
        {...menuItem} />
    </>
  );
}