import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import logo from '../assets/Img/primary_logo.svg';

const AuthLayout = () => {
    console.log("Auth layout mounted");
    const [loc, setLoc] = useState(window.location.pathname);
    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <div className="flex h-screen w-full">
                <div className={`hidden md:flex w-3/6 justify-center items-center p-8 bg-[#12344D] ${loc === '/sign-up' ? 'main-right-side' : 'main-left-side'}`}>
                    <img
                        src={logo}
                        alt="Primary Logo"
                        className="w-3/6 max-w-lg h-auto object-contain"
                    />
                </div>
                <Outlet />
            </div>
        </div>
    );
};

export default AuthLayout;
