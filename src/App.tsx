import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";

const Logo = () => (
  <svg width="18" height="18" viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill="rgb(84, 84, 84)" d="M 160 88 L 194 34 L 216 0 L 256 0 L 256 40 L 221.5 93.5 L 200 128 L 256 128 L 256 256 L 96 256 L 96 168 L 64.246 220 L 40 256 L 0 256 L 0 216 L 34 162 L 56 128 L 0 128 L 0 0 L 160 0 Z" />
  </svg>
);

const SplashScreen = ({ onComplete }: { onComplete: () => void, key?: string }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 4000; // 4 seconds
    const interval = 40; // 40ms * 100 = 4000ms
    
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1;
      });
    }, interval);

    const completionTimer = setTimeout(onComplete, duration);

    return () => {
      clearInterval(timer);
      clearTimeout(completionTimer);
    };
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.2, ease: "easeInOut" } }}
      className="fixed inset-0 z-[100] min-h-screen overflow-hidden bg-black flex items-center justify-center"
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 grayscale-[0.2] pointer-events-none"
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4" type="video/mp4" />
      </video>

      {/* Progress Counter */}
      <div className="relative z-20 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono text-white text-6xl sm:text-8xl md:text-9xl font-bold tracking-tighter"
        >
          {progress}<span className="text-2xl sm:text-4xl md:text-5xl opacity-40">%</span>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-4 font-mono text-[10px] tracking-[0.5em] uppercase text-zinc-500 font-bold"
        >
          Initialising Digital World
        </motion.div>
      </div>

      {/* Cinematic Overlays */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] z-[5] opacity-30" />
      <div className="absolute inset-0 pointer-events-none z-[6] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.04] mix-blend-overlay" />

      {/* Bottom Blur Overlay for Cinematic feel */}
      <div 
        className="absolute inset-0 pointer-events-none backdrop-blur-xl z-[1]"
        style={{
          WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 45%)',
          maskImage: 'linear-gradient(to top, black 0%, transparent 45%)'
        }}
      />
    </motion.div>
  );
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<"home" | "project">("home");

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black overflow-x-hidden relative">
      <AnimatePresence mode="wait">
        {isLoading && (
          <SplashScreen key="loader" onComplete={() => setIsLoading(false)} />
        )}

        {!isLoading && currentPage === "home" && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -50, transition: { duration: 0.5 } }}
            className="relative min-h-screen"
          >
            {/* Background Video Container */}
            <div className="relative sm:absolute sm:inset-0 w-full h-[60vh] sm:h-full overflow-hidden z-0">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover opacity-70 sm:opacity-40 pointer-events-none mix-blend-screen"
              >
                <source src="https://d8j0ntlcm91z4.cloudfront.net/user_3DJWvslQhFmcImdCgo6Xk1cHUmH/hf_20260508_213239_4a0314bc-585b-46e7-bf94-8b2bc6306dcc.mp4" type="video/mp4" />
              </video>
              {/* Mobile Gradient Fade to Black */}
              <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black via-black/80 to-transparent sm:hidden" />
            </div>

            {/* Subtle Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:30px_30px] sm:bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

            {/* Main Container */}
            <main className="relative z-10 max-w-[1600px] mx-auto p-6 sm:p-10 md:p-16 flex flex-col justify-between min-h-screen">
              
              {/* Header Section */}
              <div className="flex flex-col sm:flex-row justify-between items-start gap-8 sm:gap-4">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="flex flex-col gap-2"
                >
                  <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter leading-[0.85] uppercase">
                    YURII-M // <br />
                    DIGITAL <br />
                    ARCHITECT
                  </h1>
                  <p className="mt-6 text-xs sm:text-sm md:text-base text-zinc-400 max-w-xs sm:max-w-md font-medium leading-relaxed">
                    Crafting high-end digital worlds and a seamless pixel logic for those who don't just use the web—they build it. Code your vision.
                  </p>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="flex gap-4 sm:gap-12 text-[10px] font-mono tracking-widest uppercase items-center self-end sm:self-auto"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-zinc-500">1/2</span>
                  </div>
                  <button 
                    onClick={() => setCurrentPage("project")}
                    className="group flex items-center gap-2 hover:text-zinc-400 transition-colors cursor-pointer"
                  >
                    <span className="inline-block text-white font-bold">NEXT PAGE</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              </div>

              {/* Center Grid Content */}
              <div className="mt-12 mb-12 sm:my-0 flex flex-col items-end">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, delay: 0.4 }}
                  className="w-full xs:w-72 sm:w-80"
                >
                  <div className="flex flex-col gap-6">
                    <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
                      <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-bold">Technical stack</span>
                    </div>
                    
                    <div className="flex flex-col gap-4 font-mono text-xs">
                      <div className="flex justify-between items-end border-b border-zinc-900 pb-2">
                        <span className="text-zinc-500 uppercase">Frontend</span>
                        <span className="text-zinc-200">React & TS</span>
                      </div>
                      <div className="flex justify-between items-end border-b border-zinc-900 pb-2">
                        <span className="text-zinc-500 uppercase">Backend</span>
                        <span className="text-zinc-200">Node & SQL</span>
                      </div>
                      <div className="flex justify-between items-end border-b border-zinc-900 pb-2">
                        <span className="text-zinc-500 uppercase">Speed</span>
                        <span className="text-zinc-200 text-right">100 Score</span>
                      </div>
                      <div className="flex justify-between items-end border-b border-zinc-900 pb-2">
                        <span className="text-zinc-500 uppercase">Logic</span>
                        <span className="text-zinc-200 text-right">Scalable</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Footer Section */}
              <div className="flex flex-col sm:flex-row justify-between items-end gap-12 sm:gap-8">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="flex flex-col gap-4 w-full sm:max-w-sm"
                >
                  <div className="text-[10px] font-mono tracking-widest uppercase font-bold text-zinc-300">
                    PR-01: Modern Stack
                  </div>
                  <p className="text-[10px] sm:text-xs text-zinc-400 leading-relaxed uppercase tracking-wider">
                    Optimized codebases and a clean design for absolute speed and usability.
                  </p>
                  <button 
                    onClick={() => setCurrentPage("project")}
                    className="flex items-center gap-2 text-[10px] font-mono tracking-widest uppercase bg-zinc-900 px-4 py-2 hover:bg-zinc-800 transition-colors w-full sm:w-fit justify-center sm:justify-start border border-zinc-800"
                  >
                    View Project
                  </button>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.8 }}
                  className="flex flex-wrap justify-end gap-4 sm:gap-6 md:gap-12 text-[9px] sm:text-[10px] font-mono tracking-[0.2em] text-zinc-500 w-full sm:w-auto"
                >
                  <span className="hover:text-white transition-colors cursor-pointer">GITHUB</span>
                  <span className="hover:text-white transition-colors cursor-pointer">CI/CD</span>
                  <span className="hover:text-white transition-colors cursor-pointer">DOCKER</span>
                  <span className="hover:text-white transition-colors cursor-pointer text-zinc-300">VERCEL</span>
                </motion.div>
              </div>

            </main>

            {/* Decorative Corner Elements */}
            <div className="fixed top-4 left-4 w-6 h-6 sm:w-8 sm:h-8 border-t border-l border-zinc-800 pointer-events-none" />
            <div className="fixed top-4 right-4 w-6 h-6 sm:w-8 sm:h-8 border-t border-r border-zinc-800 pointer-events-none" />
            <div className="fixed bottom-4 left-4 w-6 h-6 sm:w-8 sm:h-8 border-b border-l border-zinc-800 pointer-events-none" />
            <div className="fixed bottom-4 right-4 w-6 h-6 sm:w-8 sm:h-8 border-b border-r border-zinc-800 pointer-events-none" />

            {/* Scanline Effect */}
            <div className="fixed inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.05)_50%)] bg-[length:100%_4px] z-50 opacity-20 sm:opacity-40" />
            
            {/* Noise Effect Overlay */}
            <div className="fixed inset-0 pointer-events-none z-[60] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
          </motion.div>
        )}

        {!isLoading && currentPage === "project" && (
          <ProjectPage onBack={() => setCurrentPage("home")} />
        )}
      </AnimatePresence>
    </div>
  );
}

