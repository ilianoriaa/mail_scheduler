import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import HowItWorks from './components/HowItWorks/HowItWorks'
import WhyUs from './components/WhyUs/WhyUs'
import Video from './components/Video/Video'
import Mails from './components/Mails/Mails'
import Pricing from './components/Pricing/Pricing'
import Reviews from './components/Reviews/Reviews'
import CallToAction from './components/CallToAction/CallToAction'
import FAQ from './components/FAQ/FAQ'
import Footer from './components/Footer/Footer'


export default function App() {
  return (
    <div>
      <Navbar />
       <Hero />
       <HowItWorks />
       <WhyUs />
        <Video/>
       <Mails />
       <Pricing />
       <Reviews />
       <CallToAction />
       <FAQ />
       <Footer />
    </div>
  )
}