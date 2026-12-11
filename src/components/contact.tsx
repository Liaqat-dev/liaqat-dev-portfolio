import {FaWhatsapp, FaInstagram, FaGithub, FaLinkedin} from 'react-icons/fa';
import {MdEmail} from "react-icons/md";

const links = [
    {name: 'LinkedIn', label: 'dev-liaqat-ali', href: 'https://linkedin.com/in/dev-liaqat-ali', icon: FaLinkedin},
    {name: 'GitHub', label: 'liaqat-dev', href: 'https://github.com/liaqat-dev', icon: FaGithub},
    {name: 'WhatsApp', label: '+92 304 4016143', href: 'https://wa.me/+923044016143', icon: FaWhatsapp},
    {name: 'Instagram', label: 'liaqat_ali6143', href: 'https://instagram.com/liaqat_ali6143', icon: FaInstagram},
];

export default function Contact() {
    return (
        <section id="contact" className="border-t border-white/10 bg-[#0a0a0b] py-24 text-white">
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
                <h2 className="text-3xl font-medium text-neutral-100 sm:text-4xl">Contact</h2>
                <p className="mt-3 max-w-xl text-neutral-400">
                    I&apos;m open to freelance projects and full-time roles.
                </p>

                <a
                    href="mailto:dev.liaqat13@gmail.com"
                    className="mt-8 inline-flex items-center gap-2 rounded-lg bg-neutral-100 px-5 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-300"
                >
                    <MdEmail size={18}/>
                    Send an email
                </a>

                <ul className="mt-12 divide-y divide-white/10 border-y border-white/10">
                    {links.map(({name, label, href, icon: Icon}) => (
                        <li key={name}>
                            <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="grid grid-cols-[1.25rem_7rem_1fr] items-center gap-x-3 py-4 text-sm transition-colors hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400 sm:px-3"
                            >
                                <Icon size={16} className="text-neutral-500" aria-hidden/>
                                <span className="text-neutral-100">{name}</span>
                                <span className="font-mono text-xs text-neutral-500">{label}</span>
                            </a>
                        </li>
                    ))}
                </ul>

                <p className="mt-8 flex items-center gap-2 text-sm text-neutral-400">
                    <span aria-hidden className="size-2 rounded-full bg-emerald-500"/>
                    Available for full-time and freelance work · Based in Lahore, Pakistan
                </p>
            </div>
        </section>
    );
}
