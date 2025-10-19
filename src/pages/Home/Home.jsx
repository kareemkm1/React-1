import React from 'react'
import homeImg1 from '../../assets/avataaars.svg'

export default function Home() {
  return (
    <>
      <section className=' homeSection vh-100 position-relative '>

        <div className=' container text-white text-center position-absolute top-50 start-50 translate-middle '>
          <img className='homeImg ' src={homeImg1} alt="img1" />
          <h1 className='fw-bolder'>Start Framework</h1>
          <div className="d-flex align-items-center justify-content-center gap-2">
            <div className="bg-white" style={{ height: '4px', width: '70px' }}></div>
            <div><i class="fa-solid fa-star fa-xl"></i></div>
            <div className="bg-white" style={{ height: '4px', width: '70px' }}></div>
          </div>
          <p>Graphic Artist - Web Designer - Illustrator</p>
        </div>


      </section>
    </>
  )
}
