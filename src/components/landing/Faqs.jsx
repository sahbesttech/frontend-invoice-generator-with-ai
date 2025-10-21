import { useState } from "react"
import { FAQs } from "../../utils/data"
import { ChevronDown } from "lucide-react"

const Faqs = () => {
    const [openIndex,setOpenIndex] = useState(null)

    const handleClick = (index)=>{
        setOpenIndex(openIndex === index ? null : index)
    }

    const FaqItem = ({isOpen,onClick,faq})=>(
        <div className="border border-gray-200 rounded-xl overflow-hidden ">
            <button onClick={onClick}
            className="w-full flex items-center justify-between p-6 bg-white hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
            >
                <span className="text-lg font-medium text-gray-900 pr-4 text-left">{faq.Question}</span>
                <ChevronDown 
                className={`w-6 h-6 text-gray-400 transition-transform duration-300 ${isOpen ? "transform rotate-180" : "" }`}
                />

            </button>
                {isOpen && 
                <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                    {faq.Answer}
                </div>
                }
        </div>
    )

  return (
    <section id="#faqs" className="py-20 lg:p-28 bg-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl text-gray-900 mb-4 font-extrabold ">Frequently Asked Questions</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">Everything you need to know about the products and billings</p>
            </div>
            <div className="space-y-4">
             {
                 FAQs.map((faq,index)=>(
                     <FaqItem
                     key={index}
                     faq={faq}
                     isOpen={openIndex === index}
                     onClick = {()=>handleClick(index)}
                     />
                ))
             }
            </div>
        </div>
    </section>
  )
}

export default Faqs