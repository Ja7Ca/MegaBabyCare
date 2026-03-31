import Link from "next/link"

interface InfoIconProps {
    href: string
    icon: React.ReactNode
    fullIcon: boolean
}

const InfoIcon = ({ href, icon, fullIcon }: InfoIconProps) => {
    return (
        <Link href={href}>
            {fullIcon ? (
                <div className="size-8 flex items-center justify-center text-secondary bg-white rounded-full">
                    {icon}
                </div>
            ) : (
                icon
            )}
        </Link>
    )
}

export default InfoIcon