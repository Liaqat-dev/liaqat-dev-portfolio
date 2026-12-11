export interface ProjectData {
    name: string;
    accent: string;
    status?: string;
    summary: string;
    scene: string;
    alt: string;
    points: string[];
    stack: string[];
}

export default function ProjectCard({project}: { project: ProjectData }) {
    const {name, accent, status, summary, scene, alt, points, stack} = project;
    return (
        <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#141415]">
            <div className="border-b border-white/10 bg-[#0f0f10] p-3 sm:p-4">
                {/* Plain img: the scenes are animated SVGs, which only play when loaded as an image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={scene}
                    alt={alt}
                    width={1280}
                    height={520}
                    loading="lazy"
                    className="block h-auto w-full rounded-lg"
                />
            </div>

            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[5fr_6fr] lg:gap-12">
                <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span aria-hidden className="size-2 rounded-full" style={{backgroundColor: accent}}/>
                        <h3 className="text-xl font-medium text-neutral-100">{name}</h3>
                        {status && <span className="font-mono text-xs text-neutral-500">{status}</span>}
                    </div>
                    <p className="mt-3 text-[15px] leading-relaxed text-neutral-400">{summary}</p>
                    <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-neutral-500">
                        {stack.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </div>

                <ul className="space-y-3 text-[15px] leading-relaxed text-neutral-300">
                    {points.map((point) => (
                        <li key={point} className="flex gap-3">
                            <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-neutral-600"/>
                            <span>{point}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    );
}
