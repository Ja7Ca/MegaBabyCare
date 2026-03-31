import Image from "next/image";

interface CardServiceProps {
    className?: string;
    image: string;
    width: number;
    height: number;
    positionShadow?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
    variant?: "red" | "yellow"
}

const CardService = ({ className = '', image, width, height, positionShadow = "top-left", variant = "red" }: CardServiceProps) => {
    const shadowClass = {
        "top-left": "-top-6 -left-6",
        "top-right": "-top-6 -right-6",
        "bottom-left": "-bottom-6 -left-6",
        "bottom-right": "-bottom-6 -right-6",
    }

    const variantClass = {
        "red": "bg-secondary/10 border-secondary border-1 border-dashed",
        "yellow": "bg-yellow-light border-yellow border-1 border-dashed",
    }

    return (
        <div className={`relative !w-full sm:w-auto max-w-full max-h-full ${className}`} style={{ width, height }}>
            <div className={`absolute ${shadowClass[positionShadow]} w-full h-full ${variantClass[variant]} rounded-[4em]`}></div>
            <Image src={image} alt="Service" width={width} height={height} className="relative z-1 w-full h-full object-cover rounded-[4em]" />
        </div>
    )
}

export default CardService