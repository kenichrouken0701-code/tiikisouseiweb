/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import {
  ExternalLink,
  BarChart3,
  Store,
  Sheet,
  Map,
  Sparkles,
} from "lucide-react";

const LINKS = [
  {
    title: "地域創生アプリ ①",
    subtitle: "営業・チーム状況の確認",
    description: "日々の数字、進捗、達成状況をここから確認。",
    url: "https://1-six-puce.vercel.app/",
    icon: BarChart3,
    label: "APP",
  },
  {
    title: "地域創生アプリ ②",
    subtitle: "新店舗・白地リスト管理",
    description: "新しい店舗情報や営業先リストを確認。",
    url: "https://tiikisousei2.vercel.app/",
    icon: Store,
    label: "APP",
  },
  {
    title: "スプレッドシート ①",
    subtitle: "営業データベース",
    description: "記録・集計・元データを確認する管理表。",
    url: "https://docs.google.com/spreadsheets/d/1qRzb4_nLFgh346BhwXOjmE9u9TZ65X2K3cT-hD-WlGk/edit?gid=0#gid=0",
    icon: Sheet,
    label: "SHEET",
  },
  {
    title: "スプレッドシート ②",
    subtitle: "新店舗リスト",
    description: "保存された白地リスト・店舗情報を確認。",
    url: "https://docs.google.com/spreadsheets/d/1NHI_VzYk0WTMGY90PkCeS7aDqzBy5q9pVul7MXYzMlA/edit?gid=1994705356#gid=1994705356",
    icon: Map,
    label: "SHEET",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-hidden font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#2563eb70,transparent_34%),radial-gradient(circle_at_bottom_right,#fde04760,transparent_34%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:44px_44px]" />

      <motion.div
        className="absolute top-16 left-10 w-32 h-32 rounded-full bg-blue-500/30 blur-3xl"
        animate={{
          x: [0, 35, 0],
          y: [0, 25, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-yellow-300/30 blur-3xl"
        animate={{
          x: [0, -35, 0],
          y: [0, -25, 0],
          scale: [1, 1.25, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <main className="relative z-10 px-5 py-8 sm:px-8 lg:px-16 max-w-7xl mx-auto">
        <section className="text-center pt-8 pb-12">
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-yellow-300/30 text-sm mb-6 shadow-[0_0_30px_rgba(250,204,21,0.18)]"
          >
            <span className="relative flex h-2 w-2 mr-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
            </span>
            <Sparkles size={16} className="text-yellow-300" />
            地域創生 Command Center
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.55 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight"
          >
            俺らが
            <motion.span
              className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-yellow-300"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                backgroundSize: "200% 200%",
              }}
            >
              最強地域創生
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.55 }}
            className="mt-5 text-white/75 text-base sm:text-lg max-w-2xl mx-auto font-medium"
          >
            数字・リスト・行動・未来をここに集約。
            <br />
            今日の一手は、この司令室から始まる。
          </motion.p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 pb-16">
          {LINKS.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 32, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  delay: 0.1 * index,
                  duration: 0.55,
                  ease: "easeOut",
                }}
                whileHover={{
                  y: -10,
                  scale: 1.035,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="group relative rounded-3xl bg-white/5 border border-white/10 p-7 shadow-2xl backdrop-blur-xl overflow-hidden block"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-yellow-300/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Modern Shimmer Effect */}
                <motion.div
                  className="absolute -inset-[100%] bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none"
                  animate={{
                    translateX: ["-100%", "200%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                    repeatDelay: 1,
                  }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <motion.div
                      className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-400 text-white flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-transform duration-300"
                    >
                      <Icon size={28} />
                    </motion.div>

                    <span className="text-[10px] font-bold tracking-[0.2em] px-3 py-1 rounded-full bg-yellow-300/10 border border-yellow-300/20 text-yellow-300 uppercase">
                      {item.label}
                    </span>
                  </div>

                  <h2 className="text-2xl font-black mb-1 group-hover:text-yellow-300 transition-colors">{item.title}</h2>

                  <p className="text-blue-300 text-sm font-bold mb-4">
                    {item.subtitle}
                  </p>

                  <p className="text-white/50 text-sm leading-relaxed mb-10 min-h-[3rem]">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-white/5 group-hover:border-yellow-300/20 transition-colors">
                    <span className="font-black text-xs tracking-widest text-white/40 group-hover:text-yellow-300 transition-colors">
                      ACCESS SYSTEM
                    </span>

                    <div className="p-2 rounded-full bg-white/5 group-hover:bg-yellow-300 group-hover:text-black transition-all">
                      <ExternalLink size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </section>

        <footer className="mt-10 pb-12 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-white/40 text-[10px] font-black tracking-widest uppercase">
                  System Online • Ready for Operations
                </span>
            </div>
        </footer>
      </main>
    </div>
  );
}

