import { DollarSign, FileText, Loader2, Plus } from "lucide-react"
import moment from "moment"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axiosInstance from "../../utils/axiosInstance"
import { API_PATHS } from "../../utils/apiPaths"
import Button from "../../components/ui/Button"
import AllInsights from "../../components/landing/AllInsights"

const Dashboard = () => {
  const [stat,setStat] = useState({
    totalInvoices:0,
    totalPaid:0,
    totalUnpaid:0
  })

  const [recentInvoices,setRecentInvoives]= useState([])
  const [loading,setLoading]= useState(true)
  const navigate = useNavigate()

  useEffect(()=>{
    const fetchDashboardData =async ()=>{
      try {
        const response = await axiosInstance.get(API_PATHS.INVOICE.GET_ALL_INVOICE)
        const invoices = response.data
        // console.log("invoices data",invoices);
        const totalInvoices = invoices.length
        const totalPaid = invoices
          .filter(inv => inv.status === "paid")
          .reduce((acc, inv) => acc + inv.total, 0)

        const totalUnpaid = invoices
          .filter(inv => inv.status !== "paid")
          .reduce((acc, inv) => acc + inv.total, 0)

        setStat({totalInvoices,totalPaid,totalUnpaid})

        setRecentInvoives(
          invoices
          .sort((a,b)=> new Date(b.invoiceDate) - new Date(a.invoiceDate))
          .slice(0,5)
        )

      } catch (error) {
        console.error("fail to fetch dashboard data",error)
      }finally{
        setLoading(false)
      }
    }

    fetchDashboardData()
  },[])

  const statDatas = [
    {
      icon:FileText,
      label:"Total Invoices",
      value:stat.totalInvoices,
      color:"indigo"
    },
    {
      icon:DollarSign,
      label:"Total Paid",
      value:`${stat.totalPaid.toLocaleString()}`,
      color:"emerald"
    },
    {
      icon:DollarSign,
      label:"Total Unpaid",
      value:`${stat.totalUnpaid.toLocaleString()}`,
      color:"red"
    },
  ]

  const colorClasses = {
    indigo:{bg:"bg-indigo-100",text:"text-indigo-600"},
    emerald:{bg:"bg-emerald-100",text:"text-emerald-600"},
    red:{bg:"bg-red-100",text:"text-red-600"}
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    )
  }
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">Dashboard</h2>
        <p className="text-sm text-slate-600 mt-1">
          A quice overview of your business finances
        </p>
      </div>

      {/* stat cards  */}
      <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statDatas.map((stat, index) => (
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-lg shadow-gray-300" key={index}>
            <div className="flex items-center">
              <div className={`flex-shrink-0 w-12 h-12 ${colorClasses[stat.color].bg} rounded-lg flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${colorClasses[stat.color].text}`} />
              </div>
              <div className="ml-4 min-w-0 ">
                <div className="text-sm text-slate-500 font-medium truncate">
                  {stat.label}
                </div>
                <div className="text-2xl font-bold text-slate-900 break-words">
                  {stat.value}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI insight cards  */}
      <AllInsights />
      {/* recent invoices  */}
      <div className="w-full bg-white border border-slate-200 rounded-xl p-6 shadow-lg shadow-gray-300 overflow-hidden">
        <div className="px-4 sm:px-6 py-4 flex items-center justify-between border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Recent Invoices</h3>
          <Button variant="ghost" onClick={() => navigate("/invoices")}>
            View all
          </Button>
        </div>
        {recentInvoices.length > 0 ? (
          <div className="w-[90vw] md:w-auto overflow-x-auto">
            <table className="w-full min-w-[600px] divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium text-slate-900 uppercase tracking-wider">Client</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-slate-900 uppercase tracking-wider">Invoice No</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-slate-900 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-slate-900 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-slate-900 uppercase tracking-wider">Due Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {recentInvoices.map((invoice) => (
                  <tr
                    key={invoice._id}
                    className="cursor-pointer hover:bg-gray-100"
                    onClick={() => navigate(`/invoices/${invoice._id}`)}
                  >
                    <td className="py-6 px-4 whitespace-nowrap text-sm font-medium text-slate-900">
                      {invoice.billTo.clientName}
                    </td>
                    <td className="py-6 px-4 whitespace-nowrap text-sm text-slate-500">
                      #{invoice.invoiceNo}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-sm text-slate-800 font-medium">
                      ${invoice.total.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${invoice.status === "paid" ? "bg-emerald-100 text-emerald-800" :invoice.status === "unpaid" ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-800"}`}>{invoice.status}</span>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-slate-500 font-medium">
                      {moment(invoice.dueDate).format("DD MMM, YYYY")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ):(
          <div className="flex flex-col justify-center items-center py-12">
            <div className="w-12 h-12 bg-slate-100 flex  justify-center items-center rounded-full mb-4">
              <FileText className="w-8 h-8 text-slate-400"/>
            </div>
            <h3 className="text-lg font-medium text-slate-900 mb-2">
              No invoices Yet
            </h3>
            <p className="text-slate-500 mb-6 max-w-md">
              You have not created any invoices yet. Click the button below to create your first invoice.
            </p>
            <Button onClick={()=>navigate("/invoices/new")} Icon={Plus}>Create Invoice</Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard