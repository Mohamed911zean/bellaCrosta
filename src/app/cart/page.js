'use client';
import {CartContext, cartProductPrice} from "@/components/AppContext";
import AddressInputs from "@/components/layout/AddressInputs";
import SectionHeaders from "@/components/layout/SectionHeaders";
import CartProduct from "@/components/menu/CartProduct";
import {useProfile} from "@/components/UseProfile";
import {useContext, useEffect, useState} from "react";
import toast from "react-hot-toast";

export default function CartPage() {
  const {cartProducts, removeCartProduct, clearCart} = useContext(CartContext);
  const [address, setAddress] = useState({});
  const {data: profileData} = useProfile();
  const [paymentMethod, setPaymentMethod] = useState('vodafone');
  const [paymentScreenshot, setPaymentScreenshot] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (window.location.href.includes('canceled=1')) {
        toast.error('Payment failed 😔');
      }
    }
  }, []);

  useEffect(() => {
    if (profileData?.city) {
      const {phone, streetAddress, city, postalCode, country} = profileData;
      setAddress({phone, streetAddress, city, postalCode, country});
    }
    if (profileData?.name) {
      setCustomerName(profileData.name);
    }
  }, [profileData]);

  let subtotal = 0;
  for (const p of cartProducts) {
    subtotal += cartProductPrice(p);
  }

  function handleAddressChange(propName, value) {
    setAddress(prevAddress => ({...prevAddress, [propName]: value}));
  }

  async function handleScreenshotUpload(ev) {
    const files = ev.target.files;
    if (files?.length === 1) {
      setUploading(true);
      const data = new FormData();
      data.set('file', files[0]);

      try {
        const response = await fetch('/api/upload', {
          method: 'POST',
          body: data,
        });
        if (response.ok) {
          const link = await response.json();
          setPaymentScreenshot(link);
          toast.success('Screenshot uploaded!');
        } else {
          toast.error('Upload failed');
        }
      } catch {
        toast.error('Upload error');
      }
      setUploading(false);
    }
  }

  async function proceedToCheckout(ev) {
    ev.preventDefault();

    if (!paymentScreenshot) {
      toast.error('Please upload your payment screenshot');
      return;
    }
    if (!customerName.trim()) {
      toast.error('Please enter your name');
      return;
    }

    setSubmitting(true);

    const promise = new Promise((resolve, reject) => {
      fetch('/api/checkout', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          address,
          cartProducts,
          paymentMethod,
          paymentScreenshot,
          customerName,
        }),
      }).then(async (response) => {
        if (response.ok) {
          const orderId = await response.json();
          resolve();
          clearCart();
          window.location = '/orders/' + orderId + '?clear-cart=1';
        } else {
          reject();
        }
      });
    });

    await toast.promise(promise, {
      loading: 'Placing your order...',
      success: 'Order placed successfully! 🎉',
      error: 'Something went wrong... Please try again',
    });

    setSubmitting(false);
  }

  if (cartProducts?.length === 0) {
    return (
      <section className="mt-8 text-center">
        <SectionHeaders mainHeader="Cart" />
        <p className="mt-4 text-gray-500">Your shopping cart is empty 😔</p>
      </section>
    );
  }

  return (
    <section className="mt-8">
      <div className="text-center">
        <SectionHeaders mainHeader="Cart" />
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div>
          {cartProducts?.length > 0 && cartProducts.map((product, index) => (
            <CartProduct
              key={index}
              product={product}
              index={index}
              onRemove={removeCartProduct}
            />
          ))}
          <div className="py-4 pr-4 flex justify-end items-center gap-4">
            <div className="text-gray-500 text-sm">
              Subtotal:<br />
              Delivery:<br />
              <span className="font-semibold text-gray-700">Total:</span>
            </div>
            <div className="font-semibold text-right">
              {subtotal} ج.م<br />
              30 ج.م<br />
              <span className="text-lg text-primary">{subtotal + 30} ج.م</span>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
          <h2 className="text-xl font-bold mb-4">Checkout</h2>
          <form onSubmit={proceedToCheckout}>
            <label>Your Name</label>
            <input
              type="text"
              placeholder="Full name"
              value={customerName}
              onChange={ev => setCustomerName(ev.target.value)}
              required
            />

            <AddressInputs
              addressProps={address}
              setAddressProp={handleAddressChange}
            />

            {/* Payment Method */}
            <div className="mt-4 mb-4">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Payment Method</h3>
              <div className="flex gap-3">
                <label
                  className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'vodafone'
                      ? 'border-red-500 bg-red-50 text-red-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="vodafone"
                    checked={paymentMethod === 'vodafone'}
                    onChange={() => setPaymentMethod('vodafone')}
                    className="sr-only"
                  />
                  <span className="text-lg">📱</span>
                  <span className="font-medium text-sm">Vodafone Cash</span>
                </label>
                <label
                  className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'instapay'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="instapay"
                    checked={paymentMethod === 'instapay'}
                    onChange={() => setPaymentMethod('instapay')}
                    className="sr-only"
                  />
                  <span className="text-lg">🏦</span>
                  <span className="font-medium text-sm">InstaPay</span>
                </label>
              </div>
            </div>

            {/* Payment Instructions */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
              <h4 className="font-semibold text-amber-800 mb-2 text-sm">📋 Payment Instructions</h4>
              {paymentMethod === 'vodafone' ? (
                <div className="text-sm text-amber-700 space-y-1">
                  <p>Send <span className="font-bold text-primary">{subtotal + 30} ج.م</span> to:</p>
                  <p className="font-mono font-bold text-lg text-gray-800 bg-white rounded-lg px-3 py-2 text-center select-all">
                    {process.env.NEXT_PUBLIC_VODAFONE_NUM || '01000000000'}
                  </p>
                  <p className="text-xs text-amber-600">via Vodafone Cash, then upload the screenshot below</p>
                </div>
              ) : (
                <div className="text-sm text-amber-700 space-y-1">
                  <p>Send <span className="font-bold text-primary">{subtotal + 30} ج.م</span> to:</p>
                  <p className="font-mono font-bold text-lg text-gray-800 bg-white rounded-lg px-3 py-2 text-center select-all">
                    {process.env.NEXT_PUBLIC_INSTAPAY_USER || 'bellcrosta_pay'}
                  </p>
                  <p className="text-xs text-amber-600">via InstaPay, then upload the screenshot below</p>
                </div>
              )}
            </div>

            {/* Screenshot Upload */}
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-700 mb-2">📸 Payment Screenshot</h4>
              {paymentScreenshot ? (
                <div className="relative">
                  <img
                    src={paymentScreenshot}
                    alt="Payment screenshot"
                    className="w-full max-h-48 object-contain rounded-xl border border-green-200 bg-green-50 p-2"
                  />
                  <button
                    type="button"
                    onClick={() => setPaymentScreenshot('')}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                  >
                    ✕
                  </button>
                  <p className="text-xs text-green-600 mt-1 text-center">✓ Screenshot uploaded</p>
                </div>
              ) : (
                <label className="block border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-primary hover:bg-red-50 transition-all">
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleScreenshotUpload}
                    disabled={uploading}
                  />
                  {uploading ? (
                    <div className="text-gray-500">
                      <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-2"></div>
                      <p className="text-sm">Uploading...</p>
                    </div>
                  ) : (
                    <div className="text-gray-500">
                      <span className="text-3xl block mb-2">📤</span>
                      <p className="text-sm font-medium">Click to upload payment screenshot</p>
                      <p className="text-xs text-gray-400 mt-1">JPG, PNG or any image</p>
                    </div>
                  )}
                </label>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting || !paymentScreenshot}
              className={!paymentScreenshot ? 'opacity-50 cursor-not-allowed' : ''}
            >
              {submitting ? 'Placing Order...' : `Place Order — ${subtotal + 30} ج.م`}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}