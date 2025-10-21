import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { Building, Loader2, Mail, MapPin, Phone, User } from 'lucide-react'
import InputField from '../../components/ui/InputField'
import TextareaField from '../../components/ui/TextareaField'
import axiosInstance from '../../utils/axiosInstance'
import { API_PATHS } from '../../utils/apiPaths'
import toast from 'react-hot-toast'

const ProfilePage = () => {
  const {user,loading,updateUser} = useAuth()
  const [isUpdating,setIsUpdating] = useState(false)
  const [formData,setFormData] = useState({
    name:"",
    businessName:"",
    address:"",
    phone:"",
  })

  useEffect(()=>{
    if (user) {
      setFormData({
        name:user.name || "",
        businessName: user.businessName || "",
        address: user.address || "",
        phone:user.phone || "",
      })
    }
  },[user])

  const handleInputChange = (e) =>{
    const {name,value} = e.target
    setFormData(prev=>({...prev,[name]:value}))
  }

  const handleUpdateProfile = async (e)=>{
    e.preventDefault()
    setIsUpdating(true)
    try {
      const response = await axiosInstance.put(API_PATHS.AUTH.UPDATE_PROFILE, formData)
      // response.data should contain the updated user object
      updateUser(response.data)
      // update local form state with any returned values to keep UI in sync
      setFormData({
        name: response.data.name || "",
        businessName: response.data.businessName || "",
        address: response.data.address || "",
        phone: response.data.phone || "",
      })
      toast.success("Profile updated successfully")
    } catch (error) {
      console.error("Failed to update profile",error)
      toast.error("Failed to update profile")
    }finally{
      setIsUpdating(false)
    }
  }

   if (loading) {
      return (
        <div className="flex justify-center items-center h-96">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
        </div>
      )
    }
  return (
    <div className='bg-white border border-slate-300  rounded-lg max-w-4xl mx-auto shadow-md'>
      <div className="px-6 py-4 border-b border-slate-300 bg-slate-50">
        <h3 className="text-lg font-semibold text-slate-900">My Profile</h3>
      </div>

      <form onSubmit={handleUpdateProfile}>
        <div className="p-6 space-y-6">
          <div>
            <label className='block text-slate-700 text-sm font-medium mb-2'>Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Mail className='w-5 h-5 text-slate-500' />
              </div>
              <input type="text"  readOnly value={user?.email || ""}  className='w-full h-10 pl-10 pr-3 py-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-500  focus:outline-none disabled:cursor-not-allowed'/>
            </div>
          </div>
          <InputField label="full name" name="name" onChange={handleInputChange} icon={User} value={formData.name} placeholder="Enter your full name" type="text" />
          <div className="pt-6 border-t border-slate-300">
            <h4 className="text-lg font-medium text-slate-900">Business Information</h4>
            <p className="text-sm text-slate-500 mt-1 mb-4">This will be use to pre filled the 'Bill from' section of your invoices</p>
            <div className="space-y-4">
              <InputField name="businessName" label="Business Name" type="text" icon={Building} value={formData.businessName} onChange={handleInputChange} placeholder="Your company LLCs" />
              <TextareaField name="address" label="Address" onChange={handleInputChange} value={formData.address} Icon={MapPin}  placeholder="your address goes here"/>
              <InputField name="phone" label="Phone Number" type="tel" Icon={Phone} value={formData.phone} onChange={handleInputChange} placeholder="Your company LLCs" />
            </div>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-slate-300 flex justify-end">
          <button type='submit' disabled={isUpdating} className='inline-flex items-center justify-center px-4 py-2 h-10 text-sm font-medium text-white bg-indigo-900 hover:bg-indigo-800 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'>
            {isUpdating ? <Loader2 className='w-5 h-5 animate-spin mr-2' /> : null}
            {isUpdating ? "Saving" : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  )
}

export default ProfilePage