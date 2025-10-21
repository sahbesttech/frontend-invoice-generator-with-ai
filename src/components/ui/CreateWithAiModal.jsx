import { Sparkle } from 'lucide-react'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TextareaField from './TextareaField'
import Button from './Button'
import toast from 'react-hot-toast'
import axios from 'axios'
import { API_PATHS } from '../../utils/apiPaths'
import axiosInstance from '../../utils/axiosInstance'

const CreateWithAiModal = ({onClose,isOpen}) => {
  const [text,setText] =useState("")
  const [loading,setLoading] = useState(false)
  const navigate = useNavigate()
  const handleGenerate = async ()=>{
    if(!text.trim()){
      toast.error("Please enter some text to generate invoice")
      return
    }
    setLoading(true)
    try {
      const response = await axiosInstance.post(API_PATHS.AI.PARSE_INVOICE_TEXT,{text})
      const invoiceData = response.data
      toast.success("Invoice data extracted successfully")
      onClose()
      navigate("/invoices/new",{ state:{aiData:invoiceData}})
    } catch (error) {
    toast.error("Failed to extract invoice data from text")  
    console.error("Ai parsing error",error)
    }finally{
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className='fixed inset-0 z-50 overflow-y-auto'>
      <div className="flex items-center justify-center text-center px-4 min-h-screen">
        <div className="fixed inset-0 bg-black/10 bg-opacity-50 transition-opacity" onClick={onClose}></div>
        <div className="bg-white/95 z-30 rounded-lg shadow-xl max-w-lg w-full p-6 text-left transform transition-all ">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900 flex items-center">
              <Sparkle className='w-5 h-5 text-blue-600 mr-2' /> Create an Invoice with AI 
            </h3>
            <button onClick={onClose} className='text-slate-400 hover:text-slate-600'>&times;</button>
          </div>
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              Paste any text that contains invoice details like clientName,items,quantities any price and AI will try to create an invoice from them
            </p>
            <TextareaField
              name="invoiceText"
              label="Paste invoice text here"
              value={text}
              onChange={(e)=>setText(e.target.value)}
              placeholder="eg Invoice for JJ company: 2 hours of design work at $150/hr and i logi for $50/hr"
              rows={8}
              />
          </div>
          <div className="flex justify-end mt-6 space-x-3">
            <Button onClick={onClose} variant='secondary' >Cancel</Button>
            <Button onClick={handleGenerate} isLoading={loading} >
              {loading? "Generating":"Generate invoice"}
            </Button>

          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateWithAiModal