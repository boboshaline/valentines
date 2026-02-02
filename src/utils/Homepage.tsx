import { motion } from "framer-motion"
import FloatingLove from "./FloatingLove"
import FloatingVideos from "./FloatingVideos"
import Teddy from "./Teddy"
import ThemeToggle from "./ThemeToggle"
import ValentineQuestion from "./ValentineQuestion"


interface HomePageProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}
export  function HomePage({darkMode,setDarkMode}:HomePageProps) {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
      
      {/* Theme toggle */}
      <div className="absolute top-4 right-4 z-50">
        <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      </div>
      {/* Floating love icons */}
      <FloatingLove />
            <FloatingVideos/>
      

      {/* Main content */}
      <motion.div
        className="flex flex-col items-center justify-center min-h-screen text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <Teddy />

          <div className="mt-8">
        <ValentineQuestion />
      </div>
      </motion.div>
    </div>
  )
}
