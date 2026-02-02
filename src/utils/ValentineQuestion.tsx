import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ValentineQuestion() {
  const navigate = useNavigate();
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [noTapped, setNoTapped] = useState(false);

  // Detect mobile screen
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const moveNo = () => {
    setNoPosition({
      x: Math.random() * 200 - 100,
      y: Math.random() * 200 - 100,
    });
  };

  const handleNoTap = () => {
    if (isMobile) setNoTapped(true);
    else moveNo();
  };

  return (
    <div className="text-center space-y-6">
      <h1 className="text-3xl sm:text-4xl font-bold text-pink-600">
        Will you be my Valentine? 💘
      </h1>

      <div className="flex justify-center gap-6 relative">
        {/* YES BUTTON */}
        <motion.div
          animate={
            noTapped
              ? { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }
              : { scale: 1, rotate: 0 }
          }
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <Button
            onClick={() => navigate("/results")}
            className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 text-lg"
          >
            Yes 💖
          </Button>
        </motion.div>

        {/* NO BUTTON */}
        {!noTapped && (
          <motion.div
            animate={isMobile ? { scale: 1, opacity: 1 } : noPosition}
            transition={{ type: "spring", stiffness: 300 }}
            onMouseEnter={!isMobile ? moveNo : undefined}
          >
            <Button
              variant="outline"
              className="scale-75 text-sm border-pink-300 text-pink-400"
              onClick={handleNoTap}
            >
              No 🙃
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
