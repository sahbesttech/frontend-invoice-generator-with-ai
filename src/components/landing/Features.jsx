import { ArrowRight, Section } from 'lucide-react'
import {FEATURES} from '../../utils/data'
const Features = () => {
  return (
    <section id='#features' className='py-20 lg:py-28 bg-gray-100'
    >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Powerful features to run your business</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">Everything you need to manage your invoices and get paid</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {
                    FEATURES.map((feature,index)=>(
                        <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:translate-y-1 border border-gray-100 cursor-pointer"  
                        key={index}
                        >
                            <div className="h-16 w-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-6">
                                <feature.icon
                             className='w-8 h-8 text-indigo-800'
                             />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                            <a href="#" 
                            className='inline-flex items-center text-indigo-900 font-medium mt-4 hover:text-black transition-colors duration-200'
                            >Learn more <ArrowRight className='w-4 h-4 ml-2'/>
                            </a>
                        </div>
                    ))
                }
            </div>
        </div>
    </section>
  )
}

export default Features