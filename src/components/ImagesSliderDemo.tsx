import { motion } from "framer-motion";
import React from "react";
import { ImagesSlider } from "./ImagesSlider";
import { Link } from "react-router-dom";
import { HoverBorderGradient } from "./HoverBorderGradient";

export function ImagesSliderDemo() {
  const images = [
    "https://images.unsplash.com/photo-1547150284-48766a23defa?q=80&w=4480&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://i.postimg.cc/02JtNnjm/IMG-0551.png",
    "https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?q=80&w=3032&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  ];
  return (
    <ImagesSlider className="h-screen" images={images}>
      <motion.div
        initial={{
          opacity: 0,
          y: -80,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        className="z-50 flex flex-col justify-center items-center"
      >
        <motion.p className="font-bold text-xl md:text-6xl text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 py-4">
          SAIDA S.A. E.S.P. <br /> Gestionamos tus residuos
        </motion.p>
        <HoverBorderGradient as={Link} to="/industrial-waste" className="bg-transparent">
          <span>Ver mas →</span>
        </HoverBorderGradient>
      </motion.div>
    </ImagesSlider>
  );
}