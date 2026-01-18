// components/shop/ProductCard.jsx
import Link from "next/link";
import Image from "next/image"; // Better for optimization
import { FaStar, FaCartPlus } from "react-icons/fa"; // Added cart icon for visual appeal

export default function ProductCard({ item }) {
  const {
    _id,
    name,
    description,
    imageUrl,
    currency = "BDT",
    price,
    badge = "", // "new" | "sale" | ""
    category,
    tags = [],
    stock = 0,
    ratings = { average: 0, count: 0 },
    createdAt,
  } = item || {};

  const isInStock = stock > 0;
  const isSale = badge === "sale";
  const isNew = badge === "new" || badge === "";

  const displayTags = tags.slice(0, 3);
  const extraTags = Math.max(tags.length - displayTags.length, 0);

  // Optional: calculate discount percentage for sale badge
  const discount = isSale
    ? Math.round(((price * 1.2 - price) / (price * 1.2)) * 100)
    : 0;

  return (
    <div className="group relative card bg-base-100 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-base-200">
      {/* Image Container */}
      <figure className="relative overflow-hidden h-64 bg-base-200">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover transform group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={false} // lazy by default
          />
        ) : (
          <div className="flex h-full items-center justify-center text-base-content/40 text-sm">
            No image
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {category && (
            <span className="badge badge-primary badge-sm px-3 py-1 rounded-full font-medium">
              {category}
            </span>
          )}
          {isNew && (
            <span className="badge badge-success badge-sm px-3 py-1 rounded-full font-medium">
              New
            </span>
          )}
        </div>

        {isSale && (
          <span className="badge badge-error absolute top-3 right-3 px-3 py-1 rounded-full font-medium">
            {discount}% OFF
          </span>
        )}
      </figure>

      {/* Card Body */}
      <div className="card-body p-5">
        {/* Title */}
        <h3 className="font-semibold text-lg line-clamp-2 text-base-content group-hover:text-primary transition-colors">
          {name}
        </h3>

        {/* Description */}
        {description && (
          <p className="text-sm text-base-content/70 line-clamp-2 mt-1">
            {description}
          </p>
        )}

        {/* Tags + Stock */}
        <div className="mt-3 flex flex-wrap gap-2 items-center">
          {displayTags.map((tag, i) => (
            <span
              key={i}
              className="badge badge-outline badge-secondary text-xs px-3 py-1"
            >
              {tag}
            </span>
          ))}
          {extraTags > 0 && (
            <span className="badge badge-outline badge-secondary text-xs px-3 py-1">
              +{extraTags}
            </span>
          )}
          <span
            className={`badge text-xs px-3 py-1 ml-auto font-medium ${
              isInStock ? "badge-success" : "badge-error"
            }`}
          >
            {isInStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        {/* Ratings & Price */}
        <div className="mt-4 flex items-center justify-between">
          {/* Ratings */}
          {ratings.count > 0 ? (
            <div className="flex items-center gap-1">
              <div className="flex text-yellow-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar
                    key={i}
                    className={
                      i < Math.round(ratings.average)
                        ? "text-yellow-500"
                        : "text-base-content/30"
                    }
                  />
                ))}
              </div>
              <span className="text-sm text-base-content/70 ml-2">
                {ratings.average.toFixed(1)} ({ratings.count})
              </span>
            </div>
          ) : (
            <div className="text-sm text-base-content/50">No ratings yet</div>
          )}

          {/* Price */}
          <div className="flex flex-col items-end">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-primary">
                {currency} {price.toLocaleString()}
              </span>
              {isSale && (
                <span className="text-base line-through text-base-content/50">
                  {currency} {(price * 1.2).toLocaleString()}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 flex gap-3">
          <Link
            href={`/shop/${_id}`}
            className="flex-1 btn btn-primary btn-md rounded-xl"
          >
            View Details
          </Link>
          <button
            disabled={!isInStock}
            className={`btn btn-outline btn-md rounded-xl ${
              !isInStock ? "opacity-50 cursor-not-allowed" : ""
            }`}
            aria-label="Add to cart"
          >
            <FaCartPlus className="text-lg" />
          </button>
        </div>
      </div>
    </div>
  );
}
