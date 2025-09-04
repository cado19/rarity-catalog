import React from "react";
import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";

import logo from '../assets/rarity_logo.png';

export default function PageContent() {
  const containerVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.85 } },
  };
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    //   className="flex flex-row bg-neutral-200 h-screen w-screen overflow-hidden"
    >
        <div className="flex justify-center">
            <img src={logo} />
        </div>
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>
    </motion.div>
  );
}
