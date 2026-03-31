import Image from "next/image"

const data = [
    {
        title: "Baby Spa & Massage",
        description: "Terapi air hangat dan pijatan lembut yang membantu bayi lebih rileks, nyaman, dan aktif bergerak.",
        image: "/service-1.png"
    },
    {
        title: "Postpartum Care",
        description: "Perawatan ibu pascamelahirkan untuk membantu relaksasi dan pemulihan tubuh.",
        image: "/service-2.png"
    },
    {
        title: "Mom & Baby Wellness",
        description: "Layanan pendamping untuk mendukung kenyamanan ibu dan buah hati dalam satu sesi perawatan.",
        image: "/service-3.png"
    }
]


const MainService = () => {
    return (
        <section>
            <div className="container">
                <div className="my-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {data.map((item, index) => (
                        <div key={index} className="flex md:flex-row flex-col gap-6 items-center">
                            <Image src={item.image} alt={item.title} width={115} height={115} />
                            <div className="flex flex-col gap-2">
                                <h3 className="text-3xl font-bold">{item.title}</h3>
                                <p className="text-md">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default MainService