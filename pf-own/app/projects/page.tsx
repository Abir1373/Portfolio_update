"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

interface Project {
  id: string;
  project_name: string;
  description: string | null;
  client_code_url: string | null;
  server_code_url: string | null;
  image_links: string[];
}

interface SearchForm {
  search: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Individual Project Card with Image Slider
function ProjectCard({ project }: { project: Project }) {
  const [currentImage, setCurrentImage] = useState(0);

  const images = project.image_links?.filter(Boolean) || [];
  const totalImages = images.length;

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % totalImages);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + totalImages) % totalImages);
  };

  return (
    <article className="group grid overflow-hidden rounded-2xl border border-white/[0.08] bg-[#12110f] transition-all duration-300 hover:border-amber-400/40 hover:shadow-[0_15px_50px_rgba(245,158,11,0.07)] md:grid-cols-[0.9fr_1.1fr]">
      {/* LEFT SIDE - IMAGE SLIDER */}
      <div className="relative min-h-[260px] overflow-hidden bg-[#1b1915] sm:min-h-[320px]">
        {totalImages > 0 ? (
          <>
            <Image
              src={images[currentImage]}
              alt={`${project.project_name} preview ${currentImage + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-contain p-3 transition-all duration-500"
              priority={currentImage === 0}
            />
            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            {/* Image Count */}
            <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 text-xs text-white backdrop-blur-md">
              {currentImage + 1} / {totalImages}
            </span>

            {/* Slider Controls */}
            {totalImages > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevImage}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition hover:border-amber-400 hover:bg-amber-400 hover:text-black"
                >
                  ←
                </button>

                <button
                  type="button"
                  onClick={nextImage}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition hover:border-amber-400 hover:bg-amber-400 hover:text-black"
                >
                  →
                </button>

                {/* Slider Indicators */}
                <div className="absolute bottom-5 left-0 flex w-full justify-center gap-2">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setCurrentImage(index)}
                      aria-label={`Show image ${index + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        currentImage === index
                          ? "w-7 bg-amber-400"
                          : "w-2 bg-white/50 hover:bg-white"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="flex h-full min-h-[260px] items-center justify-center">
            <span className="text-7xl font-bold text-amber-400/30">
              {project.project_name.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
      </div>

      {/* RIGHT SIDE - PROJECT DETAILS */}
      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
        {/* Label */}
        <span className="mb-5 w-fit rounded-full border border-amber-400/20 bg-amber-400/[0.07] px-4 py-1.5 text-xs font-medium text-amber-400">
          ✦ Featured Project
        </span>

        {/* Project Title */}
        <h2 className="text-2xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-amber-400 sm:text-3xl">
          {project.project_name}
        </h2>

        {/* Description */}
        <p className="mt-5 text-sm leading-7 text-zinc-400 sm:text-base">
          {project.description ||
            "A project built with modern web technologies."}
        </p>

        {/* Divider */}
        <div className="my-7 h-px w-full bg-white/[0.08]" />

        {/* Links */}
        <div className="flex flex-wrap gap-3">
          {project.client_code_url && (
            <a
              href={project.client_code_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/[0.07] px-5 py-3 text-sm font-medium text-amber-400 transition hover:bg-amber-400 hover:text-black"
            >
              Frontend Code
              <span>↗</span>
            </a>
          )}

          {project.server_code_url && (
            <a
              href={project.server_code_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-zinc-300 transition hover:border-amber-400/40 hover:text-amber-400"
            >
              Backend Code
              <span>↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

// MAIN PROJECT PAGE
export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const { register, watch } = useForm<SearchForm>({
    defaultValues: {
      search: "",
    },
  });

  const search = watch("search");

  // Fetch Projects
  useEffect(() => {
    let isMounted = true;

    const fetchProjects = async () => {
      const response = await fetch(`${API_URL}/projects`, {
        cache: "no-store",
      });

      const result = await response.json();

      if (isMounted) {
        setProjects(result.data || []);
        setLoading(false);
      }
    };

    fetchProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  // Search Projects
  const filteredProjects = projects.filter((project) =>
    project.project_name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <main className="min-h-screen overflow-hidden bg-[#0b0a08] px-5 py-24 text-white sm:px-10 lg:px-16">
      <section className="relative mx-auto max-w-7xl">
        {/* Background Glow */}
        <div className="pointer-events-none absolute left-1/2 top-0 -z-0 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/[0.07] blur-[120px]" />

        {/* Section Header */}
        <div className="relative mb-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/[0.07] px-5 py-2 text-sm font-medium text-amber-400">
            ✦ My Projects
          </span>

          <h1 className="mt-7 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Things I Build <span className="text-amber-400">With Code</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            A collection of projects I have designed and developed, turning
            ideas into clean, scalable, and delightful digital products.
          </p>

          <div className="mx-auto mt-8 h-px w-24 bg-amber-400/60" />
        </div>

        {/* Search & Project Count */}
        <div className="relative mb-10 flex flex-col items-center justify-between gap-5 sm:flex-row">
          <p className="text-sm text-zinc-500">
            {loading
              ? "Loading projects..."
              : `${filteredProjects.length} Projects Found`}
          </p>

          <div className="w-full sm:max-w-xs">
            <input
              {...register("search")}
              type="search"
              placeholder="Search projects..."
              className="w-full rounded-full border border-white/10 bg-[#12110f] px-5 py-3.5 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-amber-400/50"
            />
          </div>
        </div>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="space-y-7">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="grid animate-pulse overflow-hidden rounded-2xl border border-white/10 bg-[#12110f] md:grid-cols-2"
              >
                <div className="min-h-[280px] bg-white/[0.04]" />
                <div className="flex flex-col justify-center space-y-5 p-8">
                  <div className="h-4 w-32 rounded bg-white/10" />
                  <div className="h-8 w-2/3 rounded bg-white/10" />
                  <div className="h-4 w-full rounded bg-white/10" />
                  <div className="h-4 w-4/5 rounded bg-white/10" />
                  <div className="h-10 w-40 rounded-full bg-white/10" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredProjects.length > 0 ? (
          /* Projects List */
          <div className="space-y-7">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="rounded-2xl border border-white/10 bg-[#12110f] px-6 py-20 text-center">
            <h2 className="text-2xl font-semibold">
              {projects.length === 0 ? "No Projects Yet" : "No Projects Found"}
            </h2>

            <p className="mt-3 text-sm text-zinc-500">
              {projects.length === 0
                ? "My projects will appear here soon."
                : "Try searching with another project name."}
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
