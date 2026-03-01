
import './App.css'
import AboutSection from './components/about/About'
import Navbar from './components/layout/navbar/Navbar'
import MainSlide from './components/main/MainSlide'
import TimerSection from './components/timersection/TimerSection'
import PrizesSection from './components/prize/Prize'
import SpeakersSection from './components/speaker/Speaker'
import ScheduleSection from './components/schedule/Schedule'
import Footer from './components/layout/footer/Footer'
import FAQSection from './components/faq/Faq'
import SponsorshipSection from './components/sponsor/Sponsor'

function App() {


  return (
    <>
      <Navbar></Navbar>
      <MainSlide/>
   <TimerSection/>
   <AboutSection/>
   <PrizesSection/>
   <SpeakersSection/>
   <ScheduleSection/>
   <SponsorshipSection/>
   <FAQSection/>
   <Footer/>
    </>
  )
}

export default App
