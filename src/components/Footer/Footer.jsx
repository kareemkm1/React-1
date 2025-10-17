import React from 'react'

export default function Footer() {
  return (
    <>
    
    <div className="container-fluid py-5 footerContainer">
      <div className="row text-center text-white">
        <div className="col-md-4">
          <h2>LOCATION</h2>
          <p>2215 John Daniel Drive</p>
          <p>Clark, MO 65243</p>
        </div>
        <div className="col-md-4">
          <h2>AROUND THE WEB</h2>
          <div className='d-flex justify-content-center'>
            <i class="p-3 fa-lg fa-brands fa-facebook "></i>
            <i class="p-3 fa-lg fa-brands fa-twitter "></i>
            <i class="p-3 fa-lg fa-brands fa-linkedin "></i>
            <i class="p-3 fa-lg fa-solid fa-globe "></i>
          </div>
        </div>
        <div className="col-md-4">
          <h2>ABOUT FREELANCER</h2>
          <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
        </div>
      </div>
     
    </div>
     <div className='text-white text-center footerFooter py-3'>
        <p>Copyright © Your Website 2021</p>
      </div>
    
    </>
  )
}
