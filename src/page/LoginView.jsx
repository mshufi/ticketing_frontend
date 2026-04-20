import React from 'react'

const LoginView = () => {
  return (
    <div>
        <div className='container border'>
            <div className='border border-dark rounded p-3 bg-light ms-auto me-auto row'>
                <div className='text-center mb-3'>
                    <h4>Ticketing Apps Login</h4>
                </div>
                <div className='col col-lg-4 ms-auto me-auto border border-secondary p-2 rounded bg-info'>
                    <form>
                        <div className='mb-3'>
                            <label className='form-label fw-bold' htmlFor="email">Email</label>
                            <input className='w-100 form-control' type="email" name="email" id="email" placeholder='name@example.com' required />
                        </div>
                        <div className='mb-3'>
                            <label className='form-label fw-bold' htmlFor="password">Password</label>
                            <input className='w-100 form-control' type="password" name="password" id="password" required />
                        </div>
                        <div className='mb-3'>
                            <input className='w-100 btn btn-primary' type="submit" name="submit" id="submit" value="LOGIN" />
                        </div>
                        <div className='text-center'>
                            <span className='fs-7 text-light'>
                                <a href="/register" className='text-light nav-link'>
                                    Not a member? Signup Now
                                </a>
                            </span>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default LoginView