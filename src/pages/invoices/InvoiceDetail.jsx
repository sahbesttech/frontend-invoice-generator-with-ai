import { CircleAlert, Edit, Loader2, Mail, Printer } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import axiosInstance from "../../utils/axiosInstance"
import { API_PATHS } from "../../utils/apiPaths"
import toast from "react-hot-toast"
import Button from "../../components/ui/Button"
import CreateInvoice from "./CreateInvoice"
import ReminderModal from "../../components/ui/ReminderModal"

const InvoiceDetail = () => {
  const {id} = useParams()
  const navigate = useNavigate()
  const [isLoading,setIsLoading] = useState(true)
  const [isEditing,setIsEditing] = useState(false)
  const [isReminderModalOpen,setIsReminderModalOpen] = useState(false)
  const [invoice,setInvoice] = useState(null)
  const invoiceRef = useRef(null)

  useEffect(()=>{
    const fetchInvoice = async ()=>{
      try {
        const response = await axiosInstance.get(API_PATHS.INVOICE.GET_INVOICE_BY_ID(id))
        setInvoice(response.data)

      } catch (error) {
        toast.error("fail to get invoice")
        console.error("fail to get invoice",error)
      }finally{
        setIsLoading(false)
      }
    }

    fetchInvoice()
  },[id])

 

  const handleUpdate = async (formData) =>{

    try {
      const response = await axiosInstance.put(API_PATHS.INVOICE.UPDATE_INVOICE(id),formData)
      toast.success("Invoice updated successfully")
      setIsEditing(false)
      setInvoice(response.data)
    } catch (error) {
      toast.error("Failed to update invoice")
      console.error("Failed to update invoice",error)
    }

  }

  const handlePrint = () =>{
    window.print()
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    )
  } 
   if (!invoice) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center bg-slate-100 rounded-lg">
      <div className="w-15 h-15 flex items-center justify-center mb-4 bg-red-100 rounded-full">
        <CircleAlert className="w-8 h-8 text-red-600" />
      </div>
        <h3 className="text-lg font-semibold text-slate-900 mb-2">Invoice not found</h3>
        <p className="text-sm text-slate-600 max-w-md">The Invoice you are looking for does not exist or could not be loaded</p>
        <Button onClick={()=>navigate(-1)}>Go back</Button>
    </div>
    )
  }

  if (isEditing) {
    return (
      <CreateInvoice existingInvoice={invoice} onSave={handleUpdate} />
    )
  }
  return (
    <>
      <ReminderModal isOpen={isReminderModalOpen} onClose={()=>setIsReminderModalOpen(false)} invoiceId={id}/>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6  print:hidden">
          <h1 className="text-2xl font-semibold text-slate-900 mb-4 sm:mb-0">
        Invoice
        <span className="font-mono text-slate-500">{invoice.invoiceNo}</span>
      </h1>
      <div className="flex items-center gap-2">
      {invoice.status !== "paid" && (
        <Button variant="secondary" onClick={()=>setIsReminderModalOpen(true)} Icon={Mail} >Generate Reminder</Button>
      )}
      <Button variant="secondary" onClick={()=>setIsEditing(true)} Icon={Edit} >Edit</Button>
      <Button variant="primary" onClick={handlePrint} Icon={Printer} >Print Invoice</Button>
      </div>
      </div>
      
      <div id="invoice-content-wrapper"
      >
        <div 
        ref={invoiceRef}
        id="invoice-preview"
        className="bg-white p-6 sm:p-8 md:p-12 rounded-lg shadow-md border border-slate-200">
          <div className="flex flex-col sm:flex-row justify-between items-start pb-8 border-b border-slate-300">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Invoice</h2>
              <p className="text-sm text-slate-500 mt-2">{invoice.invoiceNo}</p>
            </div>
            <div className="text-left sm:text-right mt-4 sm:mt-0">
              <p className="text-sm text-slate-500">Status</p>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                invoice.status === "paid" ? "bg-emerald-100 text-emerald-800" :invoice.status === "pending" ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-800"}`}>
                  {invoice.status}
                </span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 my-8">
        <div>
          <h3 className="text-sm uppercase font-semibold text-slate-500 tracking-wider mb-3">Bill from</h3>
          <p className="font-semibold text-slate-800">{invoice.billFrom.businessName}</p>
          <p className="text-slate-600">{invoice.billFrom.address}</p>
          <p className="text-slate-600">{invoice.billFrom.email}</p>
          <p className="text-slate-600">{invoice.billFrom.phone}</p>
        </div>
        <div className="sm:text-right">
          <h3 className="text-sm uppercase font-semibold text-slate-500 tracking-wider mb-3">Bill to</h3>
          <p className="font-semibold text-slate-800">{invoice.billTo.clientName}</p>
          <p className="text-slate-600">{invoice.billTo.address}</p>
          <p className="text-slate-600">{invoice.billTo.email}</p>
          <p className="text-slate-600">{invoice.billTo.phone}</p>
        </div>
      </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 my-8">
            <div>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Invoice Date</h3>
              <p className="font-medium text-slate-800">{new Date(invoice.invoiceDate).toLocaleDateString()}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Due Date</h3>
              <p className="font-medium text-slate-800">{new Date(invoice.dueDate).toLocaleDateString()}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Payment Terms</h3>
              <p className="font-medium text-slate-800">{invoice.paymentTerms}</p>
            </div>
          </div>
          <div className="bg-white border border-slate-300 shadow-md rounded-lg overflow-hidden">
            <table className="w-full divide-y divide-slate-300">
              <thead className="bg-slate-50">
                <tr>
                  <th className="py-3 px-4 sm:px-6 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Item</th>
                  <th className="py-3 px- sm:px-6 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Quantity</th>
                  <th className="py-3 px-3 sm:px-6 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Price</th>
                  <th className="py-3 px-3 sm:px-6 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Total</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-300">
                {invoice.items.map((item,index)=>(
                <tr key={index}>
                  <td className="py-3 px-4 sm:px-6 text-left text-sm font-medium text-slate-900">{item.name}</td>
                  <td className="py-3 px-4 sm:px-6 text-left text-sm font-medium text-slate-900">{item.quantity}</td>
                  <td className="py-3 px-4 sm:px-6 text-left text-sm font-medium text-slate-900">${item.unitPrice.toLocaleString()}</td>
                  <td className="py-3 px-4 sm:px-6 text-left text-sm font-medium text-slate-900">${item.total.toLocaleString()}</td>
                </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end mt-8">
            <div className="w-full max-w-sm space-y-3">
              <div className="flex justify-between text-slate-600 text-sm">
                <span>Subtotal</span>
                <span>{invoice.subTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-600 text-sm">
                <span>Tax</span>
                <span>{invoice.taxTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-900 font-semibold border-t border-slate-300 pt-3 mt-3 text-lg">
                <span>Total</span>
                <span>{invoice.total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {invoice.notes &&(
            <div className="mt-8 pt-8 border-t border-slate-300">
              <h3 className="text-sm font-semibold uppercase text-slate-600 tracking-wider mb-3">Notes</h3>
              <p className="text-sm text-slate-600">{invoice.notes}</p>
            </div>
          )}

            <div className="thanks-for-patronage print-only text-center mt-8">Thanks for your patronage.contact sahbesttech for more software like this</div>

        </div>
      </div>
          
      <style>
        {`
          
            @page {
              padding: 10px;
             
            }
            .print-only { display: none; }  

            @media print {
              .print-only { display: block; }  
              body * {
                visibility:hidden;
              }
                #invoice-content-wrapper, #invoice-content-wrapper * {
                visibility:visible;
                }
                #invoice-content-wrapper {
                  position:absolute;
                  left:0;
                  top:0;
                  right:0;
                  width:100%;
                }

                #invoice-preview {
                  box-shadow: none;
                  border: none;
                  border-radius: 0;
                  padding: 0;
                }
            }
          
        `}
      </style>
    </>
  )
}

export default InvoiceDetail