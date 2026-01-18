"use client";
import React, { useState } from "react";
import Container from "@/components/Container";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { Quote } from "lucide-react"; // Use quote icon for testimonial

export default function Testimonials() {
  const [testimonials] = useState([
    {
      name: "Aisha",
      text: "Clean UI and fast pages. I love how smooth everything works!",
      imageUrl: "https://i.ibb.co/0sZ9j2F/user1.jpg",
      role: "Product Designer",
    },
    {
      name: "Rahim",
      text: "Adding items was straightforward and the theme toggle is amazing!",
      imageUrl: "https://i.ibb.co/8xX5gkb/user2.jpg",
      role: "Developer",
    },
    {
      name: "Nadia",
      text: "The responsive UI and feature-rich components saved me tons of time!",
      imageUrl: "https://i.ibb.co/kxC1v9Z/user3.jpg",
      role: "Marketing Specialist",
    },
  ]);

  return (
    <section className="relative py-20 overflow-hidden bg-base-200/30">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 -z-10 animate-gradient-slow opacity-20"></div>

      <Container className="text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          What Our Users Say
        </h2>
        <p className="text-base-content/70 max-w-2xl mx-auto mt-2">
          Real feedback from happy users who love using Job Task.
        </p>

        <div className="mt-12">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i}>
                <div className="relative z-20 card bg-base-100 shadow p-8 rounded-3xl text-center flex flex-col items-center transition-transform duration-500 hover:-translate-y-3 hover:shadow border border-base-300 hover:border-primary">
                  {/* Quote Icon */}
                  <Quote className="w-8 h-8 text-primary mb-3" />

                  {/* Avatar */}
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-primary mb-4 animate-bounce-slow">
                    <img
                      src={t.imageUrl}
                      alt={t.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Text */}
                  <p className="italic text-base-content/80 mb-4">“{t.text}”</p>

                  {/* Name & Role */}
                  <h4 className="font-semibold text-lg">{t.name}</h4>
                  {t.role && (
                    <span className="text-sm text-base-content/50">
                      {t.role}
                    </span>
                  )}

                  {/* Glowing underline effect */}
                  <div className="mt-4 h-1 w-16 bg-linear-to-r from-primary via-accent to-secondary rounded-full shadow-lg opacity-70 animate-pulse"></div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </section>
  );
}
