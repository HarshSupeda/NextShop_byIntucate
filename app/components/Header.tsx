"use client";

import Link from "next/link";
import { useCart } from "@/app/context/CartContext";

export default function Header() {
  const { cart } = useCart();
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/85 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-950/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-2xl"
        >
          <div className="flex items-end gap-1">
            <span className="text-xl font-semibold tracking-tight sm:text-2xl">
              Next<span className="text-blue-600">Shop</span>
            </span>

            <span className="mb-0.5 text-[10px] font-medium uppercase tracking-wide text-neutral-400 dark:text-neutral-500">
              by Intucate
            </span>
          </div>{" "}
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/deals"
            className="hidden rounded-full px-4 py-2 text-sm font-medium text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white sm:inline-flex"
          >
            Daily Deals
          </Link>

          <Link
            href="/cart"
            className="inline-flex items-center rounded-full bg-neutral-100 px-4 py-2 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-200 dark:bg-neutral-800 dark:text-white dark:hover:bg-neutral-700"
          >
            Cart
            {itemCount > 0 && (
              <span className="ml-2 rounded-full bg-blue-600 px-2 py-0.5 text-xs font-bold text-white">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
