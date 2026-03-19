"use client";import { ArrowLeft, Phone } from "lucide-react";import Link from "next/link";
export default function ResourcesPage(){return(<div className="min-h-screen bg-[#0F172A]"><div className="max-w-lg mx-auto px-4 py-6">
  <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6"><ArrowLeft size={16}/>Back</Link>
  <h1 className="text-2xl font-black mb-6" style={{color:"#EF4444"}}>Crisis Resources</h1>
  <p className="text-sm text-gray-400 mb-6">Reaching out is the bravest thing you can do.</p>
  <div className="space-y-3">
    <div className="glass rounded-xl p-5" style={{borderColor:"rgba(239,68,68,0.3)"}}><p className="font-bold mb-1">988 Suicide & Crisis Lifeline</p><p className="text-sm text-gray-400">Call or text <strong className="text-white">988</strong></p><p className="text-xs text-gray-500 mt-1">24/7, free, confidential</p></div>
    <div className="glass rounded-xl p-5" style={{borderColor:"rgba(239,68,68,0.3)"}}><p className="font-bold mb-1">Crisis Text Line</p><p className="text-sm text-gray-400">Text <strong className="text-white">HOME</strong> to <strong className="text-white">741741</strong></p><p className="text-xs text-gray-500 mt-1">Free crisis counseling via text</p></div>
    <div className="glass rounded-xl p-5" style={{borderColor:"rgba(139,92,246,0.3)"}}><p className="font-bold mb-1">Trevor Project (LGBTQ+ Youth)</p><p className="text-sm text-gray-400">Call <strong className="text-white">1-866-488-7386</strong></p><p className="text-xs text-gray-500 mt-1">Or text START to 678-678</p></div>
    <div className="glass rounded-xl p-5"><p className="font-bold mb-1">StopBullying.gov</p><p className="text-sm text-gray-400">Federal resources for bullying prevention</p></div>
  </div>
  <p className="text-xs text-gray-600 text-center mt-8">You are not alone. You matter. Help is available.</p>
</div></div>);}
