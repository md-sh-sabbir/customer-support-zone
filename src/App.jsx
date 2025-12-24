import './App.css'
import Navbar from './components/Navbar'
import MiddleBodyColor from './components/MiddleBodyColor'
import SupportManagement from './components/SupportManagement'
import { Suspense } from 'react'
import Footer from './components/Footer'

const fetchTickets = async() => {
  const res = await fetch("/tickets.json")
  return res.json()
}


function App() {

  const fetchPromise = fetchTickets()

  return (
    <>
      <Navbar></Navbar>

      <MiddleBodyColor>

          <Suspense fallback={<div className='text-center'><span className="loading loading-spinner loading-xl"></span></div>}>
            <SupportManagement fetchPromise={fetchPromise}></SupportManagement>
          </Suspense>

      </MiddleBodyColor>

      <Footer></Footer>


    </>
  )
}

export default App
