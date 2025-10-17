import React from 'react'

export default function Contact() {
  return (

    <>
      <section className='vh-100 text-center py-5 container'>

        <h1 className='fw-bolder'>Conatct Section</h1>
        <div className="d-flex align-items-center justify-content-center gap-2">
          <div className="bg-dark" style={{ height: '4px', width: '100px' }}></div>
          <div><i class="fa-solid fa-star fa-xl"></i></div>
          <div className="bg-dark" style={{ height: '4px', width: '100px' }}></div>
        </div>

        <div>
          <form>

            <div class="row mb-3 pt-5 ">
              <label for="inputEmail3" class="col-sm-2 col-form-label"> Name </label>
              <div class="col-sm-10">
                <input type="text" class="form-control" id="inputEmail3" />
              </div>
            </div>
            <div class="row mb-3 ">
              <label for="inputEmail3" class="col-sm-2 col-form-label"> Age </label>
              <div class="col-sm-10">
                <input type="number" class="form-control" id="inputEmail3" />
              </div>
            </div>
            <div class="row mb-3 ">
              <label for="inputEmail3" class="col-sm-2 col-form-label"> Email</label>
              <div class="col-sm-10">
                <input type="email" class="form-control" id="inputEmail3" />
              </div>
            </div>
            <div class="row mb-3">
              <label for="inputPassword3" class="col-sm-2 col-form-label"> Password</label>
              <div class="col-sm-10">
                <input type="password" class="form-control" id="inputPassword3" />
              </div>
            </div>
            <button type="submit" class="btn btn-success">Sign in</button>
          </form>
        </div>



      </section>
    </>
  )
}
