import { motion } from "framer-motion"

export default function Teddy() {
  return (
    <motion.div
      className="
        select-none
        text-[8rem]      /* mobile base */
        sm:text-[12rem]  /* small screens / tablets */
        md:text-[14rem]  /* medium screens */
        lg:text-[16rem]  /* large screens */
        xl:text-[20rem]  /* extra large screens */
        2xl:text-[24rem] /* huge screens */
      "
      animate={{
        y: [0, -40, 0],          // more bounce
        rotate: [-2, 2, -2],      // slightly bigger rotation
        scale: [1, 1.1, 1],       // bigger breathing effect
      }}
      transition={{
        duration: 3,
        ease: "easeInOut",
        repeat: Infinity,
      }}
    >
      🧸
    </motion.div>
  )
}
