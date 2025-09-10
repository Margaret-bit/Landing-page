import React from 'react'
 import Header from './components/Header'
 import FirstHero from './components/FirstHero'
   import SecondHero from './components/SecondHero'
   import Help_Section_Third from './components/Help_Section_Third'
   import Fourth_hero from './components/Fourth_hero'
   import PricingPlan from './components/PricingPlan'
   import  DownloadSection from './components/DownloadSection'
   import Footer from './components/Footer'
   import ReviewSection from './components/ReviewSection'
   import ContactUsSection from './components/ContactUsSection'
   import  WhiteSpace from './components/whiteSpace'
   import Dot from './components/Dot'
   import ArrowUp from './components/ArrowUp'
export const App = () => {
  return (
    <div>
       <Header/>  
       <FirstHero/>
       <ArrowUp/>
       <SecondHero/>
       <Help_Section_Third/>
       <Fourth_hero/>
       <PricingPlan/>
       <ReviewSection/>
       <Dot/>
       <DownloadSection/>
       <ContactUsSection/>
       < WhiteSpace/>
        <Footer/>
    </div>


   
  )
}
export default App