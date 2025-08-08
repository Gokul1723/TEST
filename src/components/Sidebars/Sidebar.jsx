import React, { useState } from 'react'
import FormatListBulletedRoundedIcon from '@mui/icons-material/FormatListBulletedRounded';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import HelpIcon from '@mui/icons-material/Help';
import { useNavigate } from 'react-router-dom';
import logo from '../../assets/Img/primary_logo.svg';
import AccountDropdown from '../Dropdowns/AccountDropdown';
import { message, Tooltip } from "antd";
import { HiUserGroup } from "react-icons/hi2";
import { MdSpaceDashboard } from "react-icons/md";
import SidebarTooltip from "../Tooltips/SidebarTooltip"
import { RightOutlined } from '@ant-design/icons';
import { FaAngleRight } from "react-icons/fa6";
import { useCurrentPageContext } from "../../contexts/currentPageContext"
function Sidebar() {

    const navigate = useNavigate();
    const [messageApi, messageLoadDisplay] = message.useMessage();
    const [activeKey, setActiveKey] = useState(
        window.location.pathname === '/dashboard' ? 1 : 2
    );
    const [isExpanded, setIsExpanded] = useState(false);
    const [hoveredItem, setHoveredItem] = useState(null);
    const [isHoveringIcon, setIsHoveringIcon] = useState(false);
    const [isHoveringDropdown, setIsHoveringDropdown] = useState(false);

    const { currentPage, setCurrentPage } = useCurrentPageContext();


    const handleLogoClick = () => {
        navigate(`/dashboard`);
        setCurrentPage('dashboard');
    };

    const handleListClick = (key) => {
        setActiveKey(key);
        if (key === 1) {
            navigate(`/dashboard`);
            setCurrentPage('dashboard');
        } else if (key === 2) {
            navigate(`/customer-details`);
            setCurrentPage('customer-details');
        }
    };

    const handleHelpClick = () => {
        console.log('HELP CLICKED');
    };

    const showDropdown = isHoveringIcon || isHoveringDropdown;

    const handleProfileClick = () => {
        console.log('PROFILE CLICKED');
    };

    const handleSignOutClick = () => {
        messageApi.open({
            key: 'signupLoading',
            type: 'loading',
            content: 'Signing out...',
            duration: 0,
        });
        setTimeout(() => {
            messageApi.destroy();
            localStorage.clear();
            sessionStorage.clear();
            // setUser({});
            // setUserAuthenticated(false);
            // navigate('/sign-in');
        }, 2000);

        console.log('User signed out');
    };

    return (
        <div className={`pb-5 h-full shadow-[6px_0_12px_rgba(0,0,0,0.25)] relative ${isExpanded ? 'w-40' : 'w-fit'}`}>
            {messageLoadDisplay}
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className={`absolute z-50 top-[47px] transform
                            bg-white border border-gray-300 rounded-full shadow-md
                            flex items-center justify-center transition-[width] duration-300 overflow-hidden group
                             w-5 h-5 hover:w-8 hover:bg-[#2e66d0] hover:border-none  ${!isExpanded ? 'left-[41px]' : 'right-[-10px]'} text-[#12344D] hover:text-[white]`}
                title={isExpanded ? 'Collapse' : 'Expand'}
            >
                <FaAngleRight
                    className={`w-[14px] h-[14px] transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                />
            </button>

            <div className='flex flex-col justify-between h-full px-1'>
                <div className='flex flex-col gap-5 items-center mt-3'>
                    <button onClick={() => { setHoveredItem(null); handleListClick(1); }}>
                        <div className='flex items-center gap-2 p-1'>
                            <img
                                src={isExpanded ? logo : 'https://jetzerp.s3.us-east-1.amazonaws.com/images/favicon.ico'}
                                width={isExpanded ? 90 : 35}
                                height={isExpanded ? 90 : 35}
                            />

                        </div>
                    </button>

                    <div key={1} onMouseEnter={() => setHoveredItem(1)} onMouseLeave={() => setHoveredItem(null)} className="relative flex items-center">
                        <button onClick={() => { setHoveredItem(null); handleListClick(1); }} className={`flex gap-1 ${isExpanded && 'w-[149px]'} p-2 rounded-md ${activeKey === 1 ? 'bg-[#ffffffe6]' : 'hover:bg-[#ffffffe6]/20 hover:transition'}`}>
                            <MdSpaceDashboard
                                className={`text-[22px] ${activeKey === 1 ? 'text-[#12344D]' : 'text-[#ffffffe6]'}`}
                            />
                            {isExpanded && (<span className={`text-left text-[14px] ${activeKey === 1 ? 'text-[#12344D]' : 'text-[#ffffffe6]'}`}>Dashboard</span>)}
                        </button>
                        {!isExpanded && <SidebarTooltip label={'Dashboard'} isVisible={hoveredItem === 1} />}
                    </div>

                    <div onMouseEnter={() => setHoveredItem(2)} onMouseLeave={() => setHoveredItem(null)} className="relative flex items-center">
                        <button onClick={() => { setHoveredItem(null); handleListClick(2); }} className={`flex gap-1 ${isExpanded && 'w-[149px]'} p-2 rounded-md ${activeKey === 2 ? 'bg-[#ffffffe6]' : 'hover:bg-[#ffffffe6]/20 hover:transition'}`}>
                            <HiUserGroup
                                className={`text-[22px] ${activeKey === 2 ? 'text-[#12344D]' : 'text-[#ffffffe6]'}`}
                            />
                            {isExpanded && (<span className={`text-left text-[14px] ${activeKey === 2 ? 'text-[#12344D]' : 'text-[#ffffffe6]'}`}>Client Details</span>)}
                        </button>
                        {!isExpanded && <SidebarTooltip label={'Customer Details'} isVisible={hoveredItem === 2} />}
                    </div>

                </div>
                <div className='flex flex-col gap-2 items-center'>

                    <div className="relative">
                        {/* Icon Hover Zone */}
                        <div
                            onMouseEnter={() => setIsHoveringIcon(true)}
                            onMouseLeave={() => {
                                // Only hide if not entering dropdown
                                setTimeout(() => {
                                    setIsHoveringIcon(false);
                                }, 100); // slight delay to allow transfer to dropdown rgb(52, 92, 124)
                            }}
                        >
                            <div onMouseEnter={() => setHoveredItem(3)} onMouseLeave={() => setHoveredItem(null)} className="relative flex items-center">
                                <button onClick={() => { setHoveredItem(null)}} className={`flex gap-1 ${isExpanded && 'w-[149px]'} p-2 rounded-md ${activeKey === 3 ? 'bg-[#ffffffe6]' : 'hover:bg-[#ffffffe6]/20 transition'}`}>
                                    <AccountCircleIcon
                                        className={`text-[22px] ${activeKey === 3 ? 'text-[#12344D]' : 'text-[#ffffffe6]'}`}
                                    />
                                    {isExpanded && (<span className={`text-left text-[14px] ${activeKey === 3 ? 'text-[#12344D]' : 'text-[#ffffffe6]'}`}>Profile</span>)}
                                </button>
                                {/* {!isExpanded && <SidebarTooltip label={'Profile'} isVisible={hoveredItem === 3} />} */}
                            </div>
                        </div>

                        {/* Dropdown Hover Zone */}
                        {showDropdown && (
                            <div
                                onMouseEnter={() => setIsHoveringDropdown(true)}
                                onMouseLeave={() => setIsHoveringDropdown(false)}
                                // className="absolute left-full bottom-1 ml-2 z-50"
                            >
                                <AccountDropdown
                                    onProfileClick={handleProfileClick}
                                    onSignOutClick={handleSignOutClick}
                                />
                            </div>
                        )}
                    </div>
                    {/* <button onClick={handleHelpClick} title='Help and assistance' className='hover:bg-white/10 p-1 rounded-md transition'>
            <HelpIcon
              className='text-white'
              fontSize='medium'
            />
          </button> */}
                </div>
            </div>
        </div >
    )
}

export default Sidebar;
