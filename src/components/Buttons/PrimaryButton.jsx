import React from 'react'

function PrimaryButton({ children, onClick, title, className='' }) {
  const basePadding = !className.includes("py-") && !className.includes("px-") ? "py-2 px-4" : "";
  return (
    <button
      className={`bg-[#4397d3]  hover:bg-[#3476a5]  hover:cursor-pointer text-white font-semibold ${basePadding}  shadow-card hover:shadow-md transition-shadow
      flex justify-center items-center text-sm rounded disabled:bg-gray-50 disabled:text-gray-500 disabled:opacity-100 ${className}`}
      disabled={false}
      onClick={onClick}
      title={title}
    >
      {children}
    </button>
  )
}


export function SecondaryButton({ children, onClick, title, className='' }) {
  const basePadding = !className.includes("py-") && !className.includes("px-") ? "py-2 px-4" : "";
  return (
    <button
      className={`bg-transparent border border-[#4397d3] hover:cursor-pointer text-[#4397d3] font-semibold ${basePadding} hover:text-[#3476a5] hover:border-[#3476a5] hover:shadow-[0px 0px 2px 0px #4397d3]
      flex justify-center items-center text-sm rounded disabled:border-gray-50 disabled:text-gray-500 disabled:opacity-100 ${className}`}
      disabled={false}
      onClick={onClick}
      title={title}
    >
      {children}
    </button>
  )
}
export default PrimaryButton