import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/products";

export default function Storefront() {
  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <section className="mb-8 rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400">
                Minimal • Modern • Responsive
              </span>

              <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
                Discover tech made for clean shopping
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-6 text-neutral-600 dark:text-neutral-400 sm:text-base">
                A simple storefront with balanced spacing, soft surfaces, and a
                smooth user experience that feels modern on every device.
              </p>
            </div>

            <div className="w-full max-w-xl">
              <div className="flex items-center gap-3 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-3 shadow-sm transition focus-within:ring-2 focus-within:ring-blue-500 dark:border-neutral-800 dark:bg-neutral-950">
                <svg
                  className="h-5 w-5 shrink-0 text-neutral-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m21 21-4.35-4.35m1.85-5.15a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z"
                  />
                </svg>
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-400"
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {["Fast delivery", "Premium quality", "Best sellers", "New arrivals"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {["Fast Search", "Elegant Cards", "Mobile Friendly", "Smooth Hover"].map(
            (item) => (
              <div
                key={item}
                className="rounded-2xl border border-neutral-200 bg-white p-4 text-sm text-neutral-700 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
              >
                {item}
              </div>
            )
          )}
        </section>

        <section className="pb-12">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold sm:text-2xl">Featured Products</h2>
              <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                {products.length} items available
              </p>
            </div>

            <Link
              href="/deals"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              View deals
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <Link href={`/product/${product.id}`} key={product.id} className="group">
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
                  <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-medium tracking-tight">
                      {product.name}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                      {product.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-lg font-semibold text-neutral-900 dark:text-white">
                        ${product.price}
                      </span>

                      <span className="text-sm font-medium text-blue-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:text-blue-400">
                        View Details →
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}