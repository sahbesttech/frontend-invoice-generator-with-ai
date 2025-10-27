import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { API_PATHS } from "../../utils/apiPaths"
import { AlertCircle, Edit, FileText, Loader2, Mail, Plus, Search, Sparkle, Trash2 } from "lucide-react"
import Button from "../../components/ui/Button"
import CreateWithAiModal from "../../components/ui/CreateWithAiModal"
import ReminderModal from "../../components/ui/ReminderModal"
import axiosInstance from "../../utils/axiosInstance"
import moment from "moment"
import toast from "react-hot-toast"

const Allinvoices = () => {
  const [invoices, setInvoices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [statusChangeLoading, setStatusChangeLoading] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("All")
  const [isAiModalOpen, setIsAiModalOpen] = useState(false)
  const [isReminderModalOpen, setIsReminderModalOpen] = useState(false)
  const [selectedInvoiceId, setSelectedInvoiceId] = useState(null)
  const navigate = useNavigate()


  useEffect(()=>{
    // fetch all invoices from the server
    const fetchInvoices = async ()=>{
      try {
        const response = await axiosInstance.get(API_PATHS.INVOICE.GET_ALL_INVOICE)
        setInvoices(response.data.sort((a,b)=> new Date(b.invoiceDate) - new Date(a.invoiceDate)))
      } catch (error) {
        setError("Failed to fetch invoices")
        console.error("Failed to fetch invoices",error)
      }finally{
        setLoading(false)
      }
    }
    fetchInvoices()
  },[])

  // Fix: pass invoiceID in body for reminder modal
  // ReminderModal expects invoiceId prop, but backend expects invoiceID in body
  // So update ReminderModal usage to pass correct prop


  const handleDelete = async (invoiceId) =>{
    // delete invoice from the server
    const confirmDelete = window.confirm("Are you sure you want to delete this invoice?")
    if(!confirmDelete) return

    try {
      // await axiosInstance.delete(`${API_PATHS.INVOICE.DELETE_INVOICE}/${invoiceId}`)
      await axiosInstance.delete(API_PATHS.INVOICE.DELETE_INVOICE(invoiceId))
      // setInvoices(prevInvoices => prevInvoices.filter(inv => inv._id !== invoiceId))
      setInvoices(invoices.filter(inv=>inv._id !== invoiceId))
      toast.success("Invoice deleted successfully")
    } catch (error) {
      toast.error("Failed to delete invoice")
      console.error("Failed to delete invoice",error)
    }
  }

  const handleStatusChange = async (invoice) =>{
    // console.log(invoice)
    setStatusChangeLoading(invoice._id)
    try {
    const newStatus = invoice.status === "paid" ? "unpaid" : "paid"
    const updatedInvoice = {...invoice,status:newStatus}
    // const response = await axiosInstance.put(API_PATHS.INVOICE.UPDATE_INVOICE(invoice._id,updatedInvoice))
      const response = await axiosInstance.put(API_PATHS.INVOICE.UPDATE_INVOICE(invoice._id),updatedInvoice)
    setInvoices(invoices.map(inv=>inv._id === invoice._id ? response.data : inv))
    } catch (error) {
      setError("Fail to update invoice")
      console.error(error)
    }finally{
      setStatusChangeLoading(null)
    }
  }

  const handleOpenReminderModal = (invoiceId) =>{
    setSelectedInvoiceId(invoiceId)
    setIsReminderModalOpen(true)
    // console.log(invoiceId)
  }

  const filterInvoices = useMemo(()=>{
    return invoices
    .filter(inv => statusFilter === "All" || inv.status === statusFilter)
    .filter(inv => 
      inv.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.billTo.clientName.toLowerCase().includes(searchTerm.toLowerCase())
    )
  },[invoices,statusFilter,searchTerm])

if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    )
  } 

  return (
    <div className="space-y-6">
      <CreateWithAiModal isOpen={isAiModalOpen} onClose={() => setIsAiModalOpen(false)} />
      <ReminderModal isOpen={isReminderModalOpen} onClose={() => setIsReminderModalOpen(false)} invoiceId={selectedInvoiceId} />
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">All Invoices</h1>
            <p className="text-sm text-slate-600 mt-1">Manage All your invoices in one single place</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={() => setIsAiModalOpen(true)} Icon={Sparkle}> Create with AI </Button>
            <Button  onClick={() => navigate("/invoices/new")} Icon={Plus}>
              Create Invoice
            </Button>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-lg bg-red-50 border border-red-200">
            <div className="flex items-start">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 mr-3" />
              <div className="flex-1">
                <p className="text-sm font-medium text-red-800 mb-1">Error</p>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}
        <div className="bg-white border border-slate-300 shadow-md rounded-lg">
          <div className="p-4 sm:p-6 border border-slate-200">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="w-5 h-5 text-slate-400" />
                </div>
                <input type="text" 
                placeholder="search by invoice or client..."
                className="w-full h-10 pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-900"
                value={searchTerm}
                onChange={(e)=>setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex-shrink-0">
                <select
                  className="w-full h-10 pr-4 pl-10 py-2 border bg-white text-sm border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-900"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All</option>
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                  <option value="unpaid">Unpaid</option>
                </select>
              </div>
            </div>
          </div>
          {filterInvoices.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="h-16 w-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <FileText className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-medium text-slate-900 mb-2">No Invoices found</h3>
              <p className="text-slate-500 mb-6 max-w-md ">Your search or filter search does not match any invoices.Try adjusting your search</p>
              {invoices.length === 0 && (
                <Button onClick={() => navigate("/invoices/new")} Icon={Plus}>
                  Create Invoice
                </Button>
              )}
            </div>
          ):(
            <div className="w-[90vw] md:w-auto overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-300">
                <thead className="bg-slate-50">
                  <tr>
                    <th  className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Invoice # </th>
                    <th  className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Client</th>
                    <th  className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Amount</th>
                    <th  className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Due Date</th>
                    <th  className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                    <th  className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-whitw divide-y divide-slate-300">
                  {filterInvoices.map((invoice) => (
                    <tr key={invoice._id} className="hover:bg-slate-50">
                      <td onClick={()=>navigate(`/invoices/${invoice._id}`)} className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 cursor-pointer">{invoice.invoiceNo}</td> 
                      <td onClick={()=>navigate(`/invoices/${invoice._id}`)} className="px-6 py-4 whitespace-nowrap text-sm  text-slate-600 cursor-pointer">{invoice.billTo.clientName}</td> 
                      <td onClick={()=>navigate(`/invoices/${invoice._id}`)} className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 cursor-pointer">${invoice.total.toLocaleString()}</td> 
                      <td onClick={()=>navigate(`/invoices/${invoice._id}`)} className="px-6 py-4 whitespace-nowrap text-sm  text-slate-600 cursor-pointer">{moment(invoice.dueDate).format("MMM DD, YYYY")}</td> 
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium leading-4 ${invoice.status === "paid" ? 
                          "bg-emerald-100 text-emerald-800" : 
                          invoice.status === "pending" ? 
                          "bg-amber-100 text-amber-800" :
                          "bg-rose-100 text-rose-800"
                        }`}>{invoice.status}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-2" onClick={(e)=>e.stopPropagation()}>
                          <Button size="small" variant="secondary"
                            onClick={()=>handleStatusChange(invoice)}
                            isLoading={statusChangeLoading === invoice._id}
                          >
                           {invoice.status === "paid" ? "Mark Unpaid" : "Mark Paid" } 
                          </Button>
                          <Button size="small" variant="ghost"
                            onClick={()=>navigate(`/invoices/${invoice._id}`)}
                            className="w-4 h-4 cursor-pointer"
                          ><Edit className="w-4 h-4" /></Button>
                          <Button size="small" variant="ghost"
                            onClick={()=>handleDelete(invoice._id)}
                            className="w-4 h-4 cursor-pointer"
                          ><Trash2 className="w-4 h-4 text-red-500" /></Button>
                          {invoice.status !== "paid" && (
                            <Button size="small" variant="ghost" onClick={()=>handleOpenReminderModal(invoice._id)}><Mail className="w-4 h-4 text-indigo-500 " /></Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
    </div>
  )
}

export default Allinvoices