const ProjectPage = ({ onBack }: { onBack: () => void }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Loop points to capture the continuous spinning moon sequence
    const startTime = 4.0;
    const endTime = 7.0;

    video.currentTime = startTime;
    
    let rafId: number;
    const checkTime = () => {
      if (video.currentTime >= endTime) {
        video.currentTime = startTime;
      }
      rafId = requestAnimationFrame(checkTime);
    };

    rafId = requestAnimationFrame(checkTime);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <motion.div
      key="project"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      className="relative min-h-screen bg-black text-white flex flex-col overflow-y-auto lg:overflow-hidden lg:p-20"
    >
      {/* Video Container - Stacked on mobile, background on desktop */}
      <div className="relative lg:absolute lg:inset-0 w-full h-[45vh] sm:h-[60vh] lg:h-full overflow-hidden z-0 pointer-events-none">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="w-full h-full object-cover opacity-90 lg:opacity-80 pointer-events-none"
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_3DJWvslQhFmcImdCgo6Xk1cHUmH/hf_20260509_215117_714aab02-4a41-4903-a9ad-c5fc6802e311.mp4" type="video/mp4" />
        </video>
        
        {/* Mobile Gradient (Bottom Fade) */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent lg:hidden" />
        
        {/* Desktop Gradient Overlay */}
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-br from-black/80 via-transparent to-black/40" />
      </div>

      {/* Navigation - Positioned relative to the whole page scrolling on mobile */}
      <div className="fixed lg:absolute top-6 right-6 lg:top-12 lg:right-12 z-50">
        <button 
          onClick={onBack}
          className="text-[10px] font-mono tracking-[0.3em] uppercase text-white hover:text-[#a3e635] transition-colors flex items-center gap-2 group font-bold drop-shadow-md bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full lg:bg-transparent lg:backdrop-blur-none lg:p-0"
        >
          <span className="w-4 h-px bg-white group-hover:bg-[#a3e635] transition-colors" />
          Back Home
        </button>
      </div>

      {/* Content Section */}
      <div className="relative z-10 w-full px-6 py-12 lg:p-0 flex-grow flex flex-col justify-center gap-12 sm:gap-20 max-w-[1500px] mx-auto overflow-x-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Main Title Heading */}
          <div className="lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-[14vw] sm:text-[12vw] lg:text-[9vw] font-bold tracking-tighter leading-[0.8] uppercase text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]"
            >
              Brand <br />
              designer
            </motion.h1>
          </div>

          {/* Intro Text Column */}
          <div className="lg:col-span-4 lg:pt-12">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="flex flex-col gap-8 lg:gap-10"
            >
              <p className="text-white text-sm sm:text-base lg:text-lg leading-relaxed max-w-sm font-semibold drop-shadow-lg">
                We are an agency that creates visual identities for various brands. 
                Our final results are brilliant. Check out our portfolio.
              </p>
              <button 
                className="text-[#a3e635] text-xs sm:text-sm font-black tracking-[0.2em] uppercase hover:tracking-[0.3em] transition-all w-fit pointer-events-auto bg-black/40 backdrop-blur-sm px-6 py-3 border border-[#a3e635]/20"
              >
                READ MORE
              </button>
            </motion.div>
          </div>
        </div>

        {/* Secondary Title and Bottom Grid */}
        <div className="flex flex-col gap-12 lg:gap-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-2xl leading-snug text-white drop-shadow-lg"
          >
            We create interesting <br className="hidden sm:block" /> branding design.
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-24">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col gap-4 lg:gap-6"
            >
              <div className="w-full h-px bg-white/50" />
              <div className="flex items-start gap-6">
                <span className="text-[10px] font-mono text-[#a3e635] font-black drop-shadow-md">01</span>
                <p className="text-sm sm:text-base font-black uppercase tracking-widest text-white drop-shadow-md">
                  Check office in <br /> Los Angeles
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col gap-4 lg:gap-6"
            >
              <div className="w-full h-px bg-white/50" />
              <div className="flex items-start gap-6">
                <span className="text-[10px] font-mono text-[#a3e635] font-black drop-shadow-md">02</span>
                <p className="text-sm sm:text-base font-black uppercase tracking-widest text-white drop-shadow-md">
                  Our effective SEO <br /> positioning
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Decorative items */}
      <div className="px-6 lg:px-0 flex justify-between items-end py-12 lg:py-0 relative z-10 mt-auto">
        <div className="text-[9px] font-mono text-white tracking-[0.5em] uppercase pointer-events-none font-black drop-shadow-md">
          Portfolio // PR-02
        </div>
        <div className="text-[9px] font-mono text-white tracking-[0.5em] uppercase pointer-events-none font-black drop-shadow-md">
          © 2024
        </div>
      </div>

      {/* Background elements */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_20%_30%,rgba(163,230,53,0.08),transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 z-[60] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none" />
    </motion.div>
  );
};
