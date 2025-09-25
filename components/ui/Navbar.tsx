"use client"
import {PageType, PopupType} from "@/utils/types";
import {useRouter} from "next/navigation";
import { HelpCircle, Bell, User} from "lucide-react";
import {useRef, useEffect} from "react";

interface NavbarProps {
    page: PageType;
    openedPopup: PopupType;
    setOpenedPopup: (popup: PopupType) => void;
}

export const Navbar = ({page, openedPopup, setOpenedPopup}:NavbarProps) => {
    const router = useRouter();
    const notificationsRef = useRef<HTMLDivElement>(null);
    const profileRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;

            if (openedPopup === "notifications" && notificationsRef.current && !notificationsRef.current.contains(target)) {
                setOpenedPopup(null);
            }

            if (openedPopup === "profile" && profileRef.current && !profileRef.current.contains(target)) {
                setOpenedPopup(null);
            }
        };

        if (openedPopup === "notifications" || openedPopup === "profile") {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [openedPopup, setOpenedPopup]);

    const handleReportClick = () => {
        setOpenedPopup(openedPopup === "report" ? null : "report");
    };

    const handleNotificationClick = () => {
        setOpenedPopup(openedPopup === "notifications" ? null : "notifications");
    };

    const handleProfileClick = () => {
        setOpenedPopup(openedPopup === "profile" ? null : "profile");
    };

    return(
        <div className="w-full h-[78px] bg-white flex items-center px-4 justify-between relative z-50">
            <div className="flex gap-3 items-center">
                <div
                    className="w-11 h-11 rounded-lg bg-gradient-to-b from-[#2B7FFF] to-[#0051CC] flex items-center justify-center cursor-pointer shadow-sm"
                    onClick={() => router.push("/user/home")}
                >
                   A
                </div>
                <div className="bg-[#EBEBEB] py-2 px-6 font-medium text-black rounded-md text-xl flex items-center">
                    {page}
                </div>
            </div>

            <div className="flex items-center gap-0">
                <button
                    className={`w-[102px] h-[34px] border border-[#241D1D] rounded-md flex items-center justify-center text-[#282828] font-medium text-xl transition-colors ${
                        openedPopup === "report" ? "bg-gray-100" : "hover:bg-gray-50"
                    }`}
                    onClick={handleReportClick}
                >
                    Report
                </button>

                <div className="w-px h-8 bg-[#C4C4C4] mx-3"></div>

                <div className="flex items-center gap-2">
                    <div className="relative" ref={notificationsRef}>
                        <button
                            className={`w-[34px] h-[34px] border border-[#C4C4C4] rounded-md flex items-center justify-center transition-colors relative ${
                                openedPopup === "notifications" ? "bg-gray-100" : "hover:bg-gray-50"
                            }`}
                            onClick={handleNotificationClick}
                        >
                            <Bell size={18} className="text-black" />
                            <div className="absolute -top-1 -right-1 w-[9px] h-[9px] bg-[#2B7FFF] rounded-full"></div>
                        </button>

                        {openedPopup === "notifications" && (
                            <div className="absolute top-full right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50">

                                Notification panel
                            </div>
                        )}
                    </div>

                    <div className="relative" ref={profileRef}>
                        <button
                            className={`w-[34px] h-[34px] border border-[#C4C4C4] rounded-md flex items-center justify-center transition-colors ${
                                openedPopup === "profile" ? "bg-gray-100" : "hover:bg-gray-50"
                            }`}
                            onClick={handleProfileClick}
                        >
                            <User size={18} className="text-black" />
                        </button>

                        {openedPopup === "profile" && (
                            <div className="absolute top-full right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                                Profile
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
