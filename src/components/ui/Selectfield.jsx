
const Selectfield = ({label,name,options,...props}) => {
  return (
    <div>
        <label htmlFor={name} 
            name={name}
            className="block text-sm font-medium text-slate-700 mb-2"
            >{label}</label>
         <select 
            id={name}
            name={name}
            className="w-full h-10 pr-3 py-2 border border-slate-200 rounded-lg bg-white text-slate-900  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-3"
            {...props}
         >
            {options.map(opt=>(
                <option key={opt.value || opt} value={opt.value || opt}>{opt.label || opt}</option>
            ))}
         </select>
    </div>
  )
}

export default Selectfield