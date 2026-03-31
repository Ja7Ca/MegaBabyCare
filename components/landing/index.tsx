import Hero from "./hero"
import Info from "./info"
import MainService from "./main-service"
import Navbar from "./navbar"
import About from "./about"
import Service from "./service"
import Review from "./review"
import Gallery from "./galley"
import Cta from "./cta"
import Footer from "./footer"

const Landing = () => {
    return (
        <>
            <Info />
            <Navbar />
            <Hero />
            <MainService />
            <About />
            <Service />
            <Review />
            <Gallery />
            <Cta />
            <Footer />
        </>
    )
}

export default Landing