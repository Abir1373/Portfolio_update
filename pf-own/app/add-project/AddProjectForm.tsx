"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFieldArray, useForm } from "react-hook-form";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  FileText,
  FolderPlus,
  Image as ImageIcon,
  Loader2,
  Plus,
  Server,
  Sparkles,
  X,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:5000";

const inputClassName =
  "w-full rounded-xl border border-white/[0.09] bg-[#0d0d0c]/80 py-3 pl-11 pr-4 text-sm text-[#f5eee4] outline-none transition placeholder:text-[#6c675f] hover:border-white/[0.15] focus:border-[#d4a455]/70 focus:ring-4 focus:ring-[#d4a455]/[0.08]";

const labelClassName =
  "mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b8ad9e]";

type ProjectFields = {
  projectName: string;
  description: string;
  clientCodeUrl: string;
  serverCodeUrl: string;
  imageLinks: { url: string }[];
};

export default function AddProjectForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFields>({
    mode: "onTouched",
    defaultValues: {
      projectName: "",
      description: "",
      clientCodeUrl: "",
      serverCodeUrl: "",
      imageLinks: [{ url: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "imageLinks",
  });

  const onSubmit = async (values: ProjectFields) => {
    setServerError(null);

    try {
      const response = await fetch(`${API_URL}/projects`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project_name: values.projectName,
          description: values.description || null,
          client_code_url: values.clientCodeUrl || null,
          server_code_url: values.serverCodeUrl || null,
          image_links: values.imageLinks
            .map((image) => image.url)
            .filter(Boolean),
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        message?: string;
      } | null;

      if (!response.ok) {
        throw new Error(result?.message || "Failed to create project.");
      }

      setSuccess(true);
      window.setTimeout(() => router.push("/"), 1300);
    } catch (error: unknown) {
      setServerError(
        error instanceof Error ? error.message : "Could not create project.",
      );
    }
  };

  return (
    <section className="relative isolate min-h-[calc(100vh-5rem)] overflow-hidden bg-[#11100e] px-5 py-12 text-[#f4eee5] sm:px-8 sm:py-16 lg:px-10 lg:py-20">
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#b78237]/[0.08] blur-[130px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-[#8d642d]/[0.07] blur-[140px]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.025] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-xs font-medium text-[#9d9488] transition hover:text-[#e7bd78]"
        >
          <ArrowLeft size={14} /> Back to home
        </Link>

        <div className="grid items-start gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <aside className="pt-2 lg:sticky lg:top-28">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d4a455]/20 bg-[#d4a455]/[0.07] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e7bd78]">
              <Sparkles size={13} /> Admin workspace
            </div>
            <h1 className="max-w-md text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-[#f4eee5] sm:text-5xl">
              Give your latest work a{" "}
              <span className="font-serif italic text-[#d4a455]">
                place to shine.
              </span>
            </h1>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#9e9589]">
              Add the project details, code links, and images you want visitors
              to see in your portfolio.
            </p>

            <div className="mt-9 hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 lg:block">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d4a455]/15 bg-[#d4a455]/[0.07] text-[#d4a455]">
                  <FolderPlus size={18} />
                </span>
                <div>
                  <p className="text-sm font-medium text-[#eee4d6]">
                    Portfolio entry
                  </p>
                  <p className="mt-1 text-xs text-[#81786d]">
                    Project details and media
                  </p>
                </div>
              </div>
              <div className="mt-5 h-px bg-white/[0.07]" />
              <p className="mt-4 text-xs leading-6 text-[#8f8679]">
                Tip: use publicly accessible image URLs so project previews load
                for everyone.
              </p>
            </div>
          </aside>

          <div className="overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-[#191816]/95 shadow-[0_30px_100px_-45px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-5 sm:px-8">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#d4a455]">
                  New entry
                </p>
                <h2 className="mt-1 text-lg font-semibold text-[#f4eee5]">
                  Project details
                </h2>
              </div>
              <span className="rounded-full border border-white/[0.08] bg-black/20 px-3 py-1.5 text-[10px] font-medium text-[#938a7e]">
                DRAFT
              </span>
            </div>

            <div className="p-6 sm:p-8">
              {serverError && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.07] p-4 text-sm text-red-200"
                >
                  <AlertCircle
                    size={17}
                    className="mt-0.5 shrink-0 text-red-300"
                  />
                  <span>{serverError}</span>
                </div>
              )}

              {success && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] p-4 text-sm text-emerald-200"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-emerald-300"
                  />
                  <span>Project created successfully. Taking you back…</span>
                </div>
              )}

              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-6"
              >
                <div>
                  <label htmlFor="project-name" className={labelClassName}>
                    Project name <span className="text-[#d4a455]">*</span>
                  </label>
                  <div className="relative">
                    <FolderPlus
                      size={16}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#83796d]"
                    />
                    <input
                      id="project-name"
                      type="text"
                      maxLength={100}
                      placeholder="e.g. Studio North"
                      aria-invalid={Boolean(errors.projectName)}
                      className={inputClassName}
                      {...register("projectName", {
                        required: "Project name is required.",
                        maxLength: {
                          value: 100,
                          message:
                            "Project name must be 100 characters or fewer.",
                        },
                      })}
                    />
                  </div>
                  {errors.projectName && (
                    <p className="mt-1.5 text-xs text-red-300">
                      {errors.projectName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="project-description"
                    className={labelClassName}
                  >
                    Description
                  </label>
                  <div className="relative">
                    <FileText
                      size={16}
                      className="pointer-events-none absolute left-4 top-4 text-[#83796d]"
                    />
                    <textarea
                      id="project-description"
                      rows={4}
                      maxLength={1000}
                      placeholder="What does it do, and what makes it interesting?"
                      className={`${inputClassName} resize-y pl-11 leading-6`}
                      {...register("description", {
                        maxLength: {
                          value: 1000,
                          message:
                            "Description must be 1000 characters or fewer.",
                        },
                      })}
                    />
                  </div>
                  {errors.description && (
                    <p className="mt-1.5 text-xs text-red-300">
                      {errors.description.message}
                    </p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="client-code" className={labelClassName}>
                      Client code URL
                    </label>
                    <div className="relative">
                      <Code2
                        size={16}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#83796d]"
                      />
                      <input
                        id="client-code"
                        type="text"
                        placeholder="https://github.com/you/client"
                        className={inputClassName}
                        {...register("clientCodeUrl")}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="server-code" className={labelClassName}>
                      Server code URL
                    </label>
                    <div className="relative">
                      <Server
                        size={16}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#83796d]"
                      />
                      <input
                        id="server-code"
                        type="text"
                        placeholder="https://github.com/you/server"
                        className={inputClassName}
                        {...register("serverCodeUrl")}
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/[0.07] pt-6">
                  <div className="mb-3 flex items-end justify-between gap-4">
                    <div>
                      <label className={labelClassName}>Project images</label>
                      <p className="text-xs text-[#81786d]">
                        Add one or more public image URLs.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => append({ url: "" })}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#e7bd78] transition hover:bg-[#d4a455]/[0.08] hover:text-[#f2d49c]"
                    >
                      <Plus size={14} /> Add image
                    </button>
                  </div>

                  <div className="space-y-3">
                    {fields.map((field, index) => (
                      <div key={field.id} className="flex items-center gap-2">
                        <div className="relative min-w-0 flex-1">
                          <ImageIcon
                            size={16}
                            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#83796d]"
                          />
                          <input
                            aria-label={`Project image URL ${index + 1}`}
                            type="text"
                            placeholder={`https://example.com/image-${index + 1}.jpg`}
                            className={inputClassName}
                            {...register(`imageLinks.${index}.url`)}
                          />
                        </div>
                        {fields.length > 1 && (
                          <button
                            type="button"
                            onClick={() => remove(index)}
                            aria-label={`Remove image URL ${index + 1}`}
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] text-[#83796d] transition hover:border-red-400/30 hover:bg-red-400/[0.06] hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300/50"
                          >
                            <X size={16} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/[0.07] pt-6">
                  <button
                    type="submit"
                    disabled={isSubmitting || success}
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#d4a455] px-5 py-3.5 text-sm font-semibold text-[#21190d] shadow-[0_12px_35px_-18px_rgba(212,164,85,0.65)] transition hover:-translate-y-0.5 hover:bg-[#e7bd78] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7bd78] focus-visible:ring-offset-2 focus-visible:ring-offset-[#191816] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={17} className="animate-spin" /> Creating
                        project…
                      </>
                    ) : success ? (
                      <>
                        <CheckCircle2 size={17} /> Project added
                      </>
                    ) : (
                      <>
                        <FolderPlus size={17} /> Add project
                        <ArrowUpRight
                          size={16}
                          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </>
                    )}
                  </button>
                  <p className="mt-3 text-center text-[10px] text-[#71695e]">
                    Fields marked * are required.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
