"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden selection:bg-primary/30">
      {/* Background Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-blue-500/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute top-40 -right-40 w-[600px] h-[600px] bg-purple-500/20 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="inline-flex items-center rounded-full border border-border bg-card/50 backdrop-blur-sm px-4 py-1.5 text-sm font-medium transition-colors hover:bg-muted/50 mb-4">
            <span className="flex h-2 w-2 rounded-full bg-blue-500 mr-2 animate-pulse" />
            AI-Powered Resume Optimization Agent
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 pb-2">
            Land Your Dream Job <br className="hidden md:block" />
            With ATS-Perfect Resumes
          </h1>
          
          <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Upload your resume and a job description. Our AI agent instantly scores your match, rewrites your bullet points using the STAR method, and generates a stunning, ATS-friendly PDF.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link href="/dashboard">
              <Button size="lg" className="h-14 px-8 text-lg font-semibold rounded-full bg-white text-black hover:bg-white/90 shadow-[0_0_40px_-10px_rgba(255,255,255,0.5)] transition-all hover:scale-105">
                Get Started for Free
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-border bg-background/50 backdrop-blur-sm hover:bg-muted transition-all">
                View Features
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Dashboard Preview Image/Glassmorphism block */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="mt-20 w-full relative"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-10 rounded-xl" />
          <div className="w-full h-[400px] md:h-[600px] border border-border/50 bg-card/30 backdrop-blur-xl rounded-xl shadow-2xl overflow-hidden flex items-center justify-center relative">
            <div className="absolute top-0 left-0 w-full h-12 border-b border-border/50 flex items-center px-4 space-x-2 bg-background/50">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            {/* Abstract UI representation */}
            <div className="p-8 w-full h-full pt-20 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-80">
               <div className="col-span-1 space-y-4">
                  <div className="h-10 bg-muted/50 rounded-lg w-full animate-pulse" />
                  <div className="h-32 bg-muted/50 rounded-lg w-full animate-pulse" />
                  <div className="h-64 bg-muted/50 rounded-lg w-full animate-pulse" />
               </div>
               <div className="col-span-1 md:col-span-2 space-y-4">
                  <div className="h-24 bg-blue-500/10 border border-blue-500/20 rounded-lg w-full animate-pulse" />
                  <div className="h-[400px] bg-muted/50 rounded-lg w-full" />
               </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
