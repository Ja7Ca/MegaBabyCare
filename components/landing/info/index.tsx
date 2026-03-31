"use client"

import { EnvelopeSimpleIcon, FacebookLogoIcon, MapPinIcon, PhoneIcon, TiktokLogoIcon } from "@phosphor-icons/react"
import InfoList from "./info-list"
import InfoIcon from "./info-icon"

const infoList = [
    {
        icon: <EnvelopeSimpleIcon size={17} weight="fill" />,
        text: "test@email.com",
        href: "mailto:test@email.com"
    },
    {
        icon: <MapPinIcon size={17} weight="fill" />,
        text: "Solo Raya",
        href: "tel:+628123456789"
    }
]

const socialMedia = [
    {
        icon: <FacebookLogoIcon size={32} weight="fill" className="text-white" />,
        href: "#"
    },
    {
        icon: <PhoneIcon size={18} weight="bold" />,
        href: "#",
        fullIcon: true
    },
    {
        icon: <TiktokLogoIcon size={18} weight="bold" />,
        href: "#",
        fullIcon: true
    }
]

const Info = () => {
    return (
        <div className="bg-main">
            <div className="container flex flex-col md:flex-row justify-between items-center py-2 md:py-0 gap-4 md:gap-0">
                <div className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-5">
                    {infoList.map((item, index) => (
                        <InfoList key={index} icon={item.icon} text={item.text} href={item.href} />
                    ))}
                </div>
                <div className="bg-secondary flex gap-5 items-center px-5 py-2 md:py-0 rounded-md md:rounded-none">
                    {socialMedia.map((item, index) => (
                        <InfoIcon key={index} href={item.href} icon={item.icon} fullIcon={item.fullIcon ?? false} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Info 