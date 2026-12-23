import React from 'react'
import { AuthLamp, Login as LoginComponent } from '../components'

function Login() {
  return (
    <div className='py-2'>
        <AuthLamp variant="login">
            <LoginComponent />
        </AuthLamp>
    </div>
  )
}

export default Login