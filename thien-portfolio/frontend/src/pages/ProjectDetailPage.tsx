import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  Building2,
  Calendar,
  CheckCircle2,
  TrendingUp,
  Layers,
  Cpu,
  ArrowRight,
  MessageSquare,
  Bot,
  QrCode,
  Globe2,
  Monitor,
  ZoomIn,
  X,
} from "lucide-react";
import { GithubIcon } from "../components/ui/Icons";
import { ScrollReveal } from "../components/ui/ScrollReveal";
import { usePortfolioStore } from "../stores/usePortfolioStore";
import { PROJECTS_DATA as RAW_PROJECTS_DATA, localizeProjects, getCategoryLabel } from "../data/portfolioData";
import type { ProjectItem } from "../types";

const getCategoryIcon = (category: string) => {
  if (category.toLowerCase().includes("ai")) return Bot;
  if (category.toLowerCase().includes("qr")) return QrCode;
  if (category.toLowerCase().includes("enterprise")) return Cpu;
  return Globe2;
};

export const ProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const language = usePortfolioStore((s) => s.language);
  const isEn = language === "en";
  const PROJECTS_DATA = localizeProjects(RAW_PROJECTS_DATA, language);

  const currentIndex = PROJECTS_DATA.findIndex(
    (p) => p.id === id || p.slug === id
  );
  const project: ProjectItem | undefined = PROJECTS_DATA[currentIndex];
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    setActiveGalleryIdx(0);
    setLightboxImage(null);
  }, [id]);

  useEffect(() => {
    if (!lightboxImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxImage]);

  if (!project) {
    return (
      <div className="pt-32 pb-24 min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-foreground mb-4">
          {isEn ? "Project Not Found" : "Không Tìm Thấy Dự Án"}
        </h2>
        <p className="text-slate-600 dark:text-muted-foreground mb-8 max-w-md">
          {isEn
            ? "The requested project could not be found or has been moved."
            : "Dự án bạn tìm kiếm không tồn tại hoặc đã được cập nhật lại đường dẫn."}
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-lg shadow-emerald-500/25 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isEn ? "Back to Projects List" : "Quay lại danh sách dự án"}</span>
        </Link>
      </div>
    );
  }

  const prevProject =
    currentIndex > 0 ? PROJECTS_DATA[currentIndex - 1] : PROJECTS_DATA[PROJECTS_DATA.length - 1];
  const nextProject =
    currentIndex < PROJECTS_DATA.length - 1 ? PROJECTS_DATA[currentIndex + 1] : PROJECTS_DATA[0];

  const IconComp = getCategoryIcon(project.category);

  return (
    <div className="pt-28 pb-24 min-h-screen">
      <div className="container max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        
        {/* Top Breadcrumb & Back Bar */}
        <ScrollReveal animation="fade-up">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-border/60">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isEn ? "Back to All Projects" : "Quay lại danh sách dự án"}</span>
            </Link>
          </div>
        </ScrollReveal>

        {/* Project Hero Header */}
        <ScrollReveal animation="fade-up">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-700 text-white shadow-sm inline-flex items-center gap-1.5">
                <IconComp className="w-3.5 h-3.5" />
                <span>{getCategoryLabel(project.category, language)}</span>
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-slate-100 dark:bg-card/90 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-border/60 inline-flex items-center gap-1.5 shadow-xs">
                <Building2 className="w-3.5 h-3.5 text-emerald-600 dark:text-cyan-400" />
                <span>{project.company || "AITC"}</span>
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-card/90 border border-slate-200 dark:border-border/60 inline-flex items-center gap-1.5 shadow-xs">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <span>{project.period}</span>
              </span>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 dark:text-white leading-tight sm:leading-snug lg:leading-[1.2] pb-1 text-balance">
              {project.title}
            </h1>

            {project.tagline && (
              <p className="text-base sm:text-lg font-medium text-emerald-700 dark:text-emerald-400 italic">
                {project.tagline.startsWith('"') ? project.tagline : `"${project.tagline}"`}
              </p>
            )}

            {/* Action Bar */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {project.demo_url && (
                <a
                  href={project.demo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-emerald-700 to-teal-700 text-white shadow-md shadow-emerald-700/25 hover:shadow-lg transition-all active:scale-95 cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>{isEn ? "Live Demo" : "Xem trang trực tiếp"}</span>
                </a>
              )}

              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-xl font-semibold text-xs sm:text-sm border border-slate-300 dark:border-border/80 bg-white dark:bg-card/80 text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-card transition-all shadow-sm active:scale-95 cursor-pointer"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              )}

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-xl font-semibold text-xs sm:text-sm border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 transition-all shadow-xs cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{isEn ? "Discuss This Project" : "Thảo luận về dự án"}</span>
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Big Project Showcase Image */}
        {project.image_url && (
          <ScrollReveal animation="fade-up">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-border/70 shadow-2xl bg-slate-900 group">
              <img
                src={project.image_url}
                alt={project.title}
                loading="lazy"
                decoding="async"
                className="w-full h-64 sm:h-96 md:h-[460px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white pointer-events-none">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-300 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-emerald-400/30">
                  Production Enterprise System
                </span>
                <span className="text-xs font-mono text-slate-300 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                  {project.company} • {project.period}
                </span>
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Section 1: Overview & Solution */}
        <ScrollReveal animation="fade-up">
          <div className="rounded-3xl border border-slate-200 dark:border-border/70 bg-white/95 dark:bg-card/75 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-sm">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 dark:border-white/5">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <Cpu className="w-5 h-5" />
              </div>
              <h2 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
                {isEn ? "Project Overview & Engineering Solution" : "Tổng quan bối cảnh & Giải pháp kỹ thuật"}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-prose text-pretty">
              {project.description}
            </p>
          </div>
        </ScrollReveal>

        {/* Section 1.5: Interactive System Screens & Module Showcase */}
        {project.gallery && project.gallery.length > 0 && (() => {
          const safeIdx = Math.min(activeGalleryIdx, project.gallery.length - 1);
          const activeItem = project.gallery[safeIdx];
          return (
            <ScrollReveal animation="fade-up">
              <div className="rounded-3xl border border-slate-200 dark:border-emerald-500/25 bg-white/95 dark:bg-card/80 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-white/5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                      <Monitor className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
                        {isEn ? "Key Modules & Interface Highlights" : "Một Số Phân Hệ & Giao Diện Thực Tế"}
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {isEn ? "Select a module to inspect or click any screenshot to zoom" : "Chọn phân hệ để xem chi tiết hoặc bấm vào ảnh để phóng to"}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-500/30 self-start sm:self-auto">
                    {safeIdx + 1} / {project.gallery.length} {isEn ? "Modules" : "Phân hệ"}
                  </span>
                </div>

                {/* Module Selector Tabs */}
                <div className="flex flex-wrap gap-2">
                  {project.gallery.map((item, idx) => {
                    const isActive = idx === safeIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveGalleryIdx(idx)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                          isActive
                            ? "bg-gradient-to-r from-emerald-700 to-teal-700 text-white shadow-md shadow-emerald-700/25"
                            : "bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:border-emerald-500/40 hover:text-emerald-700 dark:hover:text-emerald-300"
                        }`}
                      >
                        {item.tag}
                      </button>
                    );
                  })}
                </div>

                {/* Active Module Info + Screenshot(s) */}
                <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-[#050d14]/90 p-5 sm:p-6 space-y-5">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                        {activeItem.title}
                      </h3>
                      <span className="text-[11px] font-mono text-emerald-700 dark:text-cyan-400">
                        {activeItem.subtitle}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-prose text-pretty">
                      {activeItem.description}
                    </p>
                  </div>

                  {/* Single or Paired Screenshots */}
                  <div
                    className={`grid gap-4 ${
                      activeItem.images.length > 1 ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    {activeItem.images.map((imgSrc, imgIdx) => {
                      const stepLabel =
                        activeItem.images.length > 1
                          ? imgIdx === 0
                            ? isEn
                              ? "Step 1 • Filter & Select Devices"
                              : "Bước 1 • Lọc & Chọn Thiết Bị"
                            : isEn
                            ? "Step 2 • Side-by-Side Comparison"
                            : "Bước 2 • Bảng So Sánh Chi Tiết"
                          : activeItem.title;

                      return (
                        <button
                          key={imgSrc}
                          type="button"
                          onClick={() => setLightboxImage({ src: imgSrc, title: stepLabel })}
                          className="group relative rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-950 text-left shadow-md hover:border-emerald-500/60 transition-all cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        >
                          {/* Subtle Window Chrome */}
                          <div className="flex items-center justify-between px-3.5 py-2 bg-slate-900/95 border-b border-white/10">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                              <span className="ml-2 text-[11px] font-mono text-slate-300 truncate max-w-[220px] sm:max-w-xs">
                                {stepLabel}
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 opacity-80 group-hover:opacity-100">
                              <ZoomIn className="w-3.5 h-3.5" />
                              <span>{isEn ? "Zoom" : "Phóng to"}</span>
                            </span>
                          </div>

                          <div className="bg-slate-950 overflow-hidden">
                            <img
                              src={imgSrc}
                              alt={stepLabel}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-auto max-h-[460px] object-contain mx-auto transition-transform duration-500 group-hover:scale-[1.015]"
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })()}

        {/* Section 2: Technical Metrics & Key Achievements */}
        {project.metrics && project.metrics.length > 0 && (
          <ScrollReveal animation="fade-up">
            <div className="rounded-3xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/20 backdrop-blur-xl p-6 sm:p-8 space-y-5 shadow-sm">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider">
                <TrendingUp className="w-5 h-5" />
                <span>{isEn ? "Performance Impact & Technical Metrics" : "Chỉ số hiệu năng & Thành tựu kỹ thuật"}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {project.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl border border-emerald-300/60 dark:border-emerald-500/20 bg-white/90 dark:bg-card/90 shadow-xs flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 leading-snug">
                      {metric}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Section 3: Deep Architecture & Implementation Features */}
        {project.features && project.features.length > 0 && (
          <ScrollReveal animation="fade-up">
            <div className="rounded-3xl border border-slate-200 dark:border-border/70 bg-white/95 dark:bg-card/75 backdrop-blur-xl p-6 sm:p-8 space-y-5 shadow-sm">
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 dark:border-white/5">
                <div className="w-9 h-9 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <h2 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
                  {isEn ? "Core Architecture & Implementation Highlights" : "Kiến trúc hệ thống & Điểm nhấn triển khai"}
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02] flex items-start gap-3"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 shrink-0 mt-2 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                    <span className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Section 4: Tech Stack Breakdown */}
        <ScrollReveal animation="fade-up">
          <div className="rounded-3xl border border-slate-200 dark:border-border/70 bg-white/95 dark:bg-card/75 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-sm">
            <h2 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white uppercase tracking-wider">
              {isEn ? "Full Technology Stack" : "Công nghệ & Thư viện sử dụng"}
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {project.tech_stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-xl font-mono text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 shadow-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom Project-to-Project Navigation */}
        <ScrollReveal animation="fade-up">
          <div className="pt-6 border-t border-slate-200 dark:border-border/60 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to={`/projects/${prevProject.id}`}
              className="p-5 rounded-2xl border border-slate-200 dark:border-border/60 bg-white/90 dark:bg-card/70 hover:border-emerald-500/50 transition-all flex items-center justify-between group shadow-xs"
            >
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{isEn ? "Previous Project" : "Dự án trước"}</span>
                </span>
                <span className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                  {prevProject.title}
                </span>
              </div>
            </Link>

            <Link
              to={`/projects/${nextProject.id}`}
              className="p-5 rounded-2xl border border-slate-200 dark:border-border/60 bg-white/90 dark:bg-card/70 hover:border-emerald-500/50 transition-all flex items-center justify-between group shadow-xs text-right"
            >
              <div className="space-y-1 ml-auto">
                <span className="text-[11px] font-mono text-slate-400 flex items-center justify-end gap-1">
                  <span>{isEn ? "Next Project" : "Dự án tiếp theo"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                  {nextProject.title}
                </span>
              </div>
            </Link>
          </div>
        </ScrollReveal>

      </div>

      {/* Fullscreen Lightbox for Screenshots */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[160] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
        >
          <div
            className="relative max-w-6xl w-full max-h-[90vh] flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white px-1">
              <span className="text-xs sm:text-sm font-mono font-semibold text-emerald-300">
                {lightboxImage.title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-slate-950 shadow-2xl">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="w-full max-h-[80vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
