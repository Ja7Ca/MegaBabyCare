import Image from "next/image"
import Link from "next/link"
import { navLink } from "../navbar/data"

const Footer = () => {
    return (
        <footer className="bg-main pt-10 md:pt-20">
            <div className="container mb-8">
                <div className="flex flex-col lg:flex-row justify-between items-start gap-10 lg:gap-0">
                    <div className="flex gap-4 items-center">
                        <Image src={"/logo-crop.png"} width={64} height={64} alt="logo" className="object-contain size-12 md:size-16" />
                        <div className="flex flex-col gap-2 md:gap-4">
                            <h2 className="text-2xl md:text-3xl font-black">
                                Mega Massage<br /> Baby & Kids
                            </h2>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 lg:gap-8 w-full lg:w-auto">
                        <div className="flex-1 sm:flex-none">
                            <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-8">Menu</h3>
                            <ul className="flex flex-col">
                                {navLink?.map((item, index) => (
                                    <li key={index} className="my-1">
                                        <Link href={item.href}>{item.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex-1 sm:flex-none">
                            <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-8">Sosmed</h3>
                            <ul className="flex flex-col">
                                <li className="my-1">
                                    <Link href={"#"}>Whatsapp</Link>
                                </li>
                                <li className="my-1">
                                    <Link href={"#"}>Instagram</Link>
                                </li>
                                <li className="my-1">
                                    <Link href={"#"}>Tiktok</Link>
                                </li>
                                <li className="my-1">
                                    <Link href={"#"}>Facebook</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container py-4 border-t border-white/10">
                <p className="text-center text-sm">
                    Copyright © 2026 Mega Massage Baby & Kids
                </p>
            </div>
        </footer>
    )
}

export default Footer