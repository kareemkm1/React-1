import React from 'react'

export default function Portfolio() {
  return (
    <>
      <section className='vh-100 text-center py-5 container'>
        <div >
          <h1>Portfolio Component</h1>
          <div className="d-flex align-items-center justify-content-center gap-2">
            <div className="bg-dark" style={{ height: '4px', width: '100px' }}></div>
            <div><i class="fa-solid fa-star fa-xl"></i></div>
            <div className="bg-dark" style={{ height: '4px', width: '100px' }}></div>
          </div>
        </div>
        <div className="row g-4 py-5">
          <div className="col-md-4">
            <div className='position-relative imgHover'>
              <img className='  w-100 rounded-4' src="img/poert1.png" alt="img" />
              <div className='layout text-white'><i class="fa-solid fa-plus fa-5x"></i></div>
              </div>
          </div>
          <div className="col-md-4">
            <div className='position-relative imgHover'>
              <img className='  w-100 rounded-4' src="img/port2.png" alt="img" />
              <div className='layout text-white  '><i class="fa-solid fa-plus fa-5x"></i></div>
              </div>
          </div>
          <div className="col-md-4">
            <div className='position-relative imgHover'>
              <img className='  w-100 rounded-4' src="img/port3.png" alt="img" />
              <div className='layout text-white  '><i class="fa-solid fa-plus fa-5x"></i></div>
              </div>
          </div>
          <div className="col-md-4">
            <div className='position-relative imgHover'>
              <img className='  w-100 rounded-4' src="src/assets/poert1.png" alt="img" />
              <div className='layout text-white  '><i class="fa-solid fa-plus fa-5x"></i></div>
              </div>
          </div>
          <div className="col-md-4">
            <div className='position-relative imgHover'>
              <img className='  w-100 rounded-4' src="src/assets/port2.png" alt="img" />
              <div className='layout text-white  '><i class="fa-solid fa-plus fa-5x"></i></div>
              </div>
          </div>
          <div className="col-md-4">
            <div className='position-relative imgHover'>
              <img className='  w-100 rounded-4' src="src/assets/port3.png" alt="img" />
              <div className='layout text-white  '><i class="fa-solid fa-plus fa-5x"></i></div>
              </div>
          </div>
        </div>
      </section>
    </>
  )
}
