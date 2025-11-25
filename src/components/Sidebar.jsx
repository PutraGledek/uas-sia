"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
    { name: "Dashboard", path: "/owner/dashboard" },
    { name: "Permintaan Pembelian", path: "/owner/permintaan-pembelian" },
    { name: "Pembelian (PO)", path: "/owner/pembelian" },
    { name: "Penerimaan Barang", path: "/owner/penerimaan-barang" },
    { name: "Invoices", path: "/owner/faktur" },
    { name: "Pembayaran", path: "/owner/pembayaran" },
    { name: "Add Supplier", path: "/owner/supplier" },
    { name: "Reports", path: "/owner/laporan" },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 bg-white border-r border-blue-100 shadow-sm p-5 hidden md:block">
            <h1 className="text-2xl font-bold text-blue-700 mb-8">SIA Purchasing</h1>

            <nav className="flex flex-col gap-2">
                {menu.map((item) => {
                    const active = pathname === item.path;

                    return (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`p-3 rounded-lg font-medium transition ${active
                                ? "bg-blue-600 text-white shadow"
                                : "text-gray-700 hover:bg-blue-50"
                                }`}
                        >
                            {item.name}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
