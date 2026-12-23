import React from 'react'
import { AuthLamp, Signup as SignupComponent } from '../components'

function Signup() {
  return (
    <div className='py-2'>
        <AuthLamp variant="signup">
            <SignupComponent />
        </AuthLamp>
    </div>
  )
}

export default Signup