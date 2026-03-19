"use client";import { motion } from "framer-motion";import { ArrowLeft, Shield } from "lucide-react";import Link from "next/link";
export default function AboutPage(){return(<div className="min-h-screen bg-[#0F172A]"><div className="max-w-lg mx-auto px-4 py-6">
  <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-8"><ArrowLeft size={16}/>Back</Link>
  <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-center space-y-6">
    <Shield size={36} style={{color:"#3B82F6"}} className="mx-auto"/><h1 className="text-3xl font-black" style={{color:"#3B82F6"}}>SHIELD</h1>
    <p className="text-gray-400">37% of teens experience cyberbullying. SHIELD stands in the gap.</p>
    <div className="glass rounded-2xl p-5 text-left space-y-2"><p className="font-bold" style={{color:"#22C55E"}}>✓ Always free — no paywall on safety</p><p className="font-bold" style={{color:"#22C55E"}}>✓ Zero data collection</p><p className="font-bold" style={{color:"#22C55E"}}>✓ Everything stays on your device</p><p className="font-bold" style={{color:"#22C55E"}}>✓ Crisis resources always accessible</p></div>
    <p className="text-xs text-gray-500">Built by <a href="https://vilmureventures.com" className="text-gray-400">Vilmure Ventures</a></p>
  </motion.div>
</div></div>);}
