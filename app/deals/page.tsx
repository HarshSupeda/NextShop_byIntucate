import Image from "next/image";

async function getDeals() {
  try {
    const res = await fetch("https://fakestoreapi.com/products?limit=3", {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error("Failed to fetch deals");
    }

    return await res.json();
  } catch {
    return [
      {
        id: 1,
        title: "Limited Offer Product",
        price: 29.99,
        image:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: 2,
        title: "Daily Deal Gadget",
        price: 49.99,
        image:
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: 3,
        title: "Smart Accessory",
        price: 19.99,
        image:
          "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=80",
      },
    ];
  }
}

export default async function DealsPage() {
  const deals = await getDeals();

  return (
    <main className="min-h-screen bg-neutral-50 px-4 py-8 text-neutral-900 dark:bg-neutral-950 dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Flash Deals
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-neutral-600 dark:text-neutral-400 sm:text-base">
          A clean deal page with hourly updates and soft card styling.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {deals.map((deal: any) => (
            <article
              key={deal.id}
              className="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
            >
              <div className="relative aspect-[4/3] bg-neutral-100 dark:bg-neutral-800">
                <Image
                  src={deal.image}
                  alt={deal.title}
                  fill
                  className="object-contain p-4"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <div className="p-5">
                <h2 className="line-clamp-2 text-lg font-medium">
                  {deal.title}
                </h2>
                <p className="mt-2 text-lg font-semibold text-green-600 dark:text-green-400">
                  ${deal.price}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}