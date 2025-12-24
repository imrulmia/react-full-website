import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  clearCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/cartSlice";
import { useNavigate, Link } from "react-router";
import { TbCurrencyTaka } from "react-icons/tb";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";

export default function CartPage() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = () => {
    navigate("/check"); // navigate to checkout page
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-300 pb-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-3 sm:mb-0">🛒 Your Cart</h1>
          <span className="text-lg font-medium bg-[#3BB77E] text-white px-4 py-1 rounded-full">
            {items.length} {items.length > 1 ? "Items" : "Item"}
          </span>
        </div>

        {/* Empty Cart */}
        {items.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl font-semibold text-gray-600">Your cart is empty 😢</p>
            <Link
              to="/shop"
              className="mt-4 inline-block bg-[#3BB77E] text-white px-6 py-3 rounded-full shadow hover:bg-teal-700 transition"
            >
              Go to Shop
            </Link>
          </div>
        )}

        {/* Cart Items */}
        <div className="space-y-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row items-center justify-between bg-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition duration-300"
            >
              {/* Product Info */}
              <div className="flex items-center gap-4 sm:w-2/3 w-full">
                <img
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl object-cover"
                  src={item.image}
                  alt={item.name}
                />
                <div className="flex flex-col">
                  <h3 className="font-semibold text-lg text-gray-800">{item.name}</h3>
                  <p className="text-gray-500 text-sm">{item.category}</p>
                  <p className="text-teal-600 font-bold mt-1 flex items-center">
                    {item.price} <TbCurrencyTaka />
                  </p>
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-3 mt-4 sm:mt-0">
                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                  className="p-2 bg-gray-200 rounded-md hover:bg-gray-300"
                >
                  <FaMinus />
                </button>
                <span className="font-semibold">{item.quantity}</span>
                <button
                  onClick={() => dispatch(increaseQuantity(item.id))}
                  className="p-2 bg-gray-200 rounded-md hover:bg-gray-300"
                >
                  <FaPlus />
                </button>
              </div>

              {/* Subtotal & Remove */}
              <div className="flex flex-col items-center gap-2 mt-4 sm:mt-0">
                <p className="font-semibold text-lg flex items-center">
                  {item.price * item.quantity} <TbCurrencyTaka />
                </p>
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="flex items-center gap-1 text-red-600 hover:text-red-800 font-medium"
                >
                  <FaTrash /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Cart Summary & Actions */}
        {items.length > 0 && (
          <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0">
            <button
              onClick={() => dispatch(clearCart())}
              className="bg-red-500 text-white px-6 py-2 cursor-pointer rounded-full shadow hover:bg-red-600 transition font-medium"
            >
              Clear Cart
            </button>

            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="text-xl font-semibold">
                Total: {totalPrice} <TbCurrencyTaka />
              </div>
              <button
                onClick={handleCheckout}
                className="bg-[#3BB77E] cursor-pointer text-white px-6 py-2 rounded-full shadow hover:bg-teal-700 transition font-semibold"
              >
                Proceed to Checkout →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
