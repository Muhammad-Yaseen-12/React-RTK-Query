import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../../pages/Home'
import Users from '../../pages/Users'
import Navbar from '../../components/Navbar/Navbar'

function AppRoute() {
    return (
        <BrowserRouter>
        <Navbar/>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/users' element={<Users />} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoute