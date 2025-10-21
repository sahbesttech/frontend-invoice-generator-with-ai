import React from 'react'
import { TESTIMONIALS } from '../../utils/data'
import { Quote } from 'lucide-react'

const Testimonials = () => {
  return (
    <section id='#testimonials' 
    className='py-20 lg:py-20 bg-white '
    >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 text-gray-900">What our customers say</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">We are trusted by thousands of small businesses</p>
            </div>
            <div className="grid grid-cols-1 smg:grid-cols-2 lg:grid-cols-3 gap-4">
                {
                    TESTIMONIALS.map((testimony,index)=>(
                        <div
                         className="bg-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 relative"
                         key={index}
                         >
                            <div className="absolute -top-4 left-8 w-8 h-8 bg-gradient-to-br from-indigo-950 to to-indigo-700 rounded-full flex items-center justify-center text-white">
                                <Quote className='w-5 h-5' />
                            </div>
                            <p className="text-lg mb-6 text-gray-700 leading-relaxed italic">{testimony.Quote}</p>
                            <div className="flex items-center space-x-4">
                                <img src={testimony.avatar} alt={testimony.Author}
                                className='w-12 h-12 rounded-full object-cover border-2 border-gray-200'
                                />
                                <div className="flex-1">
                                    <p className="font-semibold text-gray-900">{testimony.Author}</p>
                                    <p className="text-gray-500 text-sm">{testimony.Title}</p>
                                </div>
                            </div>
                         </div>
                    ))
                }
            </div>
        </div>
    </section>
  )
}

export default Testimonials