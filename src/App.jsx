import { BrowserRouter } from 'react-router-dom';
import { About, Contact, Experience, Hero, Navbar, Tech, Works, StarsCanvas } from './components';
import PortfolioAIButton from './components/portfolioAssistant/PortfolioAIButton';

const App = () => {
  const basename = '/my_portfolio/'
  return (

    <BrowserRouter>
      <div className='relative z-0 bg-primary'>
        {/* <div className="bg-hero-pattern bg-cover bg-no-repeat bg-top-right">
          <Navbar/>
          <Hero/>
        </div> */}
        <div className="hero">
          <Navbar/>
          <Hero/>
        </div>
        <About/>
        <Tech/>
        <Experience/>
        <Works/>
        {/* <Feedbacks/> */}
        <div className='relative z-0'>
          <Contact/>
          <StarsCanvas/>
        </div>
        <PortfolioAIButton />
      </div>
    </BrowserRouter>
  )
}
export default App;