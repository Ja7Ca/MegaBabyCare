import { Button } from "@/components/ui/button"
import Link from "next/link"

const style = {
    hero: "bg-[url('/hero.png')] bg-cover bg-bottom min-h-[819px]"
}

const Hero = () => {
    return (
        <section id="home" className={style.hero}>
            <div className="container">
                <div className="pt-20 md:pt-40 text-white w-full md:w-[630px] max-w-full relative after:hidden md:after:block after:absolute after:bottom-1 after:left-0 after:w-[25em] after:bg-secondary after:h-10 after:rounded-full">
                    <h1 className="text-4xl md:text-6xl font-black relative z-1 leading-[1.2] md:leading-[1.5] text-center md:text-left">Layanan Pengasuhan Anak Terbaik di Rumah Anda</h1>
                </div>
                <div className="flex justify-center md:justify-start">
                    <Button asChild className="mt-8" size={"big"}>
                        <Link href="#contact">
                            Hubungi Kami
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}

export default Hero