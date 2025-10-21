import React, { useEffect, useState } from 'react'
import axiosInstance from '../../utils/axiosInstance'
import { API_PATHS } from '../../utils/apiPaths'
import { Lightbulb } from 'lucide-react'

const AllInsights = () => {
    const [insights,setInsights] = useState([])
    const [loading,setLoading] = useState(true)

    useEffect(()=>{
        const fetchInsights =async ()=>{
            try {
                const response = await axiosInstance.get(API_PATHS.AI.GENERATE_SUMMARY)
                const insights = response.data.insights || []
                setInsights(insights)
                setLoading(false)
            } catch (error) {
                console.log("Fail to get AI insight",error)
                setInsights([])
            }finally{
                setLoading(false)
            }
        }   
        fetchInsights()
    },[])

  return (
    <div className='bg-white rounded-xl p-4 border border-slate-200 shadow-md shadow-gray-200'>
        <div className="flex items-center mb-4">
            <Lightbulb className='h-6 w-6 mr-3 text-yellow-500' />
            <h3 className="text-lg font-semibold text-slate-900">All Insights</h3>
        </div>
        {loading ?
        <div className='space-y-3 animate-pulse'>
            <div className="h-4 bg-slate-200 rounded w-3/4"></div>
            <div className="h-4 bg-slate-200 rounded w-5/6"></div>
            <div className="h-4 bg-slate-200 rounded w-1/2"></div>
        </div> :
        <ul className='space-y-3 list-disc list-inside text-slate-600 ml-3'>
            {insights.map((insight,index)=>(
                <li key={index} className='text-sm'>
                    {insight}
                </li>
            ))}
        </ul>
        }
    </div>
  )
}

export default AllInsights