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
    subtitle: "まずは基礎基本を固めよう！",
    description: "これができれば土台完璧！",
    url: "https://1-six-puce.vercel.app/",
    icon: BarChart3,
    label: "APP",
  },
  {
    title: "地域創生アプリ ②",
    subtitle: "ここができればベル振れる！",
    description: "ここまでくれば立派なアポインター！",
    url: "https://tiikisousei2.vercel.app/",
    icon: Store,
    label: "APP",
  },
  {
    title: "スプレッドシート ①",
    subtitle: "営業データベース",
    description: "アプリ①の記録はこちら！",
    url: "https://docs.google.com/spreadsheets/d/1qRzb4_nLFgh346BhwXOjmE9u9TZ65X2K3cT-hD-WlGk/edit?gid=0#gid=0",
    icon: Sheet,
    label: "SHEET",
  },
  {
    title: "スプレッドシート ②",
    subtitle: "営業データベースレベル2",
    description: "アプリ②の記録はこちら！",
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
            className="mt-5 text-white/75 text-base sm:text-lg max-w-2xl mx-auto"
          >
            数字・リスト・行動・未来をここに集約。
            今日の一手は、この司令室から始まる。
          </motion.p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 pb-10">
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
                  boxShadow:
                    "0 0 45px rgba(250, 204, 21, 0.85), 0 0 80px rgba(37, 99, 235, 0.5)",
                }}
                className="group relative rounded-3xl bg-white/10 border border-white/15 p-6 shadow-2xl backdrop-blur-xl overflow-hidden"
              >
                <motion.div className="absolute inset-0 bg-gradient-to-br from-blue-500/25 via-transparent to-yellow-300/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-blue-500/0 via-yellow-300/40 to-blue-500/0 opacity-0 group-hover:opacity-100 blur-xl"
                  animate={{
                    x: ["-120%", "120%"],
                  }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                <motion.div
                  className="absolute inset-0 opacity-0 group-active:opacity-100 bg-yellow-300/20"
                  transition={{ duration: 0.12 }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-7">
                    <motion.div
                      className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-yellow-300 text-black flex items-center justify-center shadow-[0_0_28px_rgba(250,204,21,0.35)]"
                      whileHover={{ rotate: [0, -8, 8, 0] }}
                      transition={{ duration: 0.4 }}
                    >
                      <Icon size={28} />
                    </motion.div>

                    <span className="text-xs font-bold tracking-widest px-3 py-1 rounded-full bg-black/30 border border-yellow-300/25 text-yellow-200">
                      {item.label}
                    </span>
                  </div>

                  <h2 className="text-2xl font-black mb-2">{item.title}</h2>

                  <p className="text-yellow-200 font-bold mb-3">
                    {item.subtitle}
                  </p>

                  <p className="text-white/65 text-sm leading-relaxed mb-7">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white group-hover:text-yellow-200 transition">
                      開く
                    </span>

                    <ExternalLink className="group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-yellow-300 transition" />
                  </div>
                </div>
              </motion.a>
            );
          })}
        </section>
      </main>
    </div>
  );
}

