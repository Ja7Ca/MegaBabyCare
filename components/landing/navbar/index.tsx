"use client"

import { PhoneIcon } from "@phosphor-icons/react";
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react";
import { navLink } from "./data";

const Navbar = () => {
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const sections = navLink
            .map((item) => document.getElementById(item.id))
            .filter(Boolean) as HTMLElement[];

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSection = entries.find((entry) => entry.isIntersecting);
                if (visibleSection) {
                    setActiveSection(visibleSection.target.id);
                }
            },
            {
                threshold: 0.2,
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    return (
        <nav className="py-4 sticky top-0 z-50 bg-white">
            <div className="container">
                <div className="flex justify-between">
                    <Link href="#">
                        <Image src="/logo.png" alt="Logo" width={150} height={52} className="object-contain" />
                    </Link>
                    <div className="flex gap-4 lg:gap-8 items-center">
                        <div className="hidden lg:flex gap-6">
                            {navLink.map((item) => (
                                <Link key={item.id} href={item.href} className={`relative font-bold ${activeSection === item.id ? "after:absolute after:w-full after:h-1 after:bg-secondary after:-bottom-2 after:left-0" : ""}`}>
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                        <Link href="#" className="flex items-center gap-2">
                            <div className="size-8 lg:size-10 rounded-full bg-secondary flex items-center justify-center">
                                <PhoneIcon size={16} weight="fill" className="lg:hidden" />
                                <PhoneIcon size={20} weight="fill" className="hidden lg:block" />
                            </div>
                            <p className="font-bold text-base lg:text-xl">0899-8888-9999</p>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar