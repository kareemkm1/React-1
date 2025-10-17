import React from 'react'

export default function About() {
  return (
    <>
      <section className=' homeSection vh-100 position-relative '>

        <div className=' container text-white text-center position-absolute top-50 start-50 translate-middle '>
          <h1 className='fw-bolder'>ABOUT COMPONENT</h1>
          <div className="d-flex align-items-center justify-content-center gap-2">
            <div className="bg-white" style={{ height: '4px', width: '70px' }}></div>
            <div><i class="fa-solid fa-star fa-xl"></i></div>
            <div className="bg-white" style={{ height: '4px', width: '70px' }}></div>
          </div>
          <div className='d-flex ps-5  text-start'>
            <p className=''>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
            <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
          </div>

        </div>


      </section>


    </>
  )
}
