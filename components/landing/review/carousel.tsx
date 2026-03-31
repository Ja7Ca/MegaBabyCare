import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import CardReview, { CardReviewProps } from "./card-review"

const reviewData: CardReviewProps[] = [
    {
        name: "Nadya, Ibu Bayi 4 Bulan",
        review: "Tempatnya nyaman sekali dan terapinya lembut. Setelah treatment, bayi saya jadi lebih rileks dan tidur lebih nyenyak.",
        image: "/review-1.png",
        variant: "secondary"
    },
    {
        name: "Rina, New Mom",
        review: "Staff Mega MBK sangat ramah dan sabar. Saya merasa lebih tenang karena perawatan dilakukan dengan penjelasan yang jelas",
        image: "/review-2.png",
        variant: "main"
    },
    {
        name: "Citra, Mom of Two",
        review: "Bukan cuma untuk bayi, ibunya juga dimanjakan. Suasananya hangat dan bikin ingin datang lagi",
        image: "/review-3.png",
        variant: "secondary"
    },
]

const CarouselReview = () => {
    return (
        <Carousel>
            <CarouselContent className="pb-16">
                {reviewData.map((item, index) => (
                    <CarouselItem key={index} className="basis-full md:basis-1/2 lg:basis-1/3"><CardReview {...item} /></CarouselItem>
                ))}
            </CarouselContent>
            {/* <CarouselPrevious /> */}
            {/* <CarouselNext /> */}
        </Carousel>
    )
}

export default CarouselReview