// app/not-found.jsx   ← Next.js App Router custom 404 page
import Link from "next/link";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-base-200/40 flex items-center justify-center px-4 py-12">
      <Container className="text-center max-w-3xl">
        <div className="space-y-8 md:space-y-10">
          {/* Large 404 Number */}
          <h1 className="text-8xl md:text-9xl font-black tracking-tighter text-primary/20">
            404
          </h1>

          {/* Illustration / Graphic */}
          <div className="relative mx-auto w-64 h-64 md:w-80 md:h-80">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-primary/5 animate-pulse-slow"></div>
            </div>
            <div className="relative z-10 text-9xl md:text-[12rem] font-black text-base-content/10 select-none">
              ?
            </div>
          </div>

          {/* Message */}
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-base-content tracking-tight">
              Page Not Found
            </h2>
            <p className="text-lg md:text-xl text-base-content/70 max-w-xl mx-auto leading-relaxed">
              Oops! The page you're looking for doesn't exist or has been moved.
            </p>
          </div>

          {/* Helpful actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Link
              href="/"
              className="btn btn-primary btn-lg px-10 min-w-[180px]"
            >
              Back to Home
            </Link>
            <Link
              href="/shop"
              className="btn btn-outline btn-lg px-10 min-w-[180px]"
            >
              Browse Products
            </Link>
          </div>

          {/* Optional subtle trust / fun element */}
          <p className="text-sm text-base-content/50 mt-12">
            If you believe this is an error, feel free to{" "}
            <Link href="/contact" className="link link-primary">
              contact support
            </Link>
          </p>
        </div>
      </Container>
    </div>
  );
}
