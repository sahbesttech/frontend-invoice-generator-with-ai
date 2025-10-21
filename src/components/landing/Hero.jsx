import { Link } from 'react-router-dom'
import heroImg from '../../assets/invoice.png'
import { useAuth } from '../../context/AuthContext'
const Hero = () => {
    const { isAuthenticated } = useAuth()
  return (
    <section className='relative bg-[#fbfbfb] overflow-hidden'>
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:64px_64px]" ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
            <div className="text-center max-w-4xl mx-auto">
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-indigo-950 leading-tight">AI power Invoicing, made effortless</h1>
                <p className="text-base sm:text-xl text-gray-700 mb-8 leading-relaxed max-w-3xl mx-auto">Let out AI create Invoices from simple text, generate payment reminder and provide smart insight to help you manage your finaces effortlessly</p>
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                    {isAuthenticated ? 
                    <Link to="/dashboard"
                        className='bg-gradient-to-r from-indigo-950 to-indigo-900 text-white px-8 py-4 rounded-xl font-bold text-base sm:text-lg transition-all duration-200 hover:scale-105 hover:shadow-2xl transform '
                        >Go to dashboard</Link> : 
                    <Link to="/register"
                    className='bg-gradient-to-r from-indigo-950 to-indigo-800 text-white px-8 py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-indigo-900 transition-all duration-200 hover:scale-105 hover:shadow-2xl transform'
                    >Get started for free</Link>
                }
                <a href="#features"
                className='border-2 border-black text-black px-8 py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-black hover:text-white transition-all duration-300 hover:scale-105'
                >Learn more</a>
                </div>
            </div>
            <div className="mt-12 max-w-5xl mask-auto mx-auto">
                <img src={heroImg} alt="invoice app screenshot"
                className='rounded-2xl shadow-2xl shadow-gray-300 border-4 border-gray-200/20 w-full max-w-full h-[80vh] object-cover mx-auto'
                />
            </div>
        </div>
    </section>
  )
}

export default Hero