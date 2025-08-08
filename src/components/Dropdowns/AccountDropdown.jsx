// components/AccountDropdown.jsx
import React from 'react';

const AccountDropdown = ({ onProfileClick, onSignOutClick }) => {
  return (
    // <div className="relative bg-white text-gray-800 rounded-lg p-2 shadow-lg w-32">
    //   <div className="absolute left-[-6px] bottom-3 w-3 h-3 bg-white rotate-45 shadow-sm rounded-sm pointer-events-none z-0" />
    //   <div className="z-10 relative flex flex-col gap-1">
    //     {/* <button
    //       onClick={onProfileClick}
    //       className="hover:bg-gray-100 px-4 py-1 rounded-md text-sm text-left w-full"
    //     >
    //       Profile
    //     </button> */}
    //     <button
    //       onClick={onSignOutClick}
    //       className="hover:bg-gray-100 px-4 py-1 rounded-md text-sm text-left w-full text-red-500"
    //     >
    //       Sign Out
    //     </button>
    //   </div>
    // </div>
    <div className="absolute left-full -top-1/2 -translate-y-1/2 z-50">
      <div className="relative bg-[#12344D] text-[#ffffffe6] text-[14px] p-3 rounded-md whitespace-nowrap shadow-md">
          <div
            className="px-4 pb-1 text-[14px] text-left w-full border-b-[1px] border-b-black"
          >
            Profile Settings
          </div>
        <div className="z-10 relative flex flex-col gap-1 pt-1">
          <button
            onClick={onProfileClick}
            className="hover:hover:bg-[#345C7C] px-4 py-1 rounded-md text-[14px] text-left w-full"
          >
            View Profile
          </button>
          <button
            onClick={onSignOutClick}
            className="hover:bg-[#345C7C] px-4 py-1 rounded-md text-[14px] text-left w-full text-red-500"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>

  );
};


export default AccountDropdown;
