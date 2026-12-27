import {Capacitor} from '@capacitor/core';
import {TextToSpeech} from '@capacitor-community/text-to-speech';
export const today=(offset=0,from)=>{const d=from?new Date(from+'T00:00'):new Date();d.setDate(d.getDate()+offset);return d.toLocaleDateString('en-CA')};
export const empty={logs:[],reminders:[],custom:[],start:null,sound:true,dark:false,id:''};
export const load=()=>{try{return {...empty,...JSON.parse(localStorage.getItem('yfp'))}}catch{return empty}};
export const save=d=>{try{localStorage.setItem('yfp',JSON.stringify(d))}catch{}};
export function beep(freq=440,sec=.25){try{const c=beep.c||(beep.c=new AudioContext());c.resume();const o=c.createOscillator(),g=c.createGain();o.frequency.value=freq;g.gain.setValueAtTime(.2,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+sec);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+sec)}catch{}}
export function say(text){try{if(Capacitor.isNativePlatform())return void TextToSpeech.speak({text,lang:'en-US'}).catch(()=>{});speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-US';speechSynthesis.speak(u)}catch{}}
