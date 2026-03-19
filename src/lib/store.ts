"use client";
export interface JournalEntry{id:string;text:string;mood:string;date:string}
export function getJournal():JournalEntry[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem("shield_journal")||"[]")}catch{return[]}}
export function addJournalEntry(e:JournalEntry){if(typeof window==="undefined")return;const j=getJournal();j.unshift(e);localStorage.setItem("shield_journal",JSON.stringify(j.slice(0,100)))}
export function getTrustedAdults():string[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem("shield_adults")||"[]")}catch{return[]}}
export function saveTrustedAdults(a:string[]){if(typeof window!=="undefined")localStorage.setItem("shield_adults",JSON.stringify(a))}
