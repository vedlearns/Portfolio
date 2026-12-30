import { ArrowLeft } from "lucide-react";

export const NotFound = () => {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#E9DCCB] px-6 text-[#300909]">
      <div className="absolute inset-5 border border-[#681B28]/40 md:inset-10" />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <p className="mb-8 text-sm font-black uppercase tracking-[0.35em] text-[#681B28]">
          The Gallery
        </p>

        <h1 className="font-bilderberg text-[120px] leading-none tracking-tight text-[#300909] sm:text-[150px] md:text-[180px]">
          404
        </h1>

        <div className="mx-auto my-8 h-px w-20 bg-[#681B28]" />

        <h2 className="font-serif text-2xl font-bold text-[#4A1414] md:text-4xl">
          Looks like this artwork is missing.
        </h2>

        <p className="mx-auto mt-5 max-w-md text-sm font-medium leading-7 text-[#4A1414]/80 md:text-base">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back to the gallery.
        </p>

        <a
          href="/"
          className="mt-10 inline-flex items-center gap-3 border border-[#300909] bg-[#300909] px-7 py-4 text-xs font-extrabold tracking-[0.18em] text-[#E9DCCB] transition-all duration-300 hover:border-[#681B28] hover:bg-[#681B28] hover:text-[#E9DCCB]"
        >
          <ArrowLeft size={16} />
          BACK TO GALLERY
        </a>
      </div>
    </main>
  );
};