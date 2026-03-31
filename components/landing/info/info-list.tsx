import Link from "next/link"

interface InfoListProps {
    icon: React.ReactNode
    text: string
    href: string
}

const InfoList = ({ icon, text, href }: InfoListProps) => {
    return (
        <Link href={href} className="py-[1.125em] flex items-center gap-1">
            {icon}
            <p className="text-sm">{text}</p>
        </Link>
    )
}

export default InfoList