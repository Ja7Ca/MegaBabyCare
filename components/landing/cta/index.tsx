import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

const style = {
    cta: "bg-yellow"
}

const Cta = () => {
    return (
        <section id="contact" className={`${style.cta} py-10 md:py-20 relative overflow-hidden`}>
            <div className="container relative">
                <div className="flex flex-col lg:flex-row gap-10 md:gap-20 items-center">
                    <div className="flex flex-col gap-6 md:gap-8 relative z-1 shrink-1 text-center lg:text-left">
                        <div className="flex flex-col gap-4">
                            <h2 className="text-3xl md:text-4xl font-black">Rasakan Pengalaman Mega Massage Baby & Kids</h2>
                            <p className="text-sm md:text-md">Nikmati layanan perawatan ibu dan bayi dalam suasana yang nyaman, bersih, dan menenangkan. Mega Massage Baby & Kids hadir sebagai ruang aman untuk relaksasi, pemulihan, dan quality time terbaik bersama buah hati.</p>
                        </div>
                        <div className="flex justify-center lg:justify-start">
                            <Button asChild className="w-fit" size={"big"}>
                                <Link href="#contact">
                                    Hubungi Kami
                                </Link>
                            </Button>
                        </div>
                    </div>
                    <div className="shrink-0 w-full max-w-[300px] md:max-w-[455px] h-auto aspect-square">
                        <Image src={"/cta-1.png"} width={455} height={458} alt="cta" className="w-full h-full object-contain" />
                    </div>
                </div>
            </div>
            <div className="absolute -bottom-8 left-0 w-full h-full md:h-[calc(100%+4em)] z-0">
                <Image src={"/bg-cta.png"} width={1920} height={819} alt="bg-cta" className="w-full h-full object-cover opacity-50 md:opacity-100" />
            </div>
        </section>
    )
}

export default Cta