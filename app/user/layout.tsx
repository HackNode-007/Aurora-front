"use client"

import {Navbar} from "@/components/ui/Navbar";
import React, {useState} from "react";
import {Sidebar} from "@/components/ui/Sidebar";
import {PageType} from "@/utils/types";
import {ReportPanel} from "@/components/ReportPanel";

export default function UserLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    const [page, setPage] = useState<PageType>("Home");
    const [openedPopup, setOpenedPopup] = useState<null | "report" | "notifications" | "profile">(null);

    const hasActivePopup = openedPopup !== null;

    return (
        <div className="h-screen w-full bg-white flex flex-col relative">
            <Navbar
                page={page}
                openedPopup={openedPopup}
                setOpenedPopup={setOpenedPopup}
            />

            <div className="flex flex-1 relative min-h-0">
                <div className={`transition-all duration-300 ${hasActivePopup ? 'blur-xs' : ''}`}>
                    <Sidebar setPage={setPage} page={page}/>
                </div>

                <div className={`flex-1 rounded-tl-xl bg-[#EBEBEB] transition-all duration-300 ${
                    hasActivePopup ? 'blur-xs' : ''
                }`}>
                    {children}
                </div>

                <ReportPanel
                    isOpen={openedPopup === "report"}
                    onClose={() => setOpenedPopup(null)}
                />
            </div>

            {hasActivePopup && (
                <div
                    className="fixed inset-0 bg-blue bg-opacity-20 z-30 transition-opacity duration-300"
                    onClick={() => setOpenedPopup(null)}
                />
            )}
        </div>
    );
}
