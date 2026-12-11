'use client';

import {motion} from 'framer-motion';
import {LuDownload} from "react-icons/lu";

export default function Hero() {
    return (
        <section id="home" className="flex min-h-screen flex-col overflow-hidden bg-[#0a0a0b] pt-16 text-white">
            <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-16 sm:px-6">
                <motion.div
                    initial={{opacity: 0, y: 12}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.5, ease: [0.2, 0, 0, 1]}}
                    className="max-w-3xl"
                >
                    <p className="font-mono text-sm text-neutral-500">Liaqat Ali · Lahore, Pakistan</p>
                    <h1 className="mt-4 text-4xl font-medium leading-[1.1] tracking-tight text-neutral-100 sm:text-6xl">
                        Full-stack developer, from empty repository to deployed app
                    </h1>
                    <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">
                        I build web and mobile products and own every layer: database schema, API, interfaces,
                        builds and deploys.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-6">
                        <a
                            href="#projects"
                            className="rounded-lg bg-neutral-100 px-5 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-300"
                        >
                            See projects
                        </a>
                        <a
                            href="/resume.pdf"
                            download
                            className="flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-400"
                        >
                            <LuDownload size={16}/>
                            Download resume
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Product view rising from the bottom edge */}
            <motion.div
                initial={{opacity: 0, y: 24}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.6, delay: 0.15, ease: [0.2, 0, 0, 1]}}
                className="mx-auto w-full max-w-6xl px-4 sm:px-6"
            >
                <div className="max-h-[22rem] overflow-hidden rounded-t-2xl border border-b-0 border-white/10 bg-[#0f0f10] p-3 sm:max-h-[26rem] sm:p-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/projects/dispatch.svg"
                        alt="Replay of Dispatch Engine: a dispatcher publishes an order, a driver accepts it and the customer tracks it live"
                        width={1280}
                        height={520}
                        className="block h-auto w-full rounded-lg"
                    />
                </div>
            </motion.div>
        </section>
    );
}
