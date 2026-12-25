"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, useMotionValue, useSpring, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { SectionHeading } from "../ui/SectionHeading";
import { buttonVariants } from "../ui/button";
import { ExternalLink, Star, Images, X, ChevronLeft, ChevronRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import ProjectBeam from "./ProjectBeam";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  adminUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  gradient: string;
  emoji: string;
  useBeam?: boolean;
  logo?: string;
  screenshots?: string[];
}

const projects: Project[] = [
  {
    title: "Personal Portfolio Website",
    description:
      "A premium, highly interactive portfolio website built from scratch. Features smooth scroll animations, glassmorphism design, and a fully responsive layout.",
    technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "GSAP"],
    liveUrl: "https://portfolio159.vercel.app/",
    githubUrl: "https://github.com/vivekkumar23287/PORTFOLIO.git",
    featured: true,
    gradient: "#ffffff",
    emoji: "✨",
    logo: "/images/icon.png",
    screenshots: [
      "/images/PORTFOLIO IMAGE 1.png",
      "/images/PORTFOLIO IMAGE 2.png",
      "/images/PORTFOLIO IMAGE 3.png",
      "/images/PORTFOLIO IMAGE 4.png",
    ],
  },
  {
    title: "Smart Career Automation System",
    description:
      "A comprehensive platform designed to automate career-related processes. Built alongside a dedicated admin portal for database management and system oversight.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    liveUrl: "https://smart-career-automation159.vercel.app/",
    adminUrl: "https://smart-career-automation-system-admi-tau.vercel.app/",
    githubUrl: "https://github.com/vivekkumar23287/Smart-Career-Automation.git",
    featured: true,
    gradient: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
    emoji: "🚀",
    useBeam: true,
    screenshots: [
      "/images/SMART IMAGE 1.png",
      "/images/SMART IMAGE 2.png",
      "/images/SMART IMAGE 3.png",
      "/images/SMART IMAGE 4.png",
    ],
  },
  {
    title: "Rapid RatioG",
    description:
      "A financial dashboard providing live prices and interactive charts for NSE Nifty50 and top 5 companies. Features integrated Excel support with download capabilities. (More details to be added).",
    technologies: ["React", "API Integration", "Chart.js", "ExcelJS"],
    liveUrl: "https://rapid-ratiog159.vercel.app/",
    githubUrl: "https://github.com/vivekkumar23287/RAPID-RATIOG.git",
    featured: false,
    gradient: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
    emoji: "📈",
    useBeam: true,
    screenshots: [
      "/images/rapid image 2.png",
      "/images/rapid image 3.png",
      "/images/rapid image 4.png",
      "/images/rapid image1.png",
    ],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden"
      style={{
        background: "var(--bg-secondary)",
        paddingTop: "60px",
        paddingBottom: "80px"
      }}
    >

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-[150px] pointer-events-none"
        style={{ background: "var(--accent)" }}
      />

      <div className="section-container relative z-10">
        <SectionHeading
          label="Projects"
          title="Things I've Built"
        />


        <div className="flex flex-col items-center gap-8 sm:gap-12 mt-8 sm:mt-12 w-full">
          {projects.map((project, index) => (
            <div key={index} className="w-[92vw] sm:w-[85vw] md:w-[460px] lg:w-[520px] xl:w-[540px] flex flex-col">
              <FeaturedProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProjectCard({ project, index }: { project: Project, index?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  const [isMobile, setIsMobile] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const openGallery = (initialIndex = 0) => {
    setGalleryIndex(initialIndex);
    setGalleryOpen(true);
  };

  const closeGallery = useCallback(() => {
    setGalleryOpen(false);
    setTimeout(() => {
      triggerRef.current?.focus();
    }, 0);
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);




  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });



  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 20,
    restDelta: 0.001
  });





  const isEven = index !== undefined && index % 2 === 0;
  const backCardTarget = isEven ? "-55%" : "55%";
  const frontCardTarget = isEven ? "55%" : "-55%";

  // Disable split animation on mobile
  const mobileZero = "0%";






  const backCardX = useTransform(
    smoothProgress,
    [0, 0.25, 0.4, 0.6, 0.75, 1],
    isMobile
      ? [mobileZero, mobileZero, mobileZero, mobileZero, mobileZero, mobileZero]
      : ["0%", "0%", backCardTarget, backCardTarget, "0%", "0%"]
  );

  const frontCardX = useTransform(
    smoothProgress,
    [0, 0.25, 0.4, 0.6, 0.75, 1],
    isMobile
      ? [mobileZero, mobileZero, mobileZero, mobileZero, mobileZero, mobileZero]
      : project.screenshots ? ["0%", "0%", frontCardTarget, frontCardTarget, "0%", "0%"] : ["0%", "0%", "0%", "0%", "0%", "0%"]
  );

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div className="relative w-full h-full" ref={ref}>


      {project.screenshots && !isMobile && (
        <motion.div
          className="absolute left-0 right-0 top-1/2 w-full rounded-2xl z-0 overflow-hidden shadow-2xl"
          style={{
            x: backCardX,
            y: "-50%",
            aspectRatio: "16 / 9",
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            transformOrigin: "bottom left",
          }}
        >
          <ScreenshotGallery
            images={project.screenshots}
            projectTitle={project.title}
            onOpenGallery={openGallery}
            triggerRef={triggerRef}
          />
        </motion.div>
      )}

      {/* Main Card (Front Card) */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        onMouseMove={handleMouseMove}
        className="relative z-10 rounded-2xl group overflow-hidden flex flex-col h-full flex-grow shadow-xl"
        style={{
          x: isMobile ? undefined : frontCardX,
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          padding: isMobile ? "12px 16px 24px 16px" : "12px 36px 36px 36px",
        }}
      >
      {/* Mouse-follow light effect */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "radial-gradient(circle, var(--accent-glow), transparent 70%)",
          left: springX,
          top: springY,
          transform: "translate(-50%, -50%)",
        }}
      />

      <div className="relative z-10 flex flex-col gap-2 items-start h-full flex-grow">

        {project.useBeam ? (
          <div className="w-full shrink-0">
            {project.title === "Smart Career Automation System" ? (
              <ProjectBeam
                leftImg="/images/ADMIN.png"
                leftAlt="Admin Portal"
                leftScaleClass="rounded-full"
                rightImg="/images/Logo.png"
                rightAlt="Smart Career Logo"
                rightScaleClass="rounded-full scale-[1.7]"
                rightPaddingClass="p-0"
                startColor="#6366f1"
                stopColor="#10b981"
              />
            ) : (
              <ProjectBeam
                leftImg="/images/logo4.png"
                leftAlt="Nifty50 Logo"
                leftScaleClass="scale-[1.4]"
                leftPaddingClass="p-0"
                rightImg="/images/logo3.png"
                rightAlt="NSE Tracker Logo"
                startColor="#f59e0b"
                stopColor="#ef4444"
              />
            )}
          </div>
        ) : (
          <div
            className="w-full h-[180px] sm:h-[240px] rounded-2xl flex items-center justify-center shrink-0 overflow-hidden relative"
            style={{ background: project.gradient }}
          >
            {project.logo ? (
              <div className="z-10 flex size-24 sm:size-36 items-center justify-center rounded-full border border-gray-100 bg-white p-2 shadow-lg overflow-hidden relative">
                <div className="relative w-full h-full">
                  <Image
                    src={project.logo}
                    alt={`${project.title} Logo`}
                    fill
                    sizes="(max-width: 640px) 96px, 144px"
                    className="object-contain rounded-full"
                  />
                </div>
              </div>
            ) : (
              <span className="text-8xl">{project.emoji}</span>
            )}
          </div>
        )}

        <div className="flex-1 flex flex-col w-full h-full">
          <div className="flex items-center gap-2 mb-3">
            <Star size={16} style={{ color: "#10b981" }} fill="#10b981" />
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#10b981" }}>
              Featured Project
            </span>
          </div>
          <h3
            className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3"
            style={{ color: "var(--text-primary)" }}
          >
            {project.title}
          </h3>
          <p
            className="text-sm sm:text-base leading-relaxed mb-4 sm:mb-6"
            style={{ color: "var(--text-secondary)" }}
          >
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-sm text-xs font-medium"
                style={{
                  background: "var(--bg-secondary)",
                  color: "var(--text-secondary)",
                  border: "1px solid var(--border)",
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="h-3 sm:h-6" />

          <div className="flex flex-wrap gap-2">
            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  variant: "primary",
                  size: "md",
                  className: "w-full sm:w-auto whitespace-nowrap",
                })}
                style={{
                  background: "var(--gradient-accent)",
                  padding: "10px 14px"
                }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <ExternalLink size={16} /> Live Demo
              </motion.a>
            )}
            {project.adminUrl && (
              <motion.a
                href={project.adminUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  variant: "primary",
                  size: "md",
                  className: "w-full sm:w-auto whitespace-nowrap",
                })}
                style={{
                  background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                  padding: "10px 14px"
                }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <ExternalLink size={16} /> Admin Portal
              </motion.a>
            )}
            {project.githubUrl && (
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  variant: "ghost",
                  size: "md",
                  className: "w-full sm:w-auto whitespace-nowrap",
                })}
                style={{
                  border: "1.5px solid var(--border-hover)",
                  color: "var(--text-primary)",
                  padding: "10px 14px",
                  transition: "border-color 0.3s ease",
                }}
                whileHover={{ scale: 1.05, y: -2 }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "";
                }}
                whileTap={{ scale: 0.97 }}
              >
                <SiGithub style={{ fontSize: 16 }} /> Source Code
              </motion.a>
            )}
            {project.screenshots && isMobile && (
              <button
                ref={triggerRef}
                type="button"
                onClick={() => openGallery(0)}
                aria-label={`View gallery for ${project.title}`}
                className={buttonVariants({
                  variant: "secondary",
                  size: "md",
                  className: "w-full sm:w-auto whitespace-nowrap",
                })}
                style={{ padding: "10px 14px" }}
              >
                <Images size={16} style={{ color: "#10b981" }} /> View Gallery
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>

    {project.screenshots && (
      <ProjectGalleryModal
        isOpen={galleryOpen}
        onClose={closeGallery}
        images={project.screenshots}
        projectTitle={project.title}
        currentIndex={galleryIndex}
        onChangeIndex={setGalleryIndex}
      />
    )}
    </div>
  );
}

