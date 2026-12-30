import { ArrowUpRight } from "lucide-react";
import { SectionBackground } from "../common/SectionBackground";
import { contactDetails } from "../common/data.js";

export const Contact = () => {
  return (
    <section
      className="relative isolate overflow-hidden px-5 py-20 sm:px-6 sm:py-24 md:px-12 md:py-32 lg:px-20"
      id="contact"
    >
      <SectionBackground
        image="/images/30.jpg"
        opacity={45}
        overlay="bg-[#E9DCCB]/75"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-14 md:gap-16 lg:grid-cols-2 lg:items-start">
        {/* Heading */}
        <div className="flex flex-col items-start">
          <p className="mb-8 text-xs font-black tracking-[0.14em] text-[#1A0505] sm:mb-10 sm:text-sm sm:tracking-[0.18em] md:text-base">
            THE NEXT CHAPTER
          </p>

          <h2 className="break-words font-bilderberg text-5xl leading-[1.1] tracking-tight text-[#4A1414] sm:text-6xl md:text-7xl">
            Let's make
            <br />
            something <i className="font-normal text-[#681B28]">matter.</i>
          </h2>

          <p className="mt-8 max-w-sm text-sm font-bold leading-7 text-[#4A1414] sm:text-base sm:leading-8">
            <span className="box-decoration-clone rounded-md bg-[#E9DCCB]/60 px-2 py-1">
              Have a project in mind, an opportunity to discuss, or just want to
              connect? I'd love to hear from you.
            </span>
          </p>
        </div>

        {/* Contact Information */}
        <div className="w-full min-w-0 max-w-lg lg:ml-auto">
          <p className="mb-8 text-sm font-black tracking-[0.18em] text-[#1A0505] sm:text-base sm:tracking-[0.2em]">
            GET IN TOUCH
          </p>

          <div className="border-t border-[#4A1414]/50">
            {contactDetails.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-4 border-b border-[#4A1414]/50 py-5 sm:py-6"
              >
                <div className="min-w-0">
                  <p className="mb-2 text-xs font-black tracking-[0.14em] text-[#1A0505] sm:text-sm sm:tracking-[0.16em] lg:text-base">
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
                      className="group inline-flex max-w-full items-center gap-1.5 break-all rounded-md bg-[#E9DCCB]/60 px-2 py-1 text-sm font-bold text-[#300909] transition-colors duration-300 hover:text-[#681B28] sm:text-base"
                    >
                      {item.value}

                      <ArrowUpRight
                        size={15}
                        strokeWidth={2}
                        className="shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  ) : (
                    <p className="break-words text-sm font-bold text-[#300909] sm:text-base">
                      <span className="box-decoration-clone rounded-md bg-[#E9DCCB]/60 px-2 py-1">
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