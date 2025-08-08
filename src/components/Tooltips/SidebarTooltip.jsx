import React from 'react';

const SidebarTooltip = ({ label, isVisible }) => {
    return (
        isVisible && (
            <div className="absolute left-full top-1/2 -translate-y-1/2 z-50">
                <div className="relative bg-[#12344D] text-[#ffffffe6] text-[12px] px-3 py-1 rounded-md whitespace-nowrap shadow-md">
                    {/* Arrow (like AntD) */}
                    {/* <div className="absolute left-[-6px] top-1/2 -translate-y-1/2 w-0 h-0 border-y-8 border-y-transparent border-r-8 border-r-[#333]" /> */}
                    {label}
                </div>
            </div>
        )
    );
};

export default SidebarTooltip;