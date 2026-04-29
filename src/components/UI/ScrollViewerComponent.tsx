import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export const ScrollViewerComponent = ({ children, isEnd = false }) => {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"] 
    // 👆 cuando entra por abajo → cuando sale por arriba
  })

  const opacity = useTransform(
    scrollYProgress,
    [0.25, 0.4, 0.5, 0.7],
    [0,   1,   1,   0]
  )

  const y = useTransform(
    scrollYProgress,
    [0.25, 0.4, 0.5, 0.7],
    [100, 0,   0,  -100]
  )

  return (
    <motion.div 
      ref={ref}
      style={{ opacity, y }}
      className={`w-full flex text-red-600 ${isEnd ? "justify-end" : "justify-start"} mr-10 items-center h-full`}
    >
      {children}
    </motion.div>
  )
}