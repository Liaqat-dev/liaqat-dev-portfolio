import {resume} from '@/data/resume';
import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
    return (
        <section id="projects" className="bg-[#0a0a0b] py-24 text-white">
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
                <h2 className="text-3xl font-medium text-neutral-100 sm:text-4xl">Selected work</h2>
                <p className="mt-3 max-w-xl text-neutral-400">
                    Private client and product repositories, so each one is shown as a replay of what it does.
                </p>

                <div className="mt-12 space-y-6">
                    {resume.projects.map((project) => (
                        <ProjectCard key={project.name} project={project}/>
                    ))}
                </div>

                <h3 className="mt-20 text-xl font-medium text-neutral-100">Open source</h3>
                <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
                    {resume.openSource.map((item) => (
                        <li key={item.name}>
                            <a
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-4 transition-colors hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400 sm:grid-cols-[10rem_1fr_auto] sm:px-3"
                            >
                                <span className="font-medium text-neutral-100">{item.name}</span>
                                <span className="order-3 col-span-2 text-sm text-neutral-400 sm:order-none sm:col-span-1">{item.note}</span>
                                <span className="font-mono text-xs text-neutral-500">{item.stack}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
