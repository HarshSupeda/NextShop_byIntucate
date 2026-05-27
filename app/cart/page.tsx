"use client";

import Link from "next/link";
import Image from "next/image";
// import { useState } from "react";
import { useCart } from "@/app/context/CartContext";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const {
    cart,
    cartTotal,
    clearCart,
    addToCart,
    decreaseQuantity,
    removeFromCart,
  } = useCart();
  const [successMessage, setSuccessMessage] = useState("");
  const router = useRouter();
  useEffect(() => {
    if (successMessage) {
      clearCart();

      const timer = setTimeout(() => {
        router.push("/");
      }, 3500);

      return () => clearTimeout(timer);
    }
  }, [successMessage, clearCart, router]);
  // 1. If checkout was successful, show the success screen
  if (successMessage) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-4 py-12 text-neutral-900 dark:bg-neutral-950 dark:text-white">
        <div className="relative w-full max-w-2xl overflow-hidden rounded-[32px] border border-neutral-200 bg-white p-8 shadow-[0_10px_60px_rgba(0,0,0,0.08)] dark:border-neutral-800 dark:bg-neutral-900 sm:p-12">
          {/* Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-blue-500/5" />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Success Icon */}
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 shadow-inner dark:bg-green-900/30">
              <svg
                className="h-10 w-10 text-green-600 dark:text-green-400"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            {/* Badge */}
            <span className="mt-6 rounded-full border border-green-200 bg-green-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-green-700 dark:border-green-900/40 dark:bg-green-950/30 dark:text-green-400">
              Payment Successful
            </span>

            {/* Heading */}
            <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">
              {successMessage}
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-lg text-sm leading-7 text-neutral-600 dark:text-neutral-400 sm:text-base">
              Thank you for shopping with NextShop by Intucate. Your order has
              been confirmed and will be processed shortly.
            </p>

            {/* Info Box */}
            <div className="mt-8 w-full rounded-3xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-950">
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-500 dark:text-neutral-400">
                  Order Status
                </span>

                <span className="font-semibold text-green-600 dark:text-green-400">
                  Confirmed
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-neutral-500 dark:text-neutral-400">
                  Redirect
                </span>

                <span className="font-medium">Returning to homepage...</span>
              </div>
            </div>

            {/* Button */}
            <Link
              href="/"
              onClick={() => {
                setSuccessMessage("");
                clearCart();
              }}
              className="mt-8 inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:scale-[1.02] hover:bg-blue-700 active:scale-[0.98]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // 2. If cart is empty, show the empty screen
  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-neutral-50 px-4 py-12 text-neutral-900 dark:bg-neutral-950 dark:text-white">
        <div className="mx-auto max-w-3xl rounded-3xl border border-neutral-200 bg-white p-8 text-center shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
          <h1 className="text-3xl font-semibold">Your cart is empty</h1>
          <p className="mt-3 text-neutral-600 dark:text-neutral-400">
            Add some products to see them here.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  // 3. Otherwise, show the cart
  return (
    <main className="min-h-screen bg-neutral-50 px-4 py-8 text-neutral-900 dark:bg-neutral-950 dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Shopping Cart
            </h1>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
              Review your items before checkout.
            </p>
          </div>

          <button
            onClick={clearCart}
            className="inline-flex rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
          >
            Clear cart
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <section className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-3xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:flex-row"
              >
                <div className="relative h-32 w-full overflow-hidden rounded-2xl bg-neutral-100 sm:h-28 sm:w-28 dark:bg-neutral-800">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <h2 className="text-lg font-medium">{item.name}</h2>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      ${item.price} each
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="rounded-full border border-neutral-200 px-3 py-1 text-sm hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
                    >
                      −
                    </button>
                    <span className="min-w-8 text-center text-sm font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => addToCart(item)}
                      className="rounded-full border border-neutral-200 px-3 py-1 text-sm hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-auto text-sm font-medium text-red-600 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="flex items-start justify-between sm:flex-col sm:items-end">
                  <p className="text-lg font-semibold">
                    ${item.price * item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </section>

          <aside className="h-fit rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
            <h2 className="text-lg font-semibold">Order summary</h2>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-neutral-600 dark:text-neutral-400">
                  Items
                </span>
                <span>{cart.reduce((t, item) => t + item.quantity, 0)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-600 dark:text-neutral-400">
                  Total
                </span>
                <span className="text-lg font-semibold">${cartTotal}</span>
              </div>
            </div>

            <button
              onClick={() => {
                // Just set the success state! Let the component re-render into the success screen.
                setSuccessMessage("Order placed successfully!");
              }}
              className="mt-6 w-full rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
            >
              Proceed to checkout
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}
