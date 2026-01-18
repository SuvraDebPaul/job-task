"use client";
import { useEffect, useState } from "react";
import Container from "@/components/Container";
import { Star } from "lucide-react";

export default function ItemsSpotlight() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    async function fetchItems() {
      const res = await fetch(`${process.env.NEXT_PUBLIC_DOMAIN}/api/items`);
      const data = await res.json();
      // filter active + stock > 0 and optionally sort by newest or badge
      const featured = data
        .filter((i) => i.status === "active" && i.stock > 0)
        .sort((a, b) => (b.isNewest ? 1 : 0) - (a.isNewest ? 1 : 0))
        .slice(0, 6);
      setItems(featured);
    }
    fetchItems();
  }, []);

  return (
    <section className="relative overflow-hidden">
      {/* subtle gradient background */}
      <div className="absolute inset-0 feature-gradient -z-10" />

      <Container className="py-20">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Featured Items
          </h2>
          <p className="text-base-content/70">
            Top products curated for speed, quality, and style.
          </p>
        </div>

        {/* Items grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <div
              key={item._id}
              className="relative card feature-card group overflow-hidden rounded-2xl p-4 bg-base-100 border transition-transform duration-300 hover:-translate-y-3 hover:shadow-xl"
            >
              {/* Badge */}
              {item.badge && (
                <span className="absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full bg-primary text-primary-content z-10">
                  {item.badge.toUpperCase()}
                </span>
              )}

              {/* Image */}
              <div className="h-52 w-full rounded-xl overflow-hidden bg-base-200 flex items-center justify-center">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Info */}
              <h3 className="mt-4 text-lg font-semibold line-clamp-2">
                {item.name}
              </h3>
              <p className="mt-1 text-sm text-base-content/70 line-clamp-3">
                {item.description}
              </p>

              {/* Price + Rating */}
              <div className="mt-3 flex items-center justify-between">
                <span className="text-lg font-bold">
                  {item.currency} {item.price}
                </span>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={
                        i < Math.round(item.ratings?.average || 0)
                          ? "text-yellow-400"
                          : "text-base-content/30"
                      }
                    />
                  ))}
                  <span className="text-xs text-base-content/50">
                    ({item.ratings?.count || 0})
                  </span>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-4">
                <a
                  href={`/shop/${item._id}`}
                  className="btn btn-sm Light-cyanblue w-full"
                >
                  View Item
                </a>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
