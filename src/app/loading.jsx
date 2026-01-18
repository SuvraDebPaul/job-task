// components/Loading.jsx
export default function Loading({
  message = "Loading Please Wait...",
  size = "lg", // spinner size: xs, sm, md, lg
  fullPage = true, // true = covers whole viewport, false = relative to parent
  blur = true, // whether to apply backdrop blur
}) {
  return (
    <div
      className={`
        fixed inset-0 z-50 
        flex flex-col items-center justify-center 
        bg-base-100/70 ${blur ? "backdrop-blur-sm" : ""}
        transition-opacity duration-300
        ${fullPage ? "fixed inset-0" : "absolute inset-0"}
      `}
      aria-live="polite"
      role="status"
    >
      <div className="flex flex-col items-center gap-6">
        <div
          className={`loading loading-ring loading-${size} text-primary`}
        ></div>

        <div className="text-center space-y-2">
          <p className="text-lg md:text-xl font-medium text-base-content">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}
