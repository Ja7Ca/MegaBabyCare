import Image from "next/image"

const style = {
    about: "bg-[url(/bg-about.png)] bg-cover bg-yellow-light overflow-hidden"
}

const About = () => {
    return (
        <section id="about" className={style.about}>
            <div className="container relative">
                <div className="py-20 md:py-40 w-full md:w-[639px] max-w-full mx-auto text-center px-4 md:px-0">
                    <p className="text-3xl md:text-4xl font-bold">Tentang Kami</p>
                    <p className="mt-4 md:mt-6 text-base md:text-lg leading-[1.5]"><b>Mega Massage Baby & Kids</b> adalah pusat perawatan ibu dan bayi yang menghadirkan pengalaman relaksasi, pemulihan, dan pendampingan dengan standar layanan profesional. Kami hadir untuk membantu masa awal menjadi orang tua terasa lebih tenang, hangat, dan berkesan.</p>
                </div>
                <Image src={"/about-1.png"} width={188} height={188} className="hidden md:block absolute -right-10 top-0 w-32 md:w-[188px]" alt="particle-about-1" />
                <Image src={"/about-2.png"} width={188} height={188} className="hidden md:block absolute -left-10 bottom-0 w-32 md:w-[188px]" alt="particle-about-2" />
            </div>
        </section>
    )
}

export default About