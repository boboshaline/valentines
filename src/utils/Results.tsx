import { motion } from "framer-motion";
import teddyVideo from "../assets/teddy.mp4";
import FloatingLove from "./FloatingLove";
import FloatingVideos from "./FloatingVideos";
import ThemeToggle from "./ThemeToggle";

interface ResultsProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export function Results({ darkMode, setDarkMode }: ResultsProps) {
  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden
                    bg-background text-foreground transition-colors duration-500">
    

      {/* Theme Toggle */}
      <div className="absolute top-4 right-4 z-50">
        <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      </div>

      {/* Floating love icons */}
      <FloatingLove />
      <FloatingVideos/>

      <div className="flex items-center justify-center gap-4 sm:gap-6 md:gap-8">
       
<motion.video
  src={teddyVideo}
  className="w-64 sm:w-80 md:w-96 lg:w-[22rem] xl:w-[24rem] select-none mix-blend-multiply"
  autoPlay
  loop
  muted
  playsInline
  animate={{
    y: [0, -30, 0],
    rotate: [-5, 5, -5],
    scale: [1, 1.05, 1],
  }}
  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
/>
    
      </div>

      {/* Heart Overlap */}
      <motion.div
        className="absolute text-[4rem] sm:text-[5rem] md:text-[6rem] text-accent select-none"
        animate={{ y: [0, -20, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        💕
      </motion.div>

      {/* Congratulatory Text */}
      <motion.h1
        className="mt-8 text-4xl sm:text-5xl font-bold text-primary"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
      >
        YAY!!! 💖💖💖
      </motion.h1>

      <p className="mt-4 text-lg sm:text-xl text-foreground text-center max-w-md">
        Best decision you’ve made all year 😌
      </p>
    </div>
  );
}
