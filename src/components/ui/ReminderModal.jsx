import React, { useEffect, useState } from 'react'
import axiosInstance from '../../utils/axiosInstance'
import { API_PATHS } from '../../utils/apiPaths'
import toast from 'react-hot-toast'
import { Check, Copy, Loader2, Mail } from 'lucide-react'
import TextareaField from './TextareaField'
import Button from './Button'

const ReminderModal = ({isOpen,onClose,invoiceId}) => {
  const [reminderText,setReminderText] = useState("")
  const [isLoading,setIsLoading] = useState(false)
  const [hasCopied,setHasCopied] = useState(false)

  useEffect(()=>{
    if (isOpen && invoiceId) {
      const generateReminder = async () => {
        setIsLoading(true)
        setReminderText("")
        try {
          // Fix: send invoiceID (capital D) to match backend
          const response = await axiosInstance.post(API_PATHS.AI.GENERATE_REMINDER,{ invoiceID: invoiceId })
          setReminderText(response.data.reminderText)
        } catch (error) {
          toast("Failed to generate reminder text")
          console.error("Ai reminder error",error)
        }finally{
          setIsLoading(false)
        }
      }
      generateReminder()
    }
  },[isOpen,invoiceId,onClose])

  const handleCopyToText = async ()=>{
    try {
      await navigator.clipboard.writeText(reminderText)
      setHasCopied(true)
      toast.success("Reminder copied to clipboard")
      setTimeout(()=>{
        setHasCopied(false)
      },2000)
    } catch (error) {
      toast.error("Failed to copy to clipboard")
      console.error("Failed to copy to clipboard",error)
    }
  }

  if(!isOpen) return null
  return (
    <div className='fixed inset-0 z-50 overflow-y-auto '>
      <div className="flex items-center justify-center min-h-screen px-4 text-center">
        <div className="fixed inset-0 bg-black/20 bg-opacity-50 transition-opacity" onClick={onClose}></div>

        <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 relative text-left transform transition-all">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center text-slate-900">
              <Mail className='w-5 h-5 text-blue-900 mr-3' /> AI generated reminder
            </h3>
            <button onClick={onClose} className='text-slate-400 hover:text-slate-600'> &times;</button>
          </div>
          {isLoading ? 
          <div className="flex items-center justify-center h-48">
            <Loader2 className='w-5 h-5 animate-spin text-blue-600' />
          </div> :
          <div className="space-y-4">
            <TextareaField
            name="reminderText"
            value={reminderText}
            readOnly
            rows={10}
            />
          </div>
          }

          <div className="flex justify-end space-x-3 mt-6">
            <Button variant='secondary' onClick={onClose}>Close</Button>
            <Button  onClick={handleCopyToText} Icon={hasCopied? Check : Copy}>{hasCopied ? "Copied" : "Copy to clipboard"}</Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReminderModal