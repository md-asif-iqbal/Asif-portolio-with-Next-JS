"use client";

import { useEffect, useState, useRef, Component, ReactNode, ErrorInfo } from "react";
import dynamic from "next/dynamic";
import { Canvas } from "@react-three/fiber";
import { TechCardData } from "@/data/techCards";
import TechCardModal from "@/components/ui/TechCardModal";

// Graceful WebGL Error Boundary so unsupported environments never crash the page
interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn("WebGL Canvas encountered an issue, falling back safely:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

// Dynamically import Scene to avoid SSR issues
const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
});

export default function AntigravityCanvas() {
  const [mounted, setMounted] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedCard, setSelectedCard] = useState<TechCardData | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    setHasWebGL(checkWebGLSupport());

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024 || window.matchMedia("(pointer: coarse)").matches);
    };

    const checkReducedMotion = () => {
      setIsReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    };

    checkMobile();
    checkReducedMotion();

    const handleResize = () => {
      checkMobile();
      checkReducedMotion();
    };

    const handleVisibility = () => {
      setIsTabHidden(document.hidden);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setPointer({ x, y });
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const x = (touch.clientX / window.innerWidth) * 2 - 1;
        const y = -(touch.clientY / window.innerHeight) * 2 + 1;
        setPointer({ x: x * 0.6, y: y * 0.6 });
      }
    };

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(1, Math.max(0, window.scrollY / totalHeight));
        setScrollProgress(progress);
      }
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#07080F]"
        aria-hidden="true"
      >
        {/* Lightweight Skeleton preloader before WebGL mounts */}
        {!mounted && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#07080F]">
            <div className="relative flex items-center justify-center">
              <div className="w-20 h-20 rounded-full border border-[#7CF2D4]/30 animate-ping opacity-30" />
              <div className="absolute w-12 h-12 rounded-full border border-[#7CF2D4]/40 animate-pulse" />
              <div className="absolute w-4 h-4 rounded-full bg-[#7CF2D4] shadow-[0_0_12px_#7CF2D4]" />
            </div>
          </div>
        )}

        {mounted && !isTabHidden && hasWebGL && (
          <WebGLErrorBoundary>
            <Canvas
              camera={{ position: [0, 0.6, 9.5], fov: 38, near: 0.1, far: 100 }}
              dpr={isMobile ? [1, 1.5] : [1, 1.75]}
              frameloop="always"
              gl={{
                antialias: !isMobile,
                alpha: false,
                powerPreference: "high-performance",
                depth: true,
                stencil: false,
              }}
              className="w-full h-full pointer-events-auto"
            >
              <Scene
                isMobile={isMobile}
                isReducedMotion={isReducedMotion}
                pointer={pointer}
                scrollProgress={scrollProgress}
                onSelectCard={(c) => setSelectedCard(c)}
              />
            </Canvas>
          </WebGLErrorBoundary>
        )}
      </div>

      {/* Tech Card Detail Modal Overlay */}
      <TechCardModal
        card={selectedCard}
        onClose={() => setSelectedCard(null)}
      />
    </>
  );
}
