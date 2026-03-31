import CarouselReview from "./carousel"

const style = {
    review: "bg-[url('/bg-review.png')] bg-cover bg-bottom min-h-[820px] bg-secondary py-20 md:py-40 pt-[13em] sm:pt-auto "
}

const Review = () => {
    return (
        <section className={style.review}>
            <div className="container">
                <div className="flex flex-col gap-6 md:gap-10">
                    <div className="flex flex-col gap-2 md:gap-4 max-w-[564px] mx-auto text-center px-4 md:px-0">
                        <h2 className="text-3xl md:text-4xl font-black text-main">Apa Kata Mereka</h2>
                        <p className="text-sm md:text-md">Kepercayaan para orang tua adalah prioritas kami. Berikut beberapa kesan dari pelanggan <u>Mega Massage Baby & Kids</u></p>
                    </div>
                    <CarouselReview />
                </div>
            </div>
        </section>
    )
}

export default Review