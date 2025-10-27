import React from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { ArrowRight, Eye, EyeOff, FileText, Loader2, Lock, Mail, User } from 'lucide-react'
import { validateEmail, validatePassword } from '../../utils/helper'
import axiosInstance from '../../utils/axiosInstance'
import { API_PATHS } from '../../utils/apiPaths'

const Register = () => {

    const {login} = useAuth()
    const navigate = useNavigate()
    const [showPassword,setShowPassword] = useState(false)
    const [showConfirmPassword,setShowConfirmPassword] = useState(false)
    const [isLoading,setIsLoading] = useState(false)
    const [error,setError] = useState(false)
    const [success,setSuccess] = useState(false)
    const [fieldErrors,setFieldErrors] = useState({
              name:"",
              email: "",
              password: "",
              confirmPassword:""
              })
  
  
    const [formData,setFormData] = useState({
      name:"",
      email: "",
      password: "",
      confirmPassword:""
    })
  
    const [touched,setTouched]= useState({
      name:false,
      email: false,
      password: false,
      confirmPassword:false
    })
  
    const validateName = (name)=>{
      if(!name) return "Name is required"
      if(name.length < 2 ) return "Name must be more than two (2) character"
      if(name.length > 20 ) return "Name must not be more than twenty (20) character"
      return ""
    }

    const validateConfirmPassword = (confirmPassword,password)=>{
      if(!confirmPassword) return "Please confirm your password"
      if(confirmPassword !== password) return "Password does not match"
      return ""
    }

    const handleInputChange = (e)=>{
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }))
    
      // real time validation 
      if (touched[name]) {
        const newFieldsError = {...fieldErrors}
        if(name === "name"){
          newFieldsError.name = validateName(value)
        }else if (name === "email") {
          newFieldsError.email = validateEmail(value)
        }else if(name === "password"){
          newFieldsError.password = validatePassword(value)
          //also validate confirm password if touched 
          if (touched.confirmPassword) {
            newFieldsError.confirmPassword = validateConfirmPassword(
              formData.confirmPassword,
              value
            )
          }
        }else if(name === "confirmPassword") {
            newFieldsError.confirmPassword = validateConfirmPassword(
              formData.confirmPassword,
              value
            )
        }
        setFieldErrors(newFieldsError)
      }
    
      if(error) setError("")
    }
    
    const handleBlur = (e)=>{
      const { name } = e.target;
      setTouched(prev => ({ ...prev, [name]: true }))
    
    //   //validate on blur
      const newFieldsError = {...fieldErrors} 
       if(name === "name"){
          newFieldsError.name = validateName(formData.name)
        }else if (name === "email") {
          newFieldsError.email = validateEmail(formData.email)
        }else if(name === "password"){
          newFieldsError.password = validatePassword(formData.password)
        }else if(name === "confirmPassword") {
            newFieldsError.confirmPassword = validateConfirmPassword(
              formData.confirmPassword,
              formData.password
            )
        }
        setFieldErrors(newFieldsError)
    
    }
    
    
      const isFormValid = () => {
      const nameError = validateName(formData.name);
      const emailError = validateEmail(formData.email);
      const passwordError = validatePassword(formData.password);
      const confirmPasswordError = validateConfirmPassword(formData.password,formData.password);
    
        return [
          !nameError,
          !emailError,
          !passwordError,
          !confirmPasswordError,
          formData.name,
          formData.email,
          formData.password,
          formData.confirmPassword]
        
    }
    
    
    
    const handleSubmit = async()=>{
        // e.preventDefault();
    
        //final validation before submit
        const nameError = validateName(formData.name);
        const emailError = validateEmail(formData.email);
        const passwordError = validatePassword(formData.password);
        const confirmPasswordError = validateConfirmPassword(formData.confirmPassword,formData.password);
        
        if (emailError || passwordError || nameError || confirmPasswordError) {
          setFieldErrors({
            name:nameError,
            email: emailError,
            password: passwordError,
            confirmPassword:confirmPasswordError
          });

          setTouched({
            name:true,
            email: true,
            password: true,
            confirmPassword: true,
          });
          return;
        }
    
        setIsLoading(true)
        setError("")
        setSuccess("")
        
        try {
          const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER,
            {
              name:formData.name,
              email:formData.email,
              password:formData.password,
            }
          )

          const data = response.data
          const {token} = data
    
          // console.log(response)
    
          if (response.status === 201) {
            setSuccess("Account created successfully")

            //reset form data
            setFormData({
              name:"",
              email:"",
              password:"",
              confirmPassword:""
            })

            setTouched({
              name:false,
              email:false,
              password:false,
              confirmPassword:false
            })

            //login the user after successful registration
            login(data,token)
            navigate("/dashboard")
          }
          // if (response.status === 200) {
          //   const {token} = response.data
    
          //   if(token){
          //     setSuccess("Login successful! Redirecting...")
          //     login(response.data,token)
          //     setTimeout(()=>{
          //       // navigate("/")
          //       window.location.href = "/dashboard"
          //     },2000)
          //   }
          // }else{
          //   setError(response.data.message || "Invalid credential")
          // }
        } catch (error) {
          if(error.response && error.response.data && error.response.data.message){
            setError(error.response.data.message)
          }else{
            console.error("Registration failed please try again later", error.response.data.message)
            setError("An error occur during registration. Please try again later.")
          }
          console.error("API error", error.response || error)
        } finally{
          setIsLoading(false)
        }
      
    }
  return (
   
     <div className='min-h-screen flex items-center justify-center px-4 bg-gray-50'>
          <div className="w-full max-w-sm shadow-lg rounded-lg p-4">
            {/* header  */}
            <div className="text-center mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-950 to-blue-800 rounded-xl mx-auto mb-6 flex items-center justify-center">
                <FileText className='w-6 h-6 text-white' />
              </div>
              <h1 className="text-2xl font-semibold mb-2 text-gray-900">Create an account</h1>
              <p className="text-gray-600 text-sm">Join invoice generator App today</p>
            </div>
            <div className="space-y-4">
              {/* name  */}
              <div>
                <label   className="block font-medium text-sm text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className='absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5' />
                  <input type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    className={`w-full pl-32 pt-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all duration-300 ${
                      fieldErrors.name && touched.name ? 
                        "border-red-300 focus:ring-red-500":
                        "border-gray-300 focus:ring-black"
                    }`} 
                    placeholder='Enter your full name'
                  />
                </div>
                {fieldErrors.name && touched.name && (
                    <p className="mt-1 text-sm text-red-600">{fieldErrors.name}</p>
                )}
              </div>
              {/* email  */}
              <div>
                <label   className="block font-medium text-sm text-gray-700 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className='absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5' />
                  <input type="text"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    className={`w-full pl-32 pt-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all duration-300 ${
                      fieldErrors.email && touched.email ? 
                        "border-red-300 focus:ring-red-500":
                        "border-gray-300 focus:ring-black"
                    }`} 
                    placeholder='Enter your email'
                  />
                </div>
                {fieldErrors.email && touched.email && (
                    <p className="mt-1 text-sm text-red-600">{fieldErrors.email}</p>
                )}
              </div>
    
              {/* password  */}
              <div>
                <label   className="block font-medium text-sm text-gray-700 mb-2">
                  password
                </label>
                <div className="relative">
                  <Lock className='absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5' />
                  <input type={showPassword ? "text": "password"}
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    className={`w-full pl-32 pt-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all duration-300 ${
                      fieldErrors.password && touched.password ? 
                        "border-red-300 focus:ring-red-500":
                        "border-gray-300 focus:ring-black"
                    }`} 
                    placeholder='Enter your password'
                  />
                  <button className='absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors'
                    type='button'
                    onClick={()=>setShowPassword(!showPassword)}
                  >
                    {showPassword ? 
                    <EyeOff className='h-5 w-5' /> :
                    <Eye className='h-5 w-5' />  
                  }
                  </button>
                </div>
                {fieldErrors.password && touched.password && (
                    <p className="mt-1 text-sm text-red-600">{fieldErrors.password}</p>
                )}
              </div>
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg"> 
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}
              {success && (
                <div className="bg-green-50 border border-green-200 rounded-lg"> 
                  <p className="text-green-600 text-sm">{success}</p>
                </div>
              )}
              {/* confirm  password  */}
              <div>
                <label   className="block font-medium text-sm text-gray-700 mb-2">
                  Confirm password
                </label>
                <div className="relative">
                  <Lock className='absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5' />
                  <input type={showConfirmPassword ? "text": "password"}
                    name="confirmPassword"
                    required
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    className={`w-full pl-32 pt-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent outline-none transition-all duration-300 ${
                      fieldErrors.confirmPassword && touched.confirmPassword ? 
                        "border-red-300 focus:ring-red-500":
                        "border-gray-300 focus:ring-black"
                    }`} 
                    placeholder='Confirm password'
                  />
                  <button className='absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors'
                    type='button'
                    onClick={()=>setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? 
                    <EyeOff className='h-5 w-5' /> :
                    <Eye className='h-5 w-5' />  
                  }
                  </button>
                </div>
                {fieldErrors.confirmPassword && touched.confirmPassword && (
                    <p className="mt-1 text-sm text-red-600">{fieldErrors.confirmPassword}</p>
                )}
              </div>
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg"> 
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}
              {success && (
                <div className="bg-green-50 border border-green-200 rounded-lg"> 
                  <p className="text-green-600 text-sm">{success}</p>
                </div>
              )}

              {/* terms and condition  */}
              <div className="flex items-start pt-2">
                <input 
                type="checkbox"
                id="terms"
                className='w-4 h-4 text-black border-gray-300 rounded focus:ring-black mt-1'
                required
                />
                <label htmlFor="terms" className='ml-2 text-gray-600 text-sm'>
                  I agree to the {" "}
                  <button className='text-black hover:underline cursor-pointer'>terms and condition</button>{" "}
                   and {" "}
                  <button className='text-black hover:underline cursor-pointer'>privacy and policy</button>
                </label>
              </div>
              <button className="w-full bg-gradient-to-r from-blue-950 to-blue-700 text-white rounded-lg p-3 font-medium hover:bg-gray-800 cursor-pointer disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center group "
                onClick={handleSubmit}
                disabled={isLoading || !isFormValid()}
              >
                {isLoading ? 
                  <>
                    <Loader2 className='w-4 h-4 mr-2 animate-spin' />
                    Creating account ...
                  </>  :
                  <>
                    Create account
                    <ArrowRight className='ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform'/>
                  </>
              }
              </button>
            </div>
            {/* footer  */}
            <div className="mt-6 pt-4 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-600">
                Already  have an account? {" "}
                <button className='text-black font-medium hover:underline cursor-pointer'
                onClick={()=>navigate("/login")}
                >
                  Login
                </button>
              </p>
            </div>
          </div>
        </div>
  )
}

export default Register