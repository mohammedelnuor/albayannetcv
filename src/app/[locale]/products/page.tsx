
"use client";

import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import Image from "next/image";
import Navbar from "@/app/components/Navbar";
import Footar from "@/app/components/footar";

const projects = [
  {
    id: 1,
    images: [
      "/images/ho 1.jpg",
      "/images/ho 2.jpg",
      "/images/ho 3.jpg",
      "/images/ho 4.jpg",
      "/images/ho 5.jpg",
      "/images/ho 6.jpg",
    ],
  },
  {
    id: 2,
    images: [
      "/images/t 2.jpg",
      "/images/t1.jpg",
      "/images/t3.jpg",
      "/images/t4.jpg",
      "/images/t5.jpg",
      "/images/t6.jpg",
    ],
  },
  {
    id: 3,
    images: [
      "/images/financial1.jpg",
      "/images/financial2.jpg",
      "/images/financial3.jpg",
      "/images/financial4.jpg",
      "/images/financial5.jpg",
      "/images/financial6.jpg",
    ],
  },
  {
    id: 4,
    images: [
      "/images/pr1.jpg",
      "/images/pr2.jpg",
      "/images/pr3.jpg",
      "/images/pr4.jpg",
      "/images/pr5.jpg",
      "/images/pr6.jpg",
    ],
  },
  {
    id: 5,
    images: [
      "/images/m1.jpeg",
      "/images/m2.jpeg",
      "/images/m3.jpeg",
      "/images/m4.jpeg",
      "/images/m5.jpeg",
      "/images/m6.jpeg",
    ],
  },
];

export default function ProjectsPage() {
  const [selected, setSelected] = useState(0);
  const [activeImage, setActiveImage] = useState<number | null>(null);

  const t = useTranslations("projectsPage");

  const currentProject = projects[selected];
  const imagesLength = currentProject.images.length;

  const nextImage = () => {
    setActiveImage((prev) => {
      if (prev === null) return null;
      return (prev + 1) % imagesLength;
    });
  };

  const previousImage = () => {
    setActiveImage((prev) => {
      if (prev === null) return null;
      return (prev - 1 + imagesLength) % imagesLength;
    });
  };

  const changeProject = (index: number) => {
    setSelected(index);
    setActiveImage(null);
  };

  useEffect(() => {
    if (activeImage === null) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveImage(null);
      }

      if (event.key === "ArrowRight") {
        setActiveImage((prev) =>
          prev === null ? null : (prev + 1) % imagesLength
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveImage((prev) =>
          prev === null
            ? null
            : (prev - 1 + imagesLength) % imagesLength
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage, imagesLength]);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#F4F5F0] text-[#174C4F] font-sans">

        <section className="pt-14 pb-10 px-5 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-[#174C4F]">
            {t("title")}
          </h1>
        </section>

        <main className="max-w-7xl mx-auto px-4 md:px-8 pb-20">

          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {projects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => changeProject(index)}
                className={`px-5 py-3 rounded-xl text-sm md:text-base font-semibold border-2 transition-colors ${
                  selected === index
                    ? "bg-[#174C4F] text-white border-[#174C4F]"
                    : "bg-white text-[#174C4F] border-[#DCE5DF]"
                }`}
              >
                {t(`projects.${project.id}.name`)}
              </button>
            ))}
          </div>

          <section className="bg-white rounded-3xl border border-[#E1E8E2] overflow-hidden">

            <div className="p-6 md:p-10 border-b border-[#E8EDE8]">

              <h2 className="text-2xl md:text-3xl font-bold text-[#174C4F]">
                {t(`projects.${currentProject.id}.name`)}
              </h2>

              <p className="text-[#E58B72] text-base md:text-lg leading-8 mt-5 max-w-4xl">
                {t(`projects.${currentProject.id}.description`)}
              </p>

            </div>

            <div className="p-4 md:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                {currentProject.images.map((img, index) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`${t(`projects.${currentProject.id}.name`)} ${index + 1}`}
                    className="relative w-full aspect-[4/3] bg-[#F4F5F0] rounded-2xl overflow-hidden border border-[#E1E8E2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E58B72]"
                  >
                    <Image
                      src={img}
                      alt={`${t(`projects.${currentProject.id}.name`)} صورة ${index + 1}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-2"
                      priority={index === 0}
                    />
                  </button>
                ))}

              </div>
            </div>

          </section>
        </main>
      </div>

      {activeImage !== null && (
        <div
          className="fixed inset-0 z-[9999] bg-[#101C1C] flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={t(`projects.${currentProject.id}.name`)}
          onClick={() => setActiveImage(null)}
        >

          <button
            type="button"
            onClick={() => setActiveImage(null)}
            aria-label="Close"
            className="absolute top-5 right-5 md:top-7 md:right-8 z-30 w-12 h-12 rounded-full bg-red-600 border-2 border-red-500 text-white text-3xl flex items-center justify-center"
          >
            ×
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              previousImage();
            }}
            aria-label="Previous image"
            className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/15 text-white text-4xl flex items-center justify-center"
          >
            ‹
          </button>

          <div
            className="relative w-full h-[80vh] md:h-[88vh] mx-16 md:mx-28"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              key={`${currentProject.id}-${activeImage}`}
              src={currentProject.images[activeImage]}
              alt={`${t(`projects.${currentProject.id}.name`)} صورة ${activeImage + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              nextImage();
            }}
            aria-label="Next image"
            className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/15 text-white text-4xl flex items-center justify-center"
          >
            ›
          </button>

        </div>
      )}

      <Footar />
    </>
  );
}
