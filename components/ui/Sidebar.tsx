"use client"
import { PageType } from "@/utils/types";
import { AiOutlineHome } from "react-icons/ai";
import { IoWalletOutline } from "react-icons/io5";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { IoHelpCircleOutline } from "react-icons/io5";
import { MdLogout } from "react-icons/md";
import { useRouter, usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

interface SidebarProps {
    setPage: React.Dispatch<React.SetStateAction<PageType>>;
    page: PageType;
}

export const Sidebar = ({ setPage, page }: SidebarProps) => {
    const router = useRouter();
    const pathname = usePathname();
    const [activeIndex, setActiveIndex] = useState(0);
    const [bottomActiveIndex, setBottomActiveIndex] = useState(-1);

    const menuItems = [
        {
            id: "Home" as PageType,
            icon: AiOutlineHome,
            route: "/user/home"
        },
        {
            id: "Wallet" as PageType,
            icon: IoWalletOutline,
            route: "/user/wallet"
        },
        {
            id: "My Reports" as PageType,
            icon: HiOutlineDocumentReport,
            route: "/user/reports"
        }
    ];

    const bottomItems = [
        {
            id: "Help" as PageType,
            icon: IoHelpCircleOutline,
            route: "/user/help",
            size: 28
        }
    ];

    const handleNavigation = (route: string, pageId: PageType) => {
        if (setPage) {
            setPage(pageId);
        }
        router.push(route);
    };

    const isActive = (route: string, pageId: PageType) => {
        if (pathname === route) return true;
        if (page === pageId) return true;
        return false;
    };

    useEffect(() => {
        const currentIndex = menuItems.findIndex(item => isActive(item.route, item.id));
        if (currentIndex !== -1) {
            setActiveIndex(currentIndex);
            setBottomActiveIndex(-1);
        } else {
            const bottomIndex = bottomItems.findIndex(item => isActive(item.route, item.id));
            if (bottomIndex !== -1) {
                setBottomActiveIndex(bottomIndex);
            }
        }
    }, [page, pathname]);

    return (
        <div className="bg-white w-16 h-full flex flex-col items-center py-4">
            <div className="flex flex-col gap-2 relative">
                <div
                    className="absolute w-10 h-10 bg-black rounded-lg shadow-lg shadow-black/20 transition-all duration-500 ease-out z-0"
                    style={{
                        transform: `translateY(${activeIndex * 48}px)`,
                        opacity: menuItems.some(item => isActive(item.route, item.id)) ? 1 : 0
                    }}
                />

                {menuItems.map((item) => {
                    const IconComponent = item.icon;
                    const active = isActive(item.route, item.id);

                    return (
                        <button
                            key={item.id}
                            onClick={() => handleNavigation(item.route, item.id)}
                            className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ease-in-out relative z-10"
                        >
                            <IconComponent
                                size={24}
                                className={`transition-all duration-300 ease-in-out ${
                                    active ? 'text-white' : 'text-black'
                                }`}
                            />
                        </button>
                    );
                })}
            </div>

            <div className="flex-1"></div>

            <div className="flex flex-col gap-2 relative">
                <div
                    className="absolute w-10 h-10 bg-black rounded-lg shadow-lg shadow-black/20 transition-all duration-500 ease-out z-0"
                    style={{
                        transform: `translateY(${bottomActiveIndex * 48}px)`,
                        opacity: bottomActiveIndex !== -1 ? 1 : 0
                    }}
                />

                {bottomItems.map((item) => {
                    const IconComponent = item.icon;
                    const active = isActive(item.route, item.id);

                    return (
                        <button
                            key={item.id}
                            onClick={() => handleNavigation(item.route, item.id)}
                            className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-100 ease-in-out relative z-10"
                        >
                            <IconComponent
                                size={item.size || 24}
                                className={`transition-all duration-300 ease-in-out ${
                                    active ? 'text-white' : 'text-black'
                                }`}
                            />
                        </button>
                    );
                })}

                <button className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ease-in-out transform hover:scale-105 active:scale-95 relative z-10 text-red-500 hover:bg-red-50 hover:text-red-600">
                    <MdLogout
                        size={24}
                        className="transition-colors duration-300 ease-in-out"
                    />
                </button>
            </div>
        </div>
    );
};
