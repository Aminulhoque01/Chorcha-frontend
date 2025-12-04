"use client";

import { useState } from "react";
import Image from "next/image";
import { useGetProductQuery } from "@/redux/features/product/productApi";

export default function HeroSection() {
  const { data, isLoading, isError } = useGetProductQuery();
   

  const colors = ["Red", "Green", "Blue", "Pink", "Black", "White"];
  const sizes = ["S", "M", "L", "XL", "XXL", "XXXL"];
  const variants = ["USA", "SG/UAE", "China", "India"];

  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState<string | null>(null);
  const [size, setSize] = useState<string | null>(null);
  const [variant, setVariant] = useState<string | null>(null);

  const addToCart = () => {
    alert("Product added to cart!");
  };

  const buyNow = () => {
    alert("Proceed to checkout!");
  };

  if (isLoading) return <p className="text-center mt-10">Loading products...</p>;
  if (isError) return <p className="text-center mt-10 text-red-500">Failed to load products!</p>;

  const products = data;
  console.log(products)

  if (!products.length) return <p className="text-center mt-10">No products available.</p>;

  // Select the first product by default
  const activeProduct = products[activeImg];

  return (
    <div className="w-full container mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">

      {/* LEFT IMAGE SECTION */}
      <div className="lg:col-span-1">
        <div className="bg-white shadow rounded-2xl p-5 flex items-center justify-center">
          <Image
            src={activeProduct.image}
            alt={activeProduct.name}
            width={400}
            height={400}
            className="w-full h-80 object-contain"
          />
        </div>

        {/* Thumbnails */}
        <div className="flex gap-3 mt-4 flex-wrap">
          {products.map((p:any, i:any) => (
            <div
              key={p._id}
              onClick={() => setActiveImg(i)}
              className={`w-20 h-20 border rounded-xl p-2 cursor-pointer transition ${
                activeImg === i ? "border-green-500" : "border-gray-300"
              }`}
            >
              <Image
                src={p.image}
                alt={p.name}
                width={80}
                height={80}
                className="w-full h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* CENTER DETAILS SECTION */}
      <div>
        <p className="text-sm text-gray-500">Category &gt; Subcategory</p>

        <h2 className="text-3xl font-semibold mt-2">{activeProduct.name}</h2>

        <p className="text-sm text-gray-600 mt-2">{activeProduct.description || "No description available."}</p>

        {/* Color */}
        <div className="mt-6">
          <h3 className="font-semibold mb-2">Color</h3>
          <div className="flex flex-wrap gap-2">
            {colors.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`px-4 py-2 rounded-lg border ${
                  color === c ? "bg-green-600 text-white" : "border-gray-300"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Size */}
        <div className="mt-6">
          <h3 className="font-semibold mb-2">Size</h3>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`px-4 py-2 rounded-lg border ${
                  size === s ? "bg-green-600 text-white" : "border-gray-300"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Variant */}
        <div className="mt-6">
          <h3 className="font-semibold mb-2">Variant</h3>
          <div className="grid grid-cols-2 gap-3">
            {variants.map((v) => (
              <button
                key={v}
                onClick={() => setVariant(v)}
                className={`px-4 py-2 rounded-lg border ${
                  variant === v ? "bg-green-600 text-white" : "border-gray-300"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        {/* PRICE + QTY */}
        <div className="mt-6 flex items-center justify-between">
          <div>
            <h3 className="text-3xl font-bold text-green-600">${activeProduct.price}</h3>
            {activeProduct.originalPrice && (
              <p className="line-through text-gray-400">${activeProduct.originalPrice}</p>
            )}
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => qty > 1 && setQty(qty - 1)}
              className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center"
            >
              -
            </button>
            <span>{qty}</span>
            <button
              onClick={() => setQty(qty + 1)}
              className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center"
            >
              +
            </button>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="mt-6 flex gap-4">
          <button
            onClick={addToCart}
            className="flex-1 bg-white border border-green-600 text-green-600 py-3 rounded-full font-semibold hover:bg-green-50"
          >
            Add to Cart
          </button>

          <button
            onClick={buyNow}
            className="flex-1 bg-green-600 text-white py-3 rounded-full font-semibold hover:bg-green-700"
          >
            Buy Now
          </button>
        </div>
      </div>

      {/* RIGHT SIDE BOX */}
      <div className="mt-10 bg-gray-50 p-5 rounded-2xl shadow-sm h-fit">
        <h3 className="font-semibold mb-4">Delivery Information</h3>

        <ul className="text-gray-600 space-y-2">
          <li>🚚 Delivery Free · 70tk</li>
          <li>⏳ Estimate Time: 3–5 days</li>
          <li>💵 Cash On Delivery</li>
        </ul>

        <h3 className="font-semibold mt-6 mb-4">Policy & Warranty</h3>

        <ul className="text-gray-600 space-y-2">
          <li>❓ No Question Warranty · 7 days</li>
          <li>🛡️ Insurance · 6 Months</li>
        </ul>
      </div>
    </div>
  );
}
