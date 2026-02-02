import { motion } from "framer-motion";
import { useState } from "react";
import teddyVideo from "../assets/teddy.mp4";
import heartVideo from "../assets/teddy2.mp4";
import starVideo from "../assets/teddy3.mp4";

const floatingVideos = [heartVideo, starVideo, teddyVideo];

interface FloatingVideoData {
  top: string;
  left: string;
  duration: number;
  delay: number;
}

export default function FloatingVideos() {
  // Precompute positions, durations, and delays on mount
  const [videosData] = useState<FloatingVideoData[]>(() =>
    floatingVideos.map(() => ({
      top: `${Math.random() * 80 + 10}%`,
      left: `${Math.random() * 80 + 10}%`,
      duration: 6 + Math.random() * 4, // slower floating
      delay: Math.random() * 2, // stagger start times
    }))
  );

  return (
    <>
      {floatingVideos.map((video, index) => (
        <motion.video
          key={index}
          src={video}
          className="
            w-16 sm:w-20 md:w-24 lg:w-28 xl:w-32
            rounded-xl select-none absolute
          "
          autoPlay
          loop
          muted
          playsInline
          style={{
            top: videosData[index].top,
            left: videosData[index].left,
          }}
          animate={{
            y: [0, -150, -300], // float upwards
            opacity: [1, 0.8, 0], // fade out as it floats
            rotate: [0, 10, -10, 0], // subtle rotation
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: videosData[index].duration,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut",
            delay: videosData[index].delay,
          }}
        />
      ))}
    </>
  );
}
