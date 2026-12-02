"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  Bot,
  Calculator,
  Code2,
  ExternalLink,
  Sparkles,
  Users,
  WashingMachine,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Project = {
  title: string;
  desc: string;
  tech: string[];
  icon: LucideIcon;
};

const projects: Project[] = [
  {
    title: "ChatResep Indonesia",
    desc: "Chatbot resep masakan berbasis Streamlit dengan pendekatan RAG dan pencarian TF-IDF.",
    tech: ["Python", "Streamlit", "TF-IDF"],
    icon: Bot,
  },
  {
    title: "Kalkulator Split Bill",
    desc: "Web untuk membagi tagihan bersama secara adil, dibuat dengan HTML, CSS, dan JavaScript murni.",
    tech: ["HTML", "CSS", "JavaScript"],
    icon: Calculator,
  },
  {
    title: "Sistem Manajemen Laundry",
    desc: "Tugas besar Basis Data untuk mengelola pesanan, pelanggan, dan transaksi laundry.",
    tech: ["MySQL", "ERD", "Basis Data"],
    icon: WashingMachine,
  },
  {
    title: "Sosialisasi Computational Thinking",
    desc: "Program KKN Tematik yang mengenalkan Computational Thinking dan Bebras kepada siswa SD.",
    tech: ["KKN", "Bebras", "Edukasi"],
    icon: Users,
  },
  {
    title: "Prediksi Diabetes (JST)",
    desc: "Proyek kelompok Jaringan Syaraf Tiruan untuk memprediksi diabetes dari dataset Pima Indians.",
    tech: ["Python", "Neural Network", "Pima"],
    icon: Sparkles,
  },
  {
    title: "Web Modern UI",
    desc: "Eksplorasi shadcn/ui, efek ala Aceternity UI, Lucide React, dan Motion di atas Next.js 16.",
    tech: ["Next.js 16", "shadcn/ui", "Motion"],
    icon: Code2,
  },
];

const offsets = ["", "md:translate-y-10", "md:-translate-y-3"];

export function ProjectTrail() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 70%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <ol ref={ref} className="relative space-y-14 md:space-y-8">
      {/* Jalur dasar dan jalur yang "tumbuh" saat di-scroll */}
      <span
        aria-hidden
        className="absolute left-4 top-0 h-full w-0.5 -translate-x-1/2 bg-slate-200 md:left-1/2"
      />
      <motion.span
        aria-hidden
        style={{ scaleY, transformOrigin: "top" }}
        className="absolute left-4 top-0 h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-emerald-500 to-blue-600 md:left-1/2"
      />

      {projects.map((p, i) => {
        const Icon = p.icon;
        const isEven = i % 2 === 0;
        return (
          <li
            key={p.title}
            className="relative pl-12 md:grid md:grid-cols-2 md:gap-20 md:pl-0"
          >
            {/* Titik di jalur */}
            <span
              aria-hidden
              className={cn(
                "absolute left-4 top-8 z-10 grid size-8 -translate-x-1/2 place-items-center rounded-full border-4 border-white font-mono text-[10px] font-bold text-white md:left-1/2",
                isEven ? "bg-emerald-600" : "bg-blue-600"
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            <motion.div
              initial={{ opacity: 0, x: isEven ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={cn(
                isEven ? "md:col-start-1" : "md:col-start-2",
                offsets[i % offsets.length]
              )}
            >
              <Card
                className={cn(
                  "gap-5 border-2 bg-white",
                  isEven
                    ? "border-emerald-600 shadow-[7px_7px_0_0_#10b981]"
                    : "border-blue-600 shadow-[7px_7px_0_0_#3b82f6]"
                )}
              >
                <CardHeader>
                  <div
                    className={cn(
                      "mb-2 grid size-11 place-items-center rounded-xl",
                      isEven
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-blue-50 text-blue-700"
                    )}
                  >
                    <Icon className="size-5" />
                  </div>
                  <CardTitle className="text-lg text-slate-900">
                    {p.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-slate-600">
                    {p.desc}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <Badge
                        key={t}
                        variant="outline"
                        className="border-slate-300 text-slate-700"
                      >
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      "-ml-3",
                      isEven
                        ? "text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800"
                        : "text-blue-700 hover:bg-blue-50 hover:text-blue-800"
                    )}
                  >
                    Lihat detail
                    <ExternalLink />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}
