import { ArrowUpRight } from "lucide-react";
import { SectionBackground } from "../common/SectionBackground";
import { contactDetails } from "../common/data.js";

export const Contact = () => {
  return (
    <section
      className="relative isolate overflow-hidden px-6 py-28 md:px-12 md:py-36 lg:px-20"
      id="contact"
    >
      <SectionBackground
        image="/images/30.jpg"
        opacity={45}
        overlay="bg-[#E9DFC9]/80"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-16 lg:grid-cols-[1fr_1fr]">
        {/* Heading */}
        <div className="flex flex-col items-start">
          <p className="mb-10 text-sm font-bold tracking-[0.18em] text-[#080604] md:text-base">
            THE NEXT CHAPTER
          </p>

          <h2 className="font-bilderberg text-5xl leading-[1.15] tracking-tight text-[#010101] sm:text-6xl md:text-7xl lg:text-[88px]">
            Let's make
            <br />
            something <i className="font-normal text-[#49301B]">matter.</i>
          </h2>

          <p className="mt-8 max-w-sm text-sm font-semibold leading-7 text-[#17120E]">
            <span className="box-decoration-clone rounded-sm bg-[#FFF8E9]/25 px-1 py-0.5">
              Have a project in mind, an opportunity to discuss, or just want to
              connect? I'd love to hear from you.
            </span>
          </p>
        </div>

        {/* Contact Information */}
        <div className="w-full max-w-lg lg:ml-auto">
          <p className="mb-8 text-base font-extrabold tracking-[0.25em] text-[#010101] md:text-lg">
            GET IN TOUCH
          </p>

          <div className="border-t border-[#010101]/50">
            {contactDetails.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-4 border-b border-[#010101]/50 py-6"
              >
                <div>
                  <p className="mb-2 text-[11px] font-extrabold tracking-[0.18em] text-[#080604] md:text-xs">
                    {item.label}
                  </p>

                  {item.link ? (
                    <a
                      href={item.link}
                      target={
                        item.link.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        item.link.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="group inline-flex items-center gap-1.5 rounded-sm bg-[#FFF8E9]/35 px-1 py-0.5 text-sm font-medium text-[#010101] transition-colors duration-300 hover:text-[#5C4A2D] md:text-base"
                    >
                      {item.value}

                      <ArrowUpRight
                        size={15}
                        strokeWidth={2}
                        className="shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-[#010101] md:text-base">
                      <span className="box-decoration-clone rounded-sm bg-[#FFF8E9]/25 px-1 py-0.5">
                        {item.value}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
