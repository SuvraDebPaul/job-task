// app/shop/page.jsx
"use client";

import { useEffect, useState, useMemo } from "react";
import Container from "@/components/Container";
import ProductCard from "./_components/ProductCard";
import { FiSearch, FiX } from "react-icons/fi"; // optional: install react-icons if not already

export default function ShopPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const pageSize = 12; // modern shops often show 12–16 per page

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await fetch(`${process.env.NEXT_PUBLIC_DOMAIN}/api/items`);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setItems(data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filteredAndSorted = useMemo(() => {
    let result = [...items];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (i) =>
          i.name?.toLowerCase().includes(q) ||
          i.description?.toLowerCase().includes(q) ||
          i.category?.toLowerCase().includes(q)
      );
    }

    // Category
    if (category) {
      result = result.filter((i) => i.category === category);
    }

    // Sort
    if (sort === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else {
      // newest (default)
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return result;
  }, [items, category, searchQuery, sort]);

  const totalPages = Math.ceil(filteredAndSorted.length / pageSize);
  const paginated = filteredAndSorted.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const resetFilters = () => {
    setCategory("");
    setSearchQuery("");
    setSort("newest");
    setPage(1);
  };

  return (
    <>
      {/* Hero / Header */}
      <section className="bg-linear-to-br from-base-200/70 to-base-100 border-b border-base-200">
        <Container className="py-16 md:py-24 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-base-content mb-4">
            Our Collection
          </h1>
          <p className="text-lg md:text-xl text-base-content/70 max-w-2xl mx-auto">
            Discover high-quality furniture, electronics, decor, and more —
            curated for modern living.
          </p>
        </Container>
        <div className="bg-base-100 py-12 md:py-16">
          <Container>
            {/* Hero / Title */}
            {/* Filters + Search Bar */}
            <div className="sticky top-0 z-10 backdrop-blur-sm py-2 mb-10">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between ">
                {/* Search */}
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setPage(1);
                    }}
                    className="input input-bordered w-full pl-10"
                  />
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50 text-lg" />
                  {searchQuery && (
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        setPage(1);
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 btn btn-ghost btn-xs"
                    >
                      <FiX />
                    </button>
                  )}
                </div>

                {/* Category & Sort */}
                <div className="flex flex-1 justify-between items-center sm:flex-wrap lg:flex-nowrap gap-3">
                  <select
                    value={category}
                    onChange={(e) => {
                      setCategory(e.target.value);
                      setPage(1);
                    }}
                    className="select select-bordered"
                  >
                    <option value="">All Categories</option>
                    <option value="Furniture">Furniture</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Decor">Decor</option>
                  </select>

                  <select
                    value={sort}
                    onChange={(e) => {
                      setSort(e.target.value);
                      setPage(1);
                    }}
                    className="select select-bordered"
                  >
                    <option value="newest">Newest First</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>

                  {/* {(category || searchQuery || sort !== "newest") && (  )} */}
                  <button onClick={resetFilters} className="btn btn-outline">
                    Reset
                  </button>
                </div>
              </div>
            </div>

            {/* Results count */}
            {!loading && (
              <div className="mb-6 text-base-content/70">
                Showing {paginated.length} of {filteredAndSorted.length}{" "}
                products
              </div>
            )}

            {/* Product Grid */}
            {loading ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="skeleton h-96 w-full rounded-xl"
                  ></div>
                ))}
              </div>
            ) : paginated.length === 0 ? (
              <div className="text-center py-20">
                <h3 className="text-2xl font-semibold mb-3">
                  No products found
                </h3>
                <p className="text-base-content/70 mb-6">
                  Try adjusting your filters or search term.
                </p>
                <button onClick={resetFilters} className="btn btn-primary">
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {paginated.map((item) => (
                  <ProductCard key={item._id} item={item} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {!loading && totalPages > 1 && (
              <div className="flex flex-wrap justify-center items-center gap-2 mt-12">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="btn btn-outline btn-sm"
                >
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(
                    (p) =>
                      p === 1 ||
                      p === totalPages ||
                      (p >= page - 2 && p <= page + 2)
                  )
                  .map((p, idx, arr) => (
                    <div key={p} className="flex items-center">
                      {idx > 0 && arr[idx - 1] !== p - 1 && (
                        <span className="px-3">...</span>
                      )}
                      <button
                        onClick={() => setPage(p)}
                        className={`btn btn-sm ${
                          page === p ? "btn-primary" : "btn-outline"
                        }`}
                      >
                        {p}
                      </button>
                    </div>
                  ))}

                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="btn btn-outline btn-sm"
                >
                  Next
                </button>
              </div>
            )}
          </Container>
        </div>
      </section>
    </>
  );
}
