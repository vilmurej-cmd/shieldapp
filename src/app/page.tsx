"use client";import { motion } from "framer-motion";import { ArrowRight, Shield } from "lucide-react";import Link from "next/link";
export default function HomePage(){return(<div className="min-h-screen bg-[#0F172A]">
  <section className="min-h-screen flex flex-col items-center justify-center px-4">
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="text-center max-w-lg">
      <motion.div className="w-20 h-20 rounded-2xl shield-gradient flex items-center justify-center mx-auto mb-8" animate={{scale:[1,1.05,1]}} transition={{duration:2,repeat:Infinity}}><Shield size={36} className="text-white"/></motion.div>
      <h1 className="text-5xl font-black tracking-tight mb-4" style={{color:"#3B82F6"}}>SHIELD</h1>
      <p className="text-xl text-gray-400 mb-3">You don&apos;t have to face it alone.</p>
      <p className="text-sm text-gray-500 mb-10">Private. Safe. No data collected. Ever.</p>
      <Link href="/help" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl shield-gradient text-white font-bold text-lg group">I Need Help <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/></Link>
    </motion.div>
  </section>
  <section className="py-16 px-4 text-center space-y-4">
    <Link href="/journal" className="block glass rounded-xl p-4 max-w-xs mx-auto hover:border-[#3B82F630] transition-all">📔 Private Journal</Link>
    <Link href="/armor" className="block glass rounded-xl p-4 max-w-xs mx-auto hover:border-[#F59E0B30] transition-all">🛡️ Armor Up — Daily Strength</Link>
    <Link href="/resources" className="block glass rounded-xl p-4 max-w-xs mx-auto hover:border-[#EF444430] transition-all">🆘 Crisis Resources</Link>
  </section>
  <footer className="py-8 px-4 text-center"><p className="text-xs text-gray-600">A <a href="https://vilmureventures.com" className="text-gray-500">Vilmure Ventures</a> App — Always Free. Zero Data.</p></footer>
</div>);}
