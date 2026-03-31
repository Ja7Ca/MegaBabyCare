import Image from "next/image"

const galleryData = [
    {
        image: "/gallery-1.png",
        width: 373,
        height: 259,
    },
    {
        image: "/gallery-2.png",
        width: 373,
        height: 259,
    },
    {
        image: "/gallery-3.png",
        width: 373,
        height: 259,
    },
    {
        image: "/gallery-4.png",
        width: 373,
        height: 259,
    },
    {
        image: "/gallery-5.png",
        width: 373,
        height: 259,
    },
    {
        image: "/gallery-6.png",
        width: 373,
        height: 259,
    },
]

const Gallery = () => {
    return (
        <section id="gallery" className="py-10 md:py-20 overflow-hidden">
            <div className="container relative">
                <div className="flex flex-col gap-6 md:gap-8 relative z-1">
                    <div className="flex flex-col gap-2 md:gap-4 text-center">
                        <h2 className="text-3xl md:text-4xl font-black">Galeri Momen</h2>
                        <p className="text-sm md:text-md px-4 md:px-0">Lihat berbagai momen hangat dari layanan perawatan, aktivitas baby spa, dan suasana nyaman di Mega Massage Baby & Kids.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
                        {galleryData.map((item, index) => (
                            <div key={index} className="w-full h-auto aspect-[373/259] rounded-md">
                                <Image src={item.image} width={item.width} height={item.height} alt="gallery" className="w-full h-full object-cover mx-auto rounded-md" />
                            </div>
                        ))}
                    </div>
                </div>
                <div className="hidden lg:block w-[150px] md:w-[223px] h-auto md:h-[205px] absolute top-0 -right-20 md:-right-40">
                    <Image src={"/gallery-particle-1.png"} width={223} height={205} alt="gallery-particle-1" className="w-full h-full object-contain" />
                </div>
                <div className="hidden lg:block w-[150px] md:w-[223px] h-auto md:h-[205px] absolute bottom-0 -left-20 md:-left-40">
                    <Image src={"/gallery-particle-2.png"} width={223} height={205} alt="gallery-particle-2" className="w-full h-full object-contain" />
                </div>
            </div>
        </section>
    )
}

export default Gallery