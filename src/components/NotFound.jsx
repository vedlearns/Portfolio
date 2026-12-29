
import { ArrowLeft } from "lucide-react";

export const NotFound = () => {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#DED2B9] px-6 text-[#241A14]">

      <div className="absolute inset-5 border border-[#8B642E]/30 md:inset-10" />

      <div className="relative z-10 mx-auto max-w-2xl text-center">

        <p className="mb-8 font-serif text-sm uppercase tracking-[0.35em] text-[#8B642E]">
          The Gallery
        </p>

        <h1 className="font-serif text-[120px] leading-none tracking-tight md:text-[180px]">
          404
        </h1>

        <div className="mx-auto my-8 h-px w-20 bg-[#8B642E]" />

        <h2 className="font-serif text-2xl md:text-4xl">
          Looks like this artwork is missing.
        </h2>

        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#74634F] md:text-base">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back to the gallery.
        </p>

        <a
          href="/"
          className="mt-10 inline-flex items-center gap-3 border border-[#493B2D] px-7 py-4 text-xs font-semibold tracking-[0.18em] transition-all duration-300 hover:bg-[#493B2D] hover:text-[#F0E6D3]"
        >
          <ArrowLeft size={16} />
          BACK TO GALLERY
        </a>

      </div>
    </main>
  );
};
