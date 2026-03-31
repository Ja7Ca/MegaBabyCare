import Image from "next/image"

export interface CardReviewProps {
    name: string
    review: string
    image: string
    variant: 'main' | 'secondary'
}

const CardReview = ({ name, review, image, variant }: CardReviewProps) => {
    return (
        <div className="w-full max-w-[366px] flex-col gap-4 rounded-[4em] relative bg-white p-8 pt-16 text-main h-full">
            <p className="text-lg relative z-1">{review}</p>
            <p className="text-[7.5em] absolute top-1 left-4 text-[#D0D0D0]/40">“</p>
            <div className="absolute -bottom-14 flex gap-4 items-center">
                <div className="size-20">
                    <Image src={image} width={80} height={80} alt="review" className="rounded-full max-w-full max-h-full object-cover" />
                </div>
                <p className="mt-6 font-semibold text-white">{name}</p>
            </div>
        </div>
    )
}

export default CardReview