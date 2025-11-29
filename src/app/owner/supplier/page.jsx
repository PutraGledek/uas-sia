"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import moment from "moment";

import DataTable from "@/components/ui/datatable";
import Button from "@/components/ui/button";

export default function SupplierListPage() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    async function fetchList() {
        setLoading(true);
        try {
            const res = await axios.get("/api/supplier");
            setData(res.data || []);
        } catch (err) {
            console.error(err);
            setData([]);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchList();
    }, []);

    const columns = [
        { key: "id", label: "No" },
        { key: "nama", label: "Nama Supplier" },
        { key: "telp", label: "Telepon" },
        { key: "saldo_hutang", label: "Saldo Hutang" },
        { key: "created_at", label: "Tanggal Input" },
        { key: "action", label: "Aksi" },
    ];

    const rows = data.map((s, i) => ({
        id: i + 1,
        nama: s.nama,
        telp: s.telp,
        saldo_hutang: `Rp ${s.saldo_hutang.toLocaleString()}`,
        created_at: moment(s.created_at).format("DD/MM/YYYY"),
        action: (
            <Link href={`/owner/supplier/${s.id}`} className="text-blue-600 hover:underline">
                Detail
            </Link>
        ),
    }));

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-semibold text-blue-700">Daftar Supplier</h1>
                <Link href="/owner/supplier/create">
                    <Button variant="primary">Tambah Supplier</Button>
                </Link>
            </div>

            {loading ? (
                <div className="bg-white p-6 shadow rounded-lg">Loading...</div>
            ) : (
                <DataTable columns={columns} data={rows} />
            )}
        </div>
    );
}
