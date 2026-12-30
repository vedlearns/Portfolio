import { useEffect, useRef, useState } from "react";

export const SectionBackground = ({
  image,
  opacity = 65,
  overlay = "bg-[#DED2B9]",
  priority = false,
}) => {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(priority);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (priority) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "300px",
      }
    );

    const currentElement = containerRef.current;

    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => observer.disconnect();
  }, [priority]);

  return (
    <>
      <div
        ref={containerRef}
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        {isVisible && (
          <img
            src={image}
            alt=""
            aria-hidden="true"
            fetchPriority={priority ? "high" : "low"}
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>

      <div
        className={`absolute inset-0 -z-10 ${overlay}`}
        style={{
          opacity: opacity / 100,
        }}
      />
    </>
  );
};