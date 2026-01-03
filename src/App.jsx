import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import DashboardLayout from './layouts/DashboardLayout'
import HomePage from './pages/HomePage'
import OrderedPostsPage from './pages/OrderedPostsPage'
import CancelledPostsPage from './pages/CancelledPostsPage'
import ProfilePage from './pages/ProfilePage'

import AuthLayout from './layouts/AuthLayout'
import WelcomeScreen from './features/auth/WelcomeScreen'
import LoginForm from './features/auth/LoginForm'
import RegisterForm from './features/auth/RegisterForm'
import OTPVerification from './features/auth/OTPVerification'

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/welocome' element={<WelcomeScreen/>}/>

      <Route element={<AuthLayout/>}>
        <Route path='/login' element={<LoginForm/>}/>
        <Route path='/registor' element={<RegisterForm/>}/>
        <Route path='/otp' element={<OTPVerification/>}/>
      </Route>

      <Route path='/' element={<DashboardLayout/>}>
        <Route index element={<HomePage/>}/>
        <Route path='ordered_posts' element={<OrderedPostsPage/>}/>
        <Route path='cancelled_posts' element={<CancelledPostsPage/>}/>
        <Route path='profile' element={<ProfilePage/>}/>
    </Route>

    </Routes>

    
    </BrowserRouter>
  )
}

export default App