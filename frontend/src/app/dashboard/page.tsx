"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Upload, FileCheck, Target, FileText } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function DashboardPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage your resumes and optimize for new job descriptions.</p>
        </div>
        <Link href="/optimizer">
          <Button className="rounded-full shadow-lg hover:shadow-primary/25 transition-all">
            <PlusCircle className="mr-2 h-4 w-4" /> New Optimization
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="bg-card/50 backdrop-blur-sm border-border/50 overflow-hidden relative">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl" />
            <CardHeader className="pb-2">
              <CardTitle className="text-4xl font-bold">12</CardTitle>
              <CardDescription>Resumes Optimized</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-sm text-green-500 mt-2">
                <Target className="mr-1 h-4 w-4" /> +3 this week
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="bg-card/50 backdrop-blur-sm border-border/50 overflow-hidden relative">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl" />
            <CardHeader className="pb-2">
              <CardTitle className="text-4xl font-bold">85%</CardTitle>
              <CardDescription>Avg. ATS Score</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-sm text-blue-400 mt-2">
                <FileCheck className="mr-1 h-4 w-4" /> Highly competitive
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="border-dashed border-2 border-border/60 bg-transparent flex flex-col items-center justify-center h-full min-h-[160px] cursor-pointer hover:bg-muted/50 transition-colors group">
            <Upload className="h-8 w-8 text-muted-foreground mb-3 group-hover:text-primary transition-colors" />
            <span className="font-medium">Upload Base Resume</span>
            <span className="text-xs text-muted-foreground mt-1">PDF or DOCX</span>
          </Card>
        </motion.div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <Card className="bg-card/50 border-border/50">
          <CardContent className="p-0">
            <div className="divide-y divide-border/50">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Senior Frontend Engineer - Vercel</p>
                      <p className="text-sm text-muted-foreground">Optimized 2 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="px-2.5 py-0.5 rounded-full bg-green-500/10 text-green-500 text-xs font-semibold border border-green-500/20">
                      92% Match
                    </div>
                    <Button variant="ghost" size="sm">View</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
