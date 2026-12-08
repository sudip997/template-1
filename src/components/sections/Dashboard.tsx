"use client";

import {
  IconTrendingUp,
  IconTrendingDown,
  IconCheck,
  IconLayoutDashboard,
  IconChartBar,
  IconUsers,
  IconCreditCard,
  IconDownload,
} from "@tabler/icons-react";
import { motion } from "motion/react";
import { Logo } from "../Logo";

const navItems = [
  { label: "Overview", icon: IconLayoutDashboard },
  { label: "Analytics", icon: IconChartBar },
  { label: "Customers", icon: IconUsers },
  { label: "Billing", icon: IconCreditCard },
];

const stats = [
  { label: "MRR", value: "$48,240", change: "+12.5%", up: true },
  { label: "Active users", value: "12,847", change: "+8.2%", up: true },
  { label: "Churn rate", value: "1.8%", change: "-0.4%", up: true },
];

const chartData = [
  { month: "Jan", height: 35, value: "$21k" },
  { month: "Feb", height: 50, value: "$26k" },
  { month: "Mar", height: 42, value: "$24k" },
  { month: "Apr", height: 68, value: "$33k" },
  { month: "May", height: 55, value: "$29k" },
  { month: "Jun", height: 75, value: "$36k" },
  { month: "Jul", height: 62, value: "$31k" },
  { month: "Aug", height: 88, value: "$41k" },
  { month: "Sep", height: 72, value: "$35k" },
  { month: "Oct", height: 95, value: "$46k" },
  { month: "Nov", height: 80, value: "$39k" },
  { month: "Dec", height: 100, value: "$48k" },
];

export const Dashboard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.8,
        delay: 0.45,
        ease: "easeOut",
      }}
      className="relative mt-20 w-full max-w-5xl"
    >
      {/* Glow behind product */}
      <div className="absolute left-1/2 top-1/2 h-80 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-[100px] dark:bg-blue-500/15" />

      {/* Floating metric card - left */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-20 -left-2 z-20 hidden rounded-xl border border-gray-200 bg-background/95 p-3 text-left shadow-xl backdrop-blur-md dark:border-gray-800 sm:block md:-left-8"
      >
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/10">
            <IconTrendingUp className="h-4 w-4 text-green-500" />
          </div>

          <div>
            <p className="text-[10px] text-muted-foreground">Revenue</p>
            <p className="text-sm font-semibold text-primary/75">$97,532</p>
          </div>
        </div>
      </motion.div>

      {/* Floating status card - right */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-3 right-4 z-20 hidden rounded-xl border border-gray-200 bg-background/95 px-4 py-3 shadow-xl backdrop-blur-md dark:border-gray-800 sm:block md:-right-9"
      >
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-500/10">
            <IconCheck className="h-3.5 w-3.5 text-green-500" />
          </div>
          <div>
            <p className="text-xs font-medium text-primary/75">
              All systems operational
            </p>
            <p className="text-[10px] text-muted-foreground">
              Updated just now
            </p>
          </div>
        </div>
      </motion.div>

      {/* Browser window */}
      <div className="relative overflow-hidden rounded-2xl border border-gray-200/80 bg-background/90 text-left shadow-2xl shadow-blue-500/10 backdrop-blur-xl dark:border-gray-800">
        {/* Browser header */}
        <div className="flex h-11 items-center border-b border-gray-200/80 px-4 dark:border-gray-800">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>

          <div className="mx-auto hidden h-6 w-72 items-center justify-center rounded-md bg-gray-100 text-[11px] text-muted-foreground dark:bg-gray-900 sm:flex">
            app.startup.com/dashboard
          </div>
        </div>

        {/* Dashboard */}
        <div className="grid min-h-80 grid-cols-[52px_1fr] sm:grid-cols-[180px_1fr]">
          {/* Sidebar */}
          <div className="border-r border-gray-200/80 p-2.5 sm:p-4 dark:border-gray-800">
            <div className="mb-6 sm:mb-8 flex items-center justify-center sm:justify-start gap-2">
              <Logo width={28} height={28} />

              <span className="hidden text-sm font-semibold sm:block text-primary/75">
                Startup
              </span>
            </div>

            <div className="space-y-1">
              {navItems.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex h-8 items-center justify-center sm:justify-start gap-2 rounded-md px-0 sm:px-2 text-xs font-medium ${
                    index === 0
                      ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                      : "text-muted-foreground"
                  }`}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  <span className="hidden sm:inline truncate">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Main dashboard */}
          <div className="min-w-0 p-4 sm:p-7">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-primary/75">
                  Overview
                </h3>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  Welcome back, here&apos;s what&apos;s happening
                </p>
              </div>

              <div className="hidden items-center gap-1.5 rounded-md bg-primeblue/10 px-3 py-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 sm:flex">
                <IconDownload className="h-3.5 w-3.5" />
                Export
              </div>
            </div>

            {/* Stats */}
            <div className="mt-5 sm:mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`rounded-xl border border-gray-200/70 p-3 sm:p-4 dark:border-gray-800 ${
                    idx === 2 ? "col-span-2 sm:col-span-1" : ""
                  }`}
                >
                  <p className="text-[11px] text-muted-foreground">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-lg font-semibold tracking-tight text-primary/65">
                    {stat.value}
                  </p>
                  <p
                    className={`mt-2 flex items-center gap-1 text-[11px] font-medium ${
                      stat.up ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {stat.up ? (
                      <IconTrendingUp className="h-3 w-3" />
                    ) : (
                      <IconTrendingDown className="h-3 w-3" />
                    )}
                    {stat.change}
                  </p>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="mt-4 rounded-xl border border-gray-200/70 p-4 dark:border-gray-800">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-primary/75">Revenue</p>
                <p className="text-[11px] text-muted-foreground">
                  Last 12 months
                </p>
              </div>

              <div className="mt-6 flex h-28 items-end gap-2">
                {chartData.map((item, index) => (
                  <motion.div
                    key={item.month}
                    title={`${item.month}: ${item.value}`}
                    initial={{ height: 0 }}
                    animate={{ height: `${item.height}%` }}
                    transition={{
                      duration: 0.7,
                      delay: 0.8 + index * 0.04,
                    }}
                    className="flex-1 rounded-t-sm bg-blue-500/20"
                  />
                ))}
              </div>

              <div className="mt-2 flex gap-2">
                {chartData.map((item, index) => (
                  <span
                    key={item.month}
                    className={`flex-1 text-center text-[9px] text-muted-foreground ${
                      index % 2 === 1 ? "hidden sm:block" : ""
                    }`}
                  >
                    {item.month}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade over product */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-background to-transparent" />
    </motion.div>
  );
};
