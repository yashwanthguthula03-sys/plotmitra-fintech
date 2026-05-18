import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const PlotPreview = ({ shape, values }) => {
  const width = Number(values.width) || 0;
  const height = Number(values.height) || 0;
  const side = Number(values.side) || 0;
  const radius = Number(values.radius) || 0;
  const base = Number(values.base) || 0;
  const triHeight = Number(values.triHeight) || 0;

  return (
    <div className="w-full h-[420px] bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/20 flex items-center justify-center shadow-2xl overflow-hidden">
      <AnimatePresence mode="wait">
        {/* RECTANGLE */}
        {shape === "rectangle" && (
          <motion.svg
            key="rectangle"
            width="320"
            height="240"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.6 }}
          >
            <motion.rect
              x="50"
              y="50"
              width="220"
              height="120"
              rx="18"
              fill="rgba(59,130,246,0.25)"
              stroke="#60A5FA"
              strokeWidth="5"
              initial={{
                pathLength: 0,
                opacity: 0,
                scale: 0.5,
              }}
              animate={{
                pathLength: 1,
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 1,
                ease: "easeInOut",
              }}
            />

            <motion.text
              x="160"
              y="35"
              textAnchor="middle"
              fill="white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg"
            >
              Width: {width}
            </motion.text>

            <motion.text
              x="160"
              y="205"
              textAnchor="middle"
              fill="white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              Height: {height}
            </motion.text>
          </motion.svg>
        )}

        {/* SQUARE */}
        {shape === "square" && (
          <motion.svg
            key="square"
            width="300"
            height="300"
            initial={{ opacity: 0, rotate: -10, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 10, scale: 0.7 }}
            transition={{ duration: 0.6 }}
          >
            <motion.rect
              x="70"
              y="70"
              width="160"
              height="160"
              rx="20"
              fill="rgba(16,185,129,0.25)"
              stroke="#34D399"
              strokeWidth="5"
              initial={{
                pathLength: 0,
                scale: 0.3,
                opacity: 0,
              }}
              animate={{
                pathLength: 1,
                scale: 1,
                opacity: 1,
              }}
              transition={{
                duration: 1,
                ease: "easeInOut",
              }}
            />

            <motion.text
              x="150"
              y="45"
              textAnchor="middle"
              fill="white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Side: {side}
            </motion.text>
          </motion.svg>
        )}

        {/* CIRCLE */}
        {shape === "circle" && (
          <motion.svg
            key="circle"
            width="320"
            height="320"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.6 }}
          >
            <motion.circle
              cx="160"
              cy="160"
              r="85"
              fill="rgba(244,114,182,0.25)"
              stroke="#F472B6"
              strokeWidth="5"
              initial={{
                pathLength: 0,
                opacity: 0,
                scale: 0.4,
              }}
              animate={{
                pathLength: 1,
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 1.2,
                ease: "easeInOut",
              }}
            />

            <motion.text
              x="160"
              y="40"
              textAnchor="middle"
              fill="white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Radius: {radius}
            </motion.text>
          </motion.svg>
        )}

        {/* TRIANGLE */}
        {shape === "triangle" && (
          <motion.svg
            key="triangle"
            width="340"
            height="260"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.6 }}
          >
            <motion.polygon
              points="170,40 60,210 280,210"
              fill="rgba(251,191,36,0.25)"
              stroke="#FBBF24"
              strokeWidth="5"
              initial={{
                pathLength: 0,
                opacity: 0,
                scale: 0.5,
              }}
              animate={{
                pathLength: 1,
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 1,
                ease: "easeInOut",
              }}
            />

            <motion.text
              x="170"
              y="240"
              textAnchor="middle"
              fill="white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Base: {base}
            </motion.text>

            <motion.text
              x="20"
              y="130"
              fill="white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              Height: {triHeight}
            </motion.text>
          </motion.svg>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PlotPreview;