"use client";import { motion } from "framer-motion";import { ArrowLeft, Shield } from "lucide-react";import Link from "next/link";
const affirmations=["Your worth isn't determined by someone's keyboard.","The people who matter don't tear you down.","You are allowed to block, mute, and walk away.","Asking for help is the bravest thing you can do.","Their cruelty is their problem, not yours.","You belong here. Full stop.","The comment section is not a courtroom.","You are more than a screen name."];
export default function ArmorPage(){const affirmation=affirmations[Math.floor(Date.now()/86400000)%affirmations.length];
  return(<div className="min-h-screen bg-[#0F172A]"><div className="max-w-lg mx-auto px-4 py-6">
    <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6"><ArrowLeft size={16}/>Back</Link>
    <div className="text-center mb-8"><Shield size={32} style={{color:"#F59E0B"}} className="mx-auto mb-3"/><h1 className="text-2xl font-black" style={{color:"#F59E0B"}}>Armor Up</h1></div>
    <motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} className="glass rounded-2xl p-8 text-center mb-6" style={{borderColor:"rgba(245,158,11,0.2)"}}>
      <p className="text-xs text-gray-400 uppercase tracking-widest mb-4">Today&apos;s Shield</p>
      <p className="text-xl font-black leading-relaxed" style={{color:"#F59E0B"}}>&ldquo;{affirmation}&rdquo;</p>
    </motion.div>
    <div className="space-y-3">
      <div className="glass rounded-xl p-4"><p className="text-sm font-bold mb-1" style={{color:"#3B82F6"}}>Block without guilt</p><p className="text-xs text-gray-400">Your peace is more important than their access to you.</p></div>
      <div className="glass rounded-xl p-4"><p className="text-sm font-bold mb-1" style={{color:"#3B82F6"}}>Screenshot evidence</p><p className="text-xs text-gray-400">Before you block, save screenshots. You might need them later.</p></div>
      <div className="glass rounded-xl p-4"><p className="text-sm font-bold mb-1" style={{color:"#3B82F6"}}>Tell someone</p><p className="text-xs text-gray-400">A parent, teacher, counselor, or friend. You don&apos;t have to carry this alone.</p></div>
    </div>
  </div></div>);
}
