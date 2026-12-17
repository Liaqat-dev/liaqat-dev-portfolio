import {resume} from '@/data/resume';

export default function Skills() {
    return (
        <section id="skills" className="bg-[#0a0a0b] py-24 text-white">
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
                <h2 className="text-3xl font-medium text-neutral-100 sm:text-4xl">Skills</h2>
                <p className="mt-3 max-w-xl text-neutral-400">The tools I reach for across web, API and mobile work.</p>

                <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3 lg:grid-cols-6">
                    {resume.skills.map((skill) => {
                        const Icon = skill.icon;
                        return (
                            <li key={skill.name}
                                className="flex items-center gap-3 last:col-span-2 bg-[#141415] px-5 py-5 text-sm text-neutral-300 transition-colors hover:bg-[#1a1a1c]">
                                <Icon size={18} className="shrink-0 text-neutral-500" aria-hidden/>
                                {skill.name}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
