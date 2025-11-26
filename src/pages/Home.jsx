import Hero from "../components/Hero"
import About from "../components/About"
import Companies from "../components/Companies"
import Founder from "../components/Founder"
import CreativeFields from "../components/CreativeFields"
import WekoPlatform from "../components/WekoPlatform"
import OOMAcademy from "../components/OOMAcademy"
import Payback from "../components/Payback"
import Careers from "../components/Careers"
import Contact from "../components/Contact"
import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"
import ISOSection from "../components/ISOSection"

const Home = () => {
    return (
        <>
        
            <Navbar/>
            <Sidebar/>
            <Hero />
            <About />
            <Companies />
            <ISOSection/>
            <Founder />
            <CreativeFields/>
            <WekoPlatform />
            <OOMAcademy />
            <Payback />
            <Careers />
            <Contact />
            <Footer />
        </>
    )
}

export default Home