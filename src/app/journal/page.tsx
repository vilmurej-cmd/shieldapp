"use client";import { motion } from "framer-motion";import { ArrowLeft, Plus, Save } from "lucide-react";import Link from "next/link";import { useState, useEffect } from "react";import { addJournalEntry, getJournal, type JournalEntry } from "@/lib/store";
export default function JournalPage(){
  const[entries,setEntries]=useState<JournalEntry[]>([]);const[text,setText]=useState("");const[showNew,setShowNew]=useState(false);
  useEffect(()=>{setEntries(getJournal())},[]);
  const save=()=>{if(!text.trim())return;addJournalEntry({id:`j-${Date.now()}`,text,mood:"",date:new Date().toISOString()});setEntries(getJournal());setText("");setShowNew(false)};
  return(<div className="min-h-screen bg-[#0F172A]"><div className="max-w-lg mx-auto px-4 py-6">
    <div className="flex items-center justify-between mb-6"><Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm"><ArrowLeft size={16}/>Back</Link><button onClick={()=>setShowNew(true)} className="px-3 py-1.5 rounded-lg shield-gradient text-white text-sm font-bold"><Plus size={14} className="inline mr-1"/>Write</button></div>
    <h1 className="text-2xl font-black mb-4" style={{color:"#3B82F6"}}>Private Journal</h1>
    <p className="text-xs text-gray-500 mb-6">Nobody sees this but you. Not even us.</p>
    {showNew&&<motion.div initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} className="glass rounded-xl p-4 mb-6 space-y-3">
      <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Write what you're feeling..." rows={4} className="w-full px-3 py-2 rounded-lg bg-[#1E293B] border border-[#334155] text-sm focus:outline-none focus:border-[#3B82F6] resize-none"/>
      <div className="flex gap-2"><button onClick={()=>setShowNew(false)} className="flex-1 py-2 rounded-lg glass text-sm">Cancel</button><button onClick={save} disabled={!text.trim()} className="flex-1 py-2 rounded-lg shield-gradient text-white text-sm font-bold disabled:opacity-30"><Save size={12} className="inline mr-1"/>Save</button></div>
    </motion.div>}
    {entries.length===0?<p className="text-center text-gray-500 py-12">Your journal is empty. That&apos;s OK.</p>:
    <div className="space-y-2">{entries.map((e,i)=>(<motion.div key={e.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.03}} className="glass rounded-xl p-4">
      <p className="text-sm text-gray-300 mb-2">{e.text}</p><p className="text-xs text-gray-600">{new Date(e.date).toLocaleDateString()}</p>
    </motion.div>))}</div>}
  </div></div>);
}
