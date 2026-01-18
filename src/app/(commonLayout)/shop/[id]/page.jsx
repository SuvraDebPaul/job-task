"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Container from "@/components/Container";
import { FaStar, FaChevronRight } from "react-icons/fa";
import Link from "next/link";
import Loading from "@/app/loading";

export default function ItemDetailsPage() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [activeTab, setActiveTab] = useState("Description");

  useEffect(() => {
    (async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_DOMAIN}/api/items/${id}`
      );
      const data = await res.json();
      setItem(data);
    })();
  }, [id]);

  if (!item)
    return (
      <Loading
        message="Loading Please Wait..."
        size="lg"
        fullPage={true}
        blur={true}
      />
    );

  const isInStock = item.stock > 0;
  const isSale = item.badge === "sale";
  const isNew = item.badge === "new";

  const specifications = item.specifications || [
    { key: "Weight", value: "1.5kg" },
    { key: "Material", value: "Plastic" },
    { key: "Color", value: "Blue" },
  ];

  const reviews = item.reviews || [
    { name: "Alice", rating: 5, comment: "Amazing product!" },
    { name: "Bob", rating: 4, comment: "Very good quality." },
  ];

  const tabs = ["Description", "Specifications", "Reviews"];

  return (
    <Container className="py-16">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-sm text-base-content/60 mb-6">
        <Link
          href="/"
          className="hover:underline px-2 py-1 rounded hover:bg-base-200 transition"
        >
          Home
        </Link>
        <FaChevronRight className="text-xs text-base-content/40" />
        <Link
          href="/shop"
          className="hover:underline px-2 py-1 rounded hover:bg-base-200 transition"
        >
          Shop
        </Link>
        <FaChevronRight className="text-xs text-base-content/40" />
        <span className="font-semibold px-2 py-1 bg-base-100 rounded">
          {item.name}
        </span>
      </div>

      {/* Hero Section */}
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Image */}
        <div className="relative bg-base-200 rounded-2xl overflow-hidden">
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-[450px] object-cover transition-transform duration-300 hover:scale-105"
          />
          {item.category && (
            <span className="badge absolute top-4 left-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-white rounded-lg px-3 py-1 text-sm font-semibold">
              {item.category}
            </span>
          )}
          {isSale && (
            <span className="badge absolute top-4 right-4 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg px-3 py-1 text-sm font-semibold">
              SALE
            </span>
          )}
          {isNew && !isSale && (
            <span className="badge absolute top-4 right-4 bg-gradient-to-r from-green-400 to-teal-500 text-white rounded-lg px-3 py-1 text-sm font-semibold">
              NEW
            </span>
          )}
        </div>

        {/* Info Panel */}
        <div className="space-y-6">
          <h1 className="text-3xl md:text-4xl font-extrabold">{item.name}</h1>
          <p className="text-base-content/70 text-lg">{item.description}</p>

          {/* Ratings */}
          {item.ratings && (
            <div className="flex items-center gap-2 text-yellow-500">
              {Array.from({ length: Math.round(item.ratings.average) }).map(
                (_, i) => (
                  <FaStar key={i} />
                )
              )}
              <span className="ml-2 text-sm text-base-content/70">
                {item.ratings.average.toFixed(1)} ({item.ratings.count} reviews)
              </span>
            </div>
          )}

          {/* Stock */}
          <p
            className={`font-medium text-lg ${
              isInStock ? "text-green-600" : "text-red-600"
            }`}
          >
            {isInStock ? "In Stock" : "Out of Stock"}
          </p>

          {/* Price */}
          <div className="flex items-baseline gap-4">
            <span className="text-3xl md:text-4xl font-bold text-cyan-600">
              {item.currency} {item.price}
            </span>
            {isSale && (
              <span className="line-through text-base-content/50 text-lg md:text-xl">
                {item.currency} {(item.price * 1.2).toFixed(2)}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <button className="btn bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-white flex-1 rounded-lg hover:scale-105 transition-transform">
              Add to Cart
            </button>
            <button className="btn btn-primary flex-1 rounded-lg hover:scale-105 transition-transform">
              Buy Now
            </button>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {item.tags.map((tag, i) => (
              <span
                key={i}
                className="badge badge-outline rounded-full px-3 py-1 text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mt-16">
        <div className="flex border-b border-base-300 mb-6 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`px-6 py-2 rounded-t-xl font-medium transition-colors ${
                activeTab === tab
                  ? "bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-white shadow-lg"
                  : "bg-base-100 text-base-content hover:bg-base-200"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-base-100 p-6 rounded-2xl shadow-lg transition min-h-[150px]">
          {activeTab === "Description" && <p>{item.description}</p>}

          {activeTab === "Specifications" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {specifications.map((spec, i) => (
                <div
                  key={i}
                  className="p-4 border rounded-lg bg-base-200 hover:shadow-md transition"
                >
                  <span className="font-semibold">{spec.key}:</span>{" "}
                  {spec.value}
                </div>
              ))}
            </div>
          )}

          {activeTab === "Reviews" && (
            <div className="space-y-4">
              {reviews.map((rev, i) => (
                <div
                  key={i}
                  className="border rounded-lg p-4 hover:shadow-md transition"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold">{rev.name}</span>
                    <div className="flex text-yellow-500">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                  </div>
                  <p className="text-base-content/70">{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        {/* Related Products Section */}
        <div className="mt-20">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center md:text-left">
            You May Also Like
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Static placeholders - replace with real fetch later */}
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="card bg-base-100 shadow-md hover:shadow-xl transition"
              >
                <figure className="h-48 bg-base-200">
                  <div className="w-full h-full flex items-center justify-center text-base-content/40">
                    Related Item {i + 1}
                  </div>
                </figure>
                <div className="card-body p-5">
                  <h3 className="font-semibold">Related Product</h3>
                  <p className="text-primary font-bold">
                    {item.currency} 99.00
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
