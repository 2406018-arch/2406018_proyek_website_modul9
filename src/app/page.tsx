import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { Rail } from "@/components/site/Rail";
import { Marquee } from "@/components/site/Marquee";
import { Contours } from "@/components/site/Contours";
import { ProjectTrail } from "@/components/site/ProjectTrail";
import {
  ArrowUpRight,
  FolderGit2,
  GraduationCap,
  Leaf,
  Layers,
  Mountain,
  Waves,
} from "lucide-react";

// Ganti dengan alamat GitHub Anda
const GITHUB_URL = "https://github.com/";

const stack = [
  "Next.js 16",
  "TypeScript",
  "Tailwind CSS",
  "shadcn/ui",
  "Motion",
  "Lucide React",
  "Python",
  "MySQL",
];

export default function HomePage() {
  return (
    <div className="relative">
      <Rail />

      <div className="lg:pl-[88px]">
        {/* ============ 01 BERANDA ============ */}
        <section
          id="beranda"
          className="relative isolate min-h-screen overflow-hidden bg-white pt-20 lg:pt-0"
        >
          <Spotlight className="-top-40 left-0 md:left-40" fill="#10b981" />
          <Spotlight
            className="-top-20 right-0 -scale-x-100 md:left-[55%]"
            fill="#3b82f6"
          />
          <Contours className="absolute -right-52 -top-24 -z-10 w-[58rem] text-emerald-700/15" />

          <div className="relative z-10 mx-auto grid min-h-screen max-w-6xl grid-cols-12 content-center gap-y-12 px-6 py-16">
            {/* Kolom kiri: nama raksasa */}
            <div className="col-span-12 lg:col-span-8">
              <Badge
                variant="outline"
                className="mb-6 border-emerald-600/40 bg-emerald-50 font-mono text-[11px] uppercase tracking-[0.25em] text-emerald-800"
              >
                <GraduationCap />
                Portofolio · 2026
              </Badge>

              <h1 className="text-[clamp(4.5rem,17vw,12.5rem)] font-black leading-[0.8] tracking-tighter text-slate-900">
                Hilma
                <span className="text-emerald-600">.</span>
              </h1>
              <p className="mt-3 font-serif text-2xl italic text-blue-700 md:text-4xl">
                Putri Andriyani Lestari
              </p>

              <p className="mt-8 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
                Mahasiswa Teknik Informatika di Institut Teknologi Garut. Saya
                merapikan data, kode, dan ide menjadi web yang tenang dipandang
                dan menyenangkan dipakai.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  <a href="#proyek">
                    Telusuri jalur proyek
                    <ArrowUpRight />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-2 border-blue-600 bg-white text-blue-700 hover:bg-blue-50"
                >
                  <a href="#kontak">Hubungi saya</a>
                </Button>
              </div>
            </div>

            {/* Kolom kanan: panel miring, sengaja turun */}
            <div className="relative col-span-12 lg:col-span-4 lg:mt-44">
              <div
                aria-hidden
                className="absolute -right-10 -top-16 -z-10 size-72 rounded-full bg-blue-600"
              />
              <div
                aria-hidden
                className="absolute -bottom-10 -left-8 -z-10 size-40 rounded-full bg-emerald-500"
              />
              <AnimatedCard delay={0.2}>
                <Card className="rotate-2 gap-4 border-2 border-slate-900 bg-white shadow-[8px_8px_0_0_#0f172a]">
                  <CardHeader>
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-emerald-700">
                      Sedang dijelajahi
                    </p>
                    <CardTitle className="text-xl">
                      UI modern di Next.js 16
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm text-slate-600">
                    <p className="flex items-center gap-2">
                      <Layers className="size-4 text-blue-600" />
                      shadcn/ui untuk fondasi komponen
                    </p>
                    <p className="flex items-center gap-2">
                      <Waves className="size-4 text-emerald-600" />
                      Efek ala Aceternity UI
                    </p>
                    <p className="flex items-center gap-2">
                      <Leaf className="size-4 text-emerald-600" />
                      Animasi halus dengan Motion
                    </p>
                  </CardContent>
                </Card>
              </AnimatedCard>
            </div>
          </div>
        </section>

        {/* ============ STRIP MARQUEE MIRING ============ */}
        <div className="relative z-10 overflow-hidden py-12">
          <div className="-rotate-2 bg-emerald-600 text-white shadow-lg">
            <Marquee items={stack} />
          </div>
          <div className="-mt-10 rotate-2 bg-blue-700 text-white shadow-lg">
            <Marquee items={[...stack].reverse()} reverse />
          </div>
        </div>

        {/* ============ 02 PROYEK ============ */}
        <section id="proyek" className="relative scroll-mt-4 px-6 py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mb-20 grid items-end gap-6 md:grid-cols-12">
              <span className="text-[8rem] font-black leading-none text-transparent [-webkit-text-stroke:2px_#10b981] md:col-span-4 md:text-[11rem]">
                02
              </span>
              <div className="md:col-span-8 md:text-right">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-blue-700">
                  Karya terpilih
                </p>
                <h2 className="mt-2 text-5xl font-black leading-[0.9] tracking-tighter text-slate-900 md:text-7xl">
                  Jalur
                  <br />
                  <span className="text-emerald-600">Proyek</span>
                </h2>
                <p className="mt-4 text-sm text-slate-500 md:ml-auto md:max-w-sm">
                  Gulir ke bawah dan ikuti jalurnya. Garis akan tumbuh dari
                  hijau ke biru di setiap pemberhentian.
                </p>
              </div>
            </div>

            <ProjectTrail />
          </div>
        </section>

        {/* ============ 03 TENTANG (BENTO TIDAK SIMETRIS) ============ */}
        <section id="tentang" className="relative scroll-mt-4 bg-emerald-50/60 px-6 py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mb-12 flex items-end justify-between gap-6">
              <h2 className="text-5xl font-black leading-[0.9] tracking-tighter md:text-7xl">
                Tentang
                <br />
                <span className="font-serif font-normal italic text-blue-700">
                  saya
                </span>
              </h2>
              <span className="text-[6rem] font-black leading-none text-transparent [-webkit-text-stroke:2px_#3b82f6] md:text-[9rem]">
                03
              </span>
            </div>

            <div className="grid auto-rows-[11rem] grid-cols-1 gap-4 md:grid-cols-6">
              <div className="md:col-span-4 md:row-span-2">
                <AnimatedCard>
                  <div className="flex h-full flex-col justify-between rounded-3xl bg-blue-700 p-8 text-white">
                    <GraduationCap className="size-8 text-emerald-300" />
                    <div>
                      <p className="font-serif text-2xl italic leading-snug md:text-3xl">
                        “Kode yang baik terasa seperti taman yang terawat:
                        rapi, teduh, dan mudah dijelajahi.”
                      </p>
                      <p className="mt-4 text-sm text-blue-100">
                        Teknik Informatika, Institut Teknologi Garut
                      </p>
                    </div>
                  </div>
                </AnimatedCard>
              </div>

              <div className="md:col-span-2">
                <AnimatedCard delay={0.1}>
                  <div className="flex h-full flex-col justify-between rounded-3xl bg-emerald-600 p-6 text-white">
                    <Mountain className="size-7" />
                    <p className="text-lg font-bold leading-tight">
                      KKN Tematik di Desa Sindangsari, Cigedug
                    </p>
                  </div>
                </AnimatedCard>
              </div>

              <div className="md:col-span-2">
                <AnimatedCard delay={0.2}>
                  <div className="flex h-full flex-col justify-between rounded-3xl border-2 border-slate-900 bg-white p-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-slate-500">
                      Minat
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {["Web", "Data", "AI", "Edukasi"].map((t) => (
                        <Badge
                          key={t}
                          className="bg-emerald-100 text-emerald-800"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </AnimatedCard>
              </div>

              <div className="md:col-span-3">
                <AnimatedCard delay={0.3}>
                  <div className="flex h-full flex-col justify-between rounded-3xl border-2 border-blue-600 bg-white p-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-blue-700">
                      Peran
                    </p>
                    <p className="text-base leading-relaxed text-slate-700">
                      Menulis laporan, artikel jurnal, dan membangun proyek
                      kuliah dari basis data sampai kecerdasan buatan.
                    </p>
                  </div>
                </AnimatedCard>
              </div>

              <div className="md:col-span-3">
                <AnimatedCard delay={0.4}>
                  <div className="flex h-full flex-col justify-between rounded-3xl bg-white p-6 shadow-[6px_6px_0_0_#10b981] ring-2 ring-emerald-600">
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-emerald-700">
                      Alat favorit
                    </p>
                    <p className="text-base leading-relaxed text-slate-700">
                      Next.js, Tailwind CSS, Python, dan MySQL, dengan komponen
                      rapi dari shadcn/ui.
                    </p>
                  </div>
                </AnimatedCard>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 04 KONTAK ============ */}
        <section
          id="kontak"
          className="relative scroll-mt-4 overflow-hidden bg-emerald-950 px-6 pb-10 pt-28 text-white"
        >
          <svg
            aria-hidden
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-0 h-14 w-full text-emerald-50"
          >
            <path
              fill="currentColor"
              d="M0 0h1440v30c-180 40-360 50-540 20S540-10 360 20 90 70 0 50z"
            />
          </svg>
          <Contours className="absolute -left-40 top-10 w-[46rem] text-blue-400/15" />

          <div className="relative mx-auto max-w-5xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-emerald-300">
              04 · Kontak
            </p>
            <h2 className="mt-4 text-[clamp(3.5rem,13vw,9rem)] font-black leading-[0.85] tracking-tighter">
              Ayo
              <br />
              <span className="font-serif font-normal italic text-sky-300">
                ngobrol.
              </span>
            </h2>
            <p className="mt-6 max-w-md text-emerald-100/80">
              Punya ide proyek web, data, atau pengabdian masyarakat berbasis
              teknologi? Saya senang berdiskusi.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="bg-white text-emerald-900 hover:bg-emerald-50"
              >
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                  <FolderGit2 />
                  Kunjungi GitHub
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-sky-300 bg-transparent text-sky-200 hover:bg-sky-300/10 hover:text-sky-100"
              >
                <a href="#beranda">Kembali ke atas</a>
              </Button>
            </div>

            <p className="mt-20 border-t border-white/10 pt-6 text-xs text-emerald-200/60">
              © 2026 Hilma Putri Andriyani Lestari · Institut Teknologi Garut ·
              Next.js 16, shadcn/ui, Lucide React & Motion
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
