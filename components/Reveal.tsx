"use client";
import { motion, MotionConfig } from "framer-motion";

export default function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  return <MotionConfig reducedMotion="user"><motion.div className={className} initial={{ y: 20 }} whileInView={{ y: 0 }} viewport={{ once: true }}>{children}</motion.div></MotionConfig>;
}
