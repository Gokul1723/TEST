import React, { useEffect, useState } from 'react'
import { useCurrentPageContext } from "../../contexts/currentPageContext"
import { useLocation, useNavigate } from 'react-router-dom';
import { FaGreaterThan } from "react-icons/fa";
import { IoIosArrowForward } from 'react-icons/io';

function Header() {
    const navigate = useNavigate();
    // const { currentPage, setCurrentPage } = useCurrentPageContext();
    const [title, setTitle] = useState();
    const location = useLocation();
    const locationData = {
        'My Dashboard': '/dashboard',
        'Customer Details': '/customer-details',
    }

    const navigator = (name) => {
        navigate(`${locationData[name]}`);
    }

    useEffect(() => {
        if (location.pathname === '/dashboard') {
            setTitle(['My Dashboard']);
        } else if (location.pathname === '/customer-details') {
            setTitle(['Customer Details']);
        } else {
            setTitle([]);
        }
    }, [location.pathname])

    return (
        <div className="p-4 bg-[#fff]">
            <nav className="text-gray-500 mb-0" aria-label="Breadcrumb">
                <ol className="list-reset flex items-center space-x-2">
                    {title.map((name, index) => (
                        <li key={index} className="flex items-center space-x-2">
                            <span
                                className={`text-[15px] cursor-pointer ${index === title.length - 1
                                    ? "text-[#19496c] font-semibold"
                                    : "text-gray-400 hover:text-[#19496c] font-[500] transition-colors duration-200"
                                    }`}
                                onClick={() => {
                                    if (index !== title.length - 1) {
                                        navigator(name);
                                    }
                                }}
                            >
                                {name}
                            </span>
                            {index < title.length - 1 && (
                                <IoIosArrowForward className="text-gray-400 w-4 h-4" />
                            )}
                        </li>
                    ))}
                </ol>
            </nav>
        </div>

    )
}

export default Header;
