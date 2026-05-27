import Image from "next/image";
import Link from "next/link";
import { getProductById } from "@/lib/products";
import { notFound } from "next/navigation";
import AddToCart from "@/app/components/AddToCart";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-neutral-50 px-4 py-8 text-neutral-900 dark:bg-neutral-950 dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="mb-6 inline-flex text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
        >
          ← Back to products
        </Link>

        <div className="grid gap-8 rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 lg:grid-cols-2 lg:p-8">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-100 dark:bg-neutral-800">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-sm font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Premium product
            </p>

            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              {product.name}
            </h1>

            <p className="mt-4 text-2xl font-semibold text-blue-600 dark:text-blue-400">
              ${product.price}
            </p>

            <p className="mt-6 max-w-xl text-base leading-7 text-neutral-600 dark:text-neutral-300">
              {product.description}
            </p>

            <AddToCart product={product} />
          </div>
        </div>
      </div>
    </main>
  );
}