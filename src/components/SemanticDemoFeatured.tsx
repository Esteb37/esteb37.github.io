import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import VideoEmbedView from "./VideoEmbed";
import { projects } from "@/content/projects";

const project = projects.find((p) => p.id === "semantic-multi-robot")!;

export default function SemanticDemoFeatured() {
  const videos = project.videos ?? [];
  return (
    <section
      id="top"
      aria-labelledby="semantic-featured-title"
      className="relative z-10 -mb-16 pt-24 sm:-mb-24 sm:pt-28"
    >
      <div className="container-page">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 text-sm text-ink-subtle">
          <span className="inline-flex items-center gap-2 font-medium text-accent">
            <Sparkles size={14} /> Featured project
          </span>
          <span>{project.org}</span>
        </div>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="surface relative overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip chip-accent">Multi-robot collaboration</span>
                <span className="chip">Featured project</span>
              </div>
              <span className="text-xs font-medium text-ink-subtle">{project.period}</span>
            </div>

            <div className="px-5 pt-5 sm:px-6 sm:pt-6">
              <h2
                id="semantic-featured-title"
                className="text-2xl font-semibold leading-tight text-ink sm:text-3xl"
              >
                {project.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {project.subtitle}
              </p>
            </div>

            <div className="grid gap-3 border-b border-border p-2 pt-4 sm:grid-cols-2 sm:p-3 sm:pt-5">
              {videos.map((video) => (
                <div key={video.src} className={video.src.includes("reachy") ? "" : "hidden sm:block"}>
                  <VideoEmbedView video={video} />
                  <p className="mt-1.5 px-1 text-xs text-ink-subtle">{video.title}</p>
                </div>
              ))}
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new CustomEvent("open-project", { detail: project.id }))
                  }
                  className="btn btn-primary"
                >
                  Project details <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </motion.article>
      </div>
    </section>
  );
}
