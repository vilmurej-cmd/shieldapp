"use client";import { motion, AnimatePresence } from "framer-motion";import { ArrowLeft, Shield } from "lucide-react";import Link from "next/link";import { useState } from "react";
export default function HelpPage(){
  const[situation,setSituation]=useState("");const[result,setResult]=useState<any>(null);const[loading,setLoading]=useState(false);
  const getHelp=async()=>{if(!situation.trim())return;setLoading(true);
    try{const res=await fetch("/api/support",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({situation})});setResult(await res.json())}catch{}finally{setLoading(false)}};
  return(<div className="min-h-screen bg-[#0F172A]"><div className="max-w-lg mx-auto px-4 py-6">
    <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6"><ArrowLeft size={16}/>Back</Link>
    {!result&&!loading&&<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="space-y-6">
      <div className="text-center"><Shield size={28} style={{color:"#3B82F6"}} className="mx-auto mb-3"/><h1 className="text-2xl font-black mb-1">What happened?</h1><p className="text-gray-400 text-sm">Tell me what&apos;s going on. This is 100% private.</p></div>
      <textarea value={situation} onChange={e=>setSituation(e.target.value)} placeholder="Describe what happened, or paste the message that hurt you..." rows={6} className="w-full px-4 py-3 rounded-xl bg-[#1E293B] border border-[#334155] text-sm focus:outline-none focus:border-[#3B82F6] resize-none"/>
      <button onClick={getHelp} disabled={!situation.trim()} className="w-full py-3.5 rounded-xl shield-gradient text-white font-bold text-lg disabled:opacity-30">Get Support</button>
    </motion.div>}
    {loading&&<div className="flex flex-col items-center justify-center min-h-[50vh] gap-4"><motion.div animate={{scale:[1,1.1,1]}} transition={{duration:1.5,repeat:Infinity}}><Shield size={40} style={{color:"#3B82F6"}}/></motion.div><p className="text-gray-400">I&apos;m here for you...</p></div>}
    {result&&<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="space-y-4">
      {result.crisis_flag&&<div className="rounded-xl p-4 text-center" style={{backgroundColor:"rgba(239,68,68,0.15)",border:"1px solid rgba(239,68,68,0.3)"}}><p className="font-bold text-red-400 mb-2">If you&apos;re in crisis right now:</p><p className="text-sm">📞 Call/text <strong>988</strong> (Suicide & Crisis Lifeline)</p><p className="text-sm">💬 Text <strong>HOME</strong> to <strong>741741</strong> (Crisis Text Line)</p></div>}
      <div className="glass rounded-xl p-5"><p className="text-xs text-[#3B82F6] uppercase tracking-wider mb-2">I hear you</p><p className="text-sm text-gray-300">{result.validation}</p></div>
      <div className="glass rounded-xl p-5"><p className="text-xs text-[#F59E0B] uppercase tracking-wider mb-2">Perspective</p><p className="text-sm text-gray-300">{result.reframe}</p></div>
      <div className="space-y-2"><p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Your Options</p>{result.response_options?.map((opt:any,i:number)=>(<div key={i} className="glass rounded-xl p-4"><p className="text-xs font-bold mb-1" style={{color:["#3B82F6","#F59E0B","#EF4444"][i]}}>{opt.type}</p><p className="text-sm text-gray-300">{opt.text}</p></div>))}</div>
      <div className="glass rounded-xl p-5 text-center" style={{borderColor:"rgba(59,130,246,0.3)"}}><p className="text-sm font-bold" style={{color:"#3B82F6"}}>{result.affirmation}</p></div>
      <div className="grid grid-cols-2 gap-3"><button onClick={()=>{setResult(null);setSituation("")}} className="glass rounded-xl py-3 text-sm font-medium">New Situation</button><Link href="/journal" className="shield-gradient rounded-xl py-3 text-sm font-bold text-white text-center block">Write in Journal</Link></div>
    </motion.div>}
  </div></div>);
}
