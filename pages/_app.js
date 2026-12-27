import Head from 'next/head';
import {useEffect} from 'react';
import '../styles/globals.css';
export default function App({Component,pageProps}){
  useEffect(()=>{if(process.env.NODE_ENV==='production'&&!window.Capacitor?.isNativePlatform())navigator.serviceWorker?.register('/sw.js')},[]);
  return <><Head><title>YogaFit Pro</title><meta name="viewport" content="width=device-width,initial-scale=1"/><link rel="manifest" href="/manifest.json"/><meta name="theme-color" content="#059669"/></Head><Component {...pageProps}/></>}
