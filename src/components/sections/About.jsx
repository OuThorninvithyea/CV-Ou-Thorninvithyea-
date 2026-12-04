import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Award, Target, Users } from "lucide-react";

const ABOUT_STATS = [
  { icon: <Briefcase className="w-4 h-4" />, number: "2026", label: "Startup Engineering" },
  { icon: <Award className="w-4 h-4" />, number: "Go + React", label: "Primary Stack" },
  { icon: <Target className="w-4 h-4" />, number: "API-first", label: "Backend Focus" },
  { icon: <Users className="w-4 h-4" />, number: "Team", label: "Collaboration" },
];

const ABOUT_TECH_TAGS = ["React", "TypeScript", "Go", "Laravel", "Fiber", "REST APIs", "Tailwind CSS", "PostgreSQL", "JWT", "Redis", "Docker"];

const About = () => {

  return (
    <section id="about" className="py-16 lg:py-24 border-t border-slate-200 dark:border-slate-800">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-sm font-mono text-primary-600 dark:text-primary-400 mb-4"
      >
        # About
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.05 }}
        viewport={{ once: true }}
        className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mb-8"
      >
        Who I Am
      </motion.h2>

      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
        >
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
            Professional Summary
          </h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            I'm a software engineer who focuses on how systems work, not just on writing code. AI now writes much of the boilerplate, so the valuable skills are designing the system, understanding the trade-offs, and finding out why something breaks.
          </p>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            At OTRES Technologies I've built Go/Fiber APIs with PostgreSQL and Redis, designed authentication and session flows, and led the Nuxt (Vue) frontend for Kaifinn, a mobile-first social app. I've also run performance audits to track down slow loads and rendering.
          </p>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            Outside work, I run a home server with Docker, monitoring and local LLMs (Ollama), where I test how systems behave under real conditions. I use AI tools every day as part of how I build. That doesn't replace understanding the system: I'm the one who decides on the architecture, weighs the trade-offs, and debugs the problems the tools can't. Right now I'm growing into AI engineering, building with LLMs, RAG and agents.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {ABOUT_STATS.map((stat) => (
            <div
              key={stat.label}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center"
            >
              <div className="inline-flex p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 mb-3">
                {stat.icon}
              </div>
              <div className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-1">
                {stat.number}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3 uppercase tracking-wider">
            Tech Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {ABOUT_TECH_TAGS.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-mono border border-slate-200 dark:border-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
