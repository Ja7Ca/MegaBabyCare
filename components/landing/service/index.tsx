import { Button } from "@/components/ui/button"
import CardService from "./card-service"
import ListCheck, { ListCheckProps } from "./list-check"
import Link from "next/link"

const serviceListCheck: ListCheckProps[] = [
    {
        text: "Kualitas layanan yang bagus",
        color: "secondary"
    },
    {
        text: "Tim yang profesional & berpengalaman",
        color: "secondary"
    },
    {
        text: "Komitmen kepada Pelanggan",
        color: "secondary"
    }
]

const workListCheck: ListCheckProps[] = [
    {
        text: "Five Star Service",
        color: "main"
    },
    {
        text: "Personalized Care",
        color: "main"
    },
    {
        text: "Clean & Comfortable Facility",
        color: "main"
    }
]

const Service = () => {
    return (
        <section id="service" className="py-10 md:py-20 overflow-hidden">
            <div className="container mb-10 md:mb-20">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
                    <div className="shrink-0 w-full lg:w-auto">
                        <CardService image="/work-1.png" width={579} height={457} positionShadow="top-left" variant="red" />
                    </div>
                    <div className="flex flex-col gap-6 md:gap-8 shrink-1 w-full text-center lg:text-left">
                        <div className="flex flex-col gap-4">
                            <h2 className="text-3xl md:text-4xl font-bold">Pentingnya Perawatan yang Tepat Setelah Melahirkan</h2>
                            <p className="text-sm md:text-md">Masa pascamelahirkan adalah fase penting bagi ibu untuk memulihkan kondisi tubuh, emosi, dan energi. Di saat yang sama, bayi juga membutuhkan sentuhan, stimulasi, dan perawatan yang tepat sejak dini. <b>Mega Massage Baby & Kids</b> membantu keluarga melewati fase ini dengan layanan yang mendukung kenyamanan ibu sekaligus tumbuh kembang bayi.</p>
                        </div>
                        <div className="flex flex-col items-center lg:items-start gap-6 md:gap-8">
                            <div className="flex flex-col gap-4 text-left">
                                {serviceListCheck.map((item, index) => (
                                    <ListCheck key={index} text={item.text} color={item.color} />
                                ))}
                            </div>
                            <Button size={"big"} asChild>
                                <Link href="#">
                                    Konsultasi Sekarang
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container">
                <div className="flex flex-col-reverse lg:flex-row gap-8 lg:gap-16 items-center">
                    <div className="flex flex-col gap-6 md:gap-8 shrink-1 w-full text-center lg:text-left">
                        <div className="flex flex-col gap-4">
                            <h2 className="text-3xl md:text-4xl font-bold">Apa yang Kami Lakukan</h2>
                            <p className="text-sm md:text-md">Kami menghadirkan layanan perawatan yang tidak hanya membuat ibu dan bayi merasa nyaman, tetapi juga membantu proses pemulihan dan stimulasi tumbuh kembang secara optimal.</p>
                        </div>
                        <div className="flex flex-col items-center lg:items-start gap-6 md:gap-8">
                            <div className="flex flex-col gap-4 text-left">
                                {workListCheck.map((item, index) => (
                                    <ListCheck key={index} text={item.text} color={item.color} />
                                ))}
                            </div>
                            <Button size={"big"} variant={"secondary"} asChild>
                                <Link href="#">
                                    Konsultasi Sekarang
                                </Link>
                            </Button>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8 shrink-0 w-full lg:w-auto">
                        <CardService className="col-span-1 sm:col-span-2" image="/work-2.png" width={570} height={226} positionShadow="top-left" variant="red" />
                        <CardService image="/work-3.png" width={273} height={270} positionShadow="bottom-left" variant="yellow" />
                        <CardService image="/work-4.png" width={273} height={270} positionShadow="bottom-right" variant="red" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Service