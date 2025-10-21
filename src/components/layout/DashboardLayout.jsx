import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'
import { Briefcase, LogOut, Menu, X } from 'lucide-react'
import { NAVIGATION_MEMU } from '../../utils/data'
import ProfileDropDown from './ProfileDropDown'

const NavigationItem =({item,isActive,onClick,isCollapse})=>{
  const Icon = item.icon
  return (
    <button 
    onClick={()=>onClick(item.id)}
    className={`w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
      isActive ? "bg-indigo-200 text-indigo-900 shadow-sm shadow-indigo-50":" text-gray-600 hover:bg-gray-50 hover:text-gray-900"
    } cursor-pointer`}
    >
      <Icon 
        className={`h-5 w-5 flex-shrink-0 ${
          isActive ? "text-indigo-900" : "text-gray-500"
        }`}
      />
      {!isCollapse && <span className="ml-3 truncate">{item.name}</span> }
    </button>
  )
}

const DashboardLayout = ({children,activeMenu}) => {
  const {user,logout} = useAuth()
  const [sidebarOpen,setSidebaOpen] = useState(false)
  const [ismobile,setIsmobile] = useState(false)
  const [activeNavItem,setActiveNavItem] = useState(activeMenu || "dashboard")
  const [profileDropdownOpen,setProfileDropdownOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(()=>{
    const handleResize = ()=>{
      const isMobile = window.innerWidth < 760
      setIsmobile(isMobile)
      if(!ismobile){
        setSidebaOpen(false)
      }
    }

    handleResize()
    window.addEventListener("resize",handleResize)

    return ()=>{
      window.removeEventListener("resize",handleResize)
    }
  },[])

  // close dropdown when clicking outside 
  useEffect(()=>{
    const handleClickOutside = ()=>{
      if(profileDropdownOpen){
        setProfileDropdownOpen(false)
      }
    }
    document.addEventListener("click",handleClickOutside)

    return ()=> document.removeEventListener("click",handleClickOutside)
  },[profileDropdownOpen])

  const handleNavigation = (itemId)=>{
    setActiveNavItem(itemId)
    navigate(`/${itemId}`)
    if(ismobile){
      setSidebaOpen(false)
    }
  }

  const toggleSidebar = ()=>{
    setSidebaOpen(!sidebarOpen)
  }

  const sidebarCollapse = !ismobile && false

  return (
    <div className='flex h-screen bg-gray-100'>
      {/* sidebar  */}
      <div className={`fixed inset-y-0 left-0 z-50 bg-white border-r border-gray-300 shadow-lg transition-transform duration-300 transform ${
        ismobile ? 
          sidebarOpen ?
            "translate-x-0" : "-translate-x-full"
          : "translate-x-0" 
      }  ${
        sidebarCollapse ? "w-16" : "w-64"
      }`}>   
       {/* logo  */}
        <div className="flex items-center h-16 border-b border-gray-200 px-6">
          <Link className='flex items-center space-x-3' to="/">
            <div className="h-8 w-8 bg-gradient-to-br from-indigo-900 to-indigo-700 flex items-center justify-center rounded-lg ">
              <Briefcase className='h-5 w-5 text-white' />
            </div>
            {!sidebarCollapse && <span className='text-gray-900 font-bold text-xl'>AI Invoice App</span> }
          </Link>
        </div>

        {/* navigation  */}
        <nav className="p-4 space-y-2">
          {NAVIGATION_MEMU.map((item)=>(
            <NavigationItem
              key={item.id}
              item={item}
              isActive={activeNavItem === item.id}
              onClick={handleNavigation}
              isCollapse={sidebarCollapse}
              />
          ))}
        </nav>

        {/* logout  */}
        <div className="absolute bottom-4 left-4 right-4">
          <button className="w-full flex items-center px-3 py-2.5 text-sm font-medium rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-all duration-200 cursor-pointer" 
          onClick={logout}
          >
            <LogOut className="h-5 w-5 flex-shrink-0 text-red-500"/>
            {!sidebarCollapse && <span className="ml-3 text-red-500">Logout</span> }
          </button>
        </div>
      </div>

      {/* mobile overlay  */}
      {ismobile && sidebarOpen && (
        <div className='fixed inset-0 bg-black/10 bg-opacity-25 z-40 backdrop-blur-sm'
        onClick={()=>setSidebaOpen(false)}
        />

      )}

      {/* main content  */}

  <div className={`flex flex-1 flex-col transition-all duration-300 ${ismobile ? "ml-0": sidebarCollapse ? "ml-16" :"ml-64"} ${sidebarOpen ? 'opacity-90' : 'opacity-100'}`}>
        {/* top navbar    */}
        <header className="bg-white/50 backdrop-blur-sm border-b border-gray-200 h-16 flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center space-x-4">
            {ismobile && 
              <button
              onClick={toggleSidebar}
              className="p-2 rounded-xl hover:bg-gray-100 transition-colors duration-200">
                {sidebarOpen ? <X className='w-5 h-5 text-gray-600' />
                  : <Menu className='w-5 h-5 text-gray-600' />  
              }
              </button>
            }
            <div>
              <h2 className="text-base font-semibold text-gray-900">
                Welcome back {user.name}
              </h2>
              <p className="text-sm text-gray-500 hidden sm:block">Here is your Invoice overview</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* profile dropdown  */}
            <ProfileDropDown 
              isOpen={profileDropdownOpen}
              onToggle={(e)=>{
                e.stopPropagation()
                setProfileDropdownOpen(!profileDropdownOpen)
              }}
              avatar={user.avatar || ""}
              companyName={user?.name || ""}
              email={user?.email || ""}
              onLogout={logout}
              />
          </div>
        </header>
        {/* main content area  */}
        <main className="flex-1 overflow-auto p-6 bg-white/50">
          {children}
        </main>

      </div>
    </div>
  )
}

export default DashboardLayout