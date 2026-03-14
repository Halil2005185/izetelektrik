import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

const links = [
    {
        to: "/admin/adminMain",
        label: "Dashboard",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
        ),
    },
    {
        to: "/admin/adminMain/ÜrünEkle",
        label: "Ürün Ekle",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
        ),
    },
    {
        to: "/admin/adminMain/TümÜrünleri",
        label: "Tüm Ürünler",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
        ),
    },
    {
        to: "/admin/adminMain/ÜrünleriYönet",
        label: "Ürünleri Yönet",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
        ),
    },
];

function AdminSidebar() {
    const location = useLocation();
    const [open, setOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);

    const renderLinks = (showLabel, onLinkClick) =>
        links.map((link) => {
            const isActive = location.pathname === link.to;
            return (
                <Link
                    key={link.to}
                    to={link.to}
                    title={!showLabel ? link.label : ""}
                    onClick={onLinkClick}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium ${
                        isActive
                            ? "bg-primary text-white shadow-card"
                            : "text-body hover:bg-bg hover:text-primary"
                    }`}
                >
                    <span className={isActive ? "text-white" : "text-muted"}>
                        {link.icon}
                    </span>
                    {showLabel && <span>{link.label}</span>}
                </Link>
            );
        });

    return (
        <>
            {/* ── Mobile hamburger button (shown below the site header) ── */}
            <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-card-border shadow-sm">
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <span className="font-display font-bold text-heading text-sm">Admin Panel</span>
                </div>
                <button
                    onClick={() => setOpen(true)}
                    className="p-2 rounded-lg text-muted hover:text-primary hover:bg-bg transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>

            {/* ── Mobile backdrop ── */}
            {open && (
                <div
                    className="md:hidden fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
                    onClick={() => setOpen(false)}
                />
            )}

            {/* ── Mobile drawer (slides from left) ── */}
            <div
                className={`md:hidden fixed top-0 left-0 h-full w-64 z-50 flex flex-col bg-white border-r border-card-border shadow-xl transition-transform duration-300 ${
                    open ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <div className="flex items-center justify-between px-4 py-5 border-b border-card-border">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <span className="font-display font-bold text-heading text-sm">Admin Panel</span>
                    </div>
                    <button onClick={() => setOpen(false)} className="p-1 rounded text-muted hover:text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
                    {renderLinks(true, () => setOpen(false))}
                </nav>
            </div>

            {/* ── Desktop sidebar (sits naturally in DOM flow, sticky within page) ── */}
            <div
                className={`hidden md:flex ${collapsed ? "w-[72px]" : "w-[220px]"} self-start sticky top-0 flex-col z-30 transition-all duration-300 bg-white border-r border-card-border shadow-card`}
                style={{ minHeight: "calc(100vh)" }}
            >
                <div className="flex items-center justify-between px-4 py-4 border-b border-card-border">
                    {!collapsed && (
                        <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center shadow-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <span className="font-display font-bold text-heading text-sm">Admin Panel</span>
                        </div>
                    )}
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="text-muted hover:text-primary transition-colors rounded-md p-1 ml-auto"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={collapsed ? "M9 5l7 7-7 7" : "M15 19l-7-7 7-7"} />
                        </svg>
                    </button>
                </div>
                <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
                    {renderLinks(!collapsed, null)}
                </nav>
            </div>
        </>
    );
}
export default AdminSidebar;