function ScreenshotGallery({
  images,
  projectTitle,
  onOpenGallery,
  triggerRef,
}: {
  images: string[];
  projectTitle: string;
  onOpenGallery: (idx: number) => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}) {

  const [activeImg, setActiveImg] = useState(3);

  return (
    <div
      className="relative w-full h-full"
      style={{ background: "#0a0a0a" }}
      onMouseLeave={() => setActiveImg(3)}
    >
      {images.map((src, idx) => (
        <Image
          key={idx}
          src={src}
          alt={`${projectTitle} screenshot ${idx + 1} of ${images.length}`}
          fill
          sizes="(max-width: 768px) 100vw, 500px"
          className="absolute inset-0 w-full h-full object-contain transition-opacity duration-700 ease-in-out"
          style={{ opacity: activeImg === idx ? 1 : 0 }}
          priority={idx === 3}
        />
      ))}


      <button
        ref={triggerRef}
        type="button"
        onClick={() => onOpenGallery(activeImg)}
        aria-label={`View gallery for ${projectTitle}`}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full z-20 transition-all duration-300 flex items-center gap-2.5 shadow-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-2 hover:scale-105"
        style={{
          background: "rgba(10, 10, 10, 0.85)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.2)",
        }}
      >
        <Images size={14} style={{ color: "#10b981" }} />
        <span className="text-xs tracking-[0.15em] uppercase font-bold text-white">View Gallery</span>
      </button>


      <div className="absolute inset-0 flex z-10">
        {[0, 1, 2].map((idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Preview ${projectTitle} screenshot ${idx + 1} of ${images.length}`}
            className={`flex-1 h-full cursor-pointer bg-transparent focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-[-2px] ${
              idx < 2 ? "border-r border-black/40" : ""
            }`}
            onMouseEnter={() => setActiveImg(idx)}
            onFocus={() => setActiveImg(idx)}
            onClick={() => onOpenGallery(idx)}
          />
        ))}
      </div>
    </div>
  );
}

function ProjectGalleryModal({
  isOpen,
  onClose,
  images,
  projectTitle,
  currentIndex,
  onChangeIndex,
}: {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  projectTitle: string;
  currentIndex: number;
  onChangeIndex: (index: number) => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        onChangeIndex((currentIndex + 1) % images.length);
      } else if (e.key === "ArrowLeft") {
        onChangeIndex((currentIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIndex, images.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} screenshot gallery`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6"
          style={{ background: "rgba(0, 0, 0, 0.82)", backdropFilter: "blur(16px)" }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            className="relative w-full max-w-4xl rounded-2xl overflow-hidden p-4 sm:p-6"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                  {projectTitle}
                </h3>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  Screenshot {currentIndex + 1} of {images.length}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close gallery"
                className={buttonVariants({ variant: "icon", size: "icon" })}
              >
                <X size={16} />
              </button>
            </div>

            <div
              className="relative w-full rounded-xl overflow-hidden mb-4"
              style={{ aspectRatio: "16 / 9", background: "#0a0a0a" }}
            >
              <Image
                src={images[currentIndex]}
                alt={`${projectTitle} screenshot ${currentIndex + 1} of ${images.length}`}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex - 1 + images.length) % images.length)}
                aria-label="Previous screenshot"
                className={buttonVariants({ variant: "secondary", size: "sm" })}
              >
                <ChevronLeft size={16} /> Previous
              </button>

              <div className="flex items-center gap-2">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onChangeIndex(idx)}
                    aria-label={`Select screenshot ${idx + 1}`}
                    aria-current={idx === currentIndex ? "true" : undefined}
                    className="w-2.5 h-2.5 rounded-full transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-500"
                    style={{
                      background: idx === currentIndex ? "#10b981" : "var(--border-hover)",
                    }}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex + 1) % images.length)}
                aria-label="Next screenshot"
                className={buttonVariants({ variant: "secondary", size: "sm" })}
              >
                Next <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


