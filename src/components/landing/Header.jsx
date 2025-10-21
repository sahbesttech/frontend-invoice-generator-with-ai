import { FileText, Menu, X } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ProfileDropDown from '../layout/ProfileDropDown'
import Button from '../ui/Button'
import { useAuth } from '../../context/AuthContext'

const Header = () => {
    const [isScroll,setIsscroll] = useState(false)
    const [isMenuOpen,setIsMenuOpen] = useState(false)
    const navigate = useNavigate()
    const {logout,isAuthenticated,user}  = useAuth()
    const [profileDropdownOpen,setProfileDropdownOpen] = useState(false)

    useEffect(()=>{
        const handleScroll = () =>{
            setIsscroll(window.scrollY > 10)
        }
        window.addEventListener("scroll",handleScroll)
        return ()=>window.removeEventListener("scroll",handleScroll)
    },[])

  return (
    <header 
    className={`fixed top-0 w-full transition-all duration-300 bg-gray-100 ${isScroll ? "bg-white/40 backdrop-blur-lg shadow-lg" : "bg-white/10"} z-50`}
    >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 lg:h-20">
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-indigo-900 flex  justify-center items-center rounded-md">
                        <FileText className='h-4 w-4 text-white'/>
                    </div>
                    <span className="font-bold text-3xl text-gray-900">
                        Invoice App
                    </span>
                </div>
                <div className="hidden lg:flex lg:items-center lg:space-x-8">
                    <a href="#feature"
                    className='text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200 relative after:absolute after:border-0 after:left-0 after:w-0 after:h-0.5  after:bg-black after:transition-all hover:after:w-full'
                    >Feature</a>
                    <a href="#testimonials"
                    className='text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200 relative after:absolute after:border-0 after:left-0 after:w-0 after:h-0.5  after:bg-black after:transition-all hover:after:w-full'
                    >Testimonials</a>
                    <a href="#faqs"
                    className='text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200 relative after:absolute after:border-0 after:left-0 after:w-0 after:h-0.5  after:bg-black after:transition-all hover:after:w-full'
                    >Faqs</a>
                </div>
                <div className="hidden lg:flex items-center space-x-4">
                    {isAuthenticated ?
                     <ProfileDropDown
                        isOpen={profileDropdownOpen}
                        onToggle={(e)=>{e.stopPropagation()
                            setProfileDropdownOpen(!profileDropdownOpen)
                        }}
                        avatar={user?.avatar || ""}
                        companyName = {user?.name || ""}
                        email = {user?.email || ""}
                        onLogout={logout}
                    /> :<>
                        <Link to="/login"
                    className='text-black hover:text-gray-900 font-medium transition-colors duration-200'
                    >Login</Link>
                    <Link to="/register"
                    className='bg-gradient-to-r from-indigo-800 to-indigo-900 text-white hover:bg-gray-800 px-5 py-2.5 rounded-lg font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg'
                    >Register</Link>
                    </>}
                </div>
                <div className="lg:hidden">
                    <button className='p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors duration-200 cursor-pointer'
                    onClick={()=>setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? (<X className='h-6 w-6'/>):
                        (<Menu className='h-6 w-6'/>)
                        }
                    </button>
                </div>
            </div>
        </div>
                {/* mobile menu: always in DOM so we can animate open/close smoothly */}
                <div className={`lg:hidden top-full absolute left-0 right-0 bg-white border-b border-gray-200 shadow-lg transform origin-top transition-transform duration-300 ${isMenuOpen ? 'scale-y-100 opacity-100 pointer-events-auto' : 'scale-y-0 opacity-0 pointer-events-none'}`}>
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <a href="#feature"
                            className='block px-4 py-3 text-gray-600 hover:text-gray-800 hover:bg-gray-50 font-medium transition-colors duration-200'
                        >Feature</a>
                        <a href="#testimonials"
                            className='block px-4 py-3 text-gray-600 hover:text-gray-800 hover:bg-gray-50 font-medium transition-colors duration-200'
                        >Testimonials</a>
                        <a href="#faq"
                            className='block px-4 py-3 text-gray-600 hover:text-gray-800 hover:bg-gray-50 font-medium transition-colors duration-200'
                        >Faqs</a>
                    </div>
                    <div className="border-t border-gray-200 my-2">
                        {isAuthenticated ? 
                            <div className="p-4">
                                <Button 
                                    onClick={()=>navigate("/dashboard")}
                                    className='w-full'
                                >Go to dashboard</Button>
                            </div>  :
                            <>
                                <Link to='/login'
                                    className='block px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-50 font-medium transition-colors duration-200'
                                >Login</Link>
                                <Link to='/register'
                                    className='block w-full text-left bg-gray-900 hover:bg-gray-800 text-white px-4 py-3 rounded-lg font-medium transition-all duration-200'
                                >Register</Link>
                            </>   
                        }
                    </div>
                </div>
    </header>
  )
}

export default Header