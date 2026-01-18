// components/SectionHeading.jsx   ← updated for cleaner look
import React from "react";

export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="text-center">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-base-content">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-4 text-lg text-base-content/70 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="mt-6 h-1 w-20 mx-auto bg-primary/60 rounded-full"></div>
    </div>
  );
}
