"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import Button from "@/components/ui/button";

export default function SupplierDetailPage() {
    const { id } = useParams();
    const router = useRouter();
    const [data, setData] = useState(null);
    const [saldoHutang, setSaldoHutang] = useState(null);
    const [loading, setLoading] = useState(true);

    async function fetchData() {
        try {
            const res = await axios.get(`/api/supplier/${id}`);
            setData(res.data);
            const kh = await axios.get(`/api/supplier/${id}/kartu-hutang`);
            setSaldoHutang(Number(kh.data?.saldo_akhir || 0));
        } catch (err) {
            console.error(err);
            setData(null);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (!id) return; // ⬅ Cegah API dipanggil jika id belum ada
        fetchData();
    }, [id]);

    if (loading) return <div className="p-6">Loading...</div>;
    if (!data) return <div className="p-6">Data tidak ditemukan</div>;

    async function deleteSupplier() {
        if (!confirm("Yakin ingin menghapus supplier?")) return;
        await axios.delete(`/api/supplier/${id}`);
        router.push("/owner/supplier");
    }

    return (
        <div className="p-6 max-w-3xl mx-auto">
            <h1 className="text-2xl font-semibold mb-4">
                Detail Supplier — {data.nama}
            </h1>

            <div className="bg-white shadow rounded p-5 mb-6 space-y-2">
                <p>📌 <b>Nama:</b> {data.nama}</p>
                <p>📞 <b>Telepon:</b> {data.telp}</p>
                <div className="flex items-center gap-2">
                  <span>💰 <b>Saldo Hutang:</b></span>
                  <Link href={`/owner/supplier/${id}/kartu-hutang`}>
                    <Button variant="secondary">Rp {Number(saldoHutang || 0).toLocaleString()}</Button>
                  </Link>
                </div>
            </div>

            <div className="flex gap-3">
                <Link href={`/owner/supplier/${id}/edit`}>
                    <Button>Edit</Button>
                </Link>

                <Button variant="destructive" onClick={deleteSupplier}>
                    Hapus
                </Button>

                <Link href={`/owner/supplier/${id}/kartu-hutang`}>
                    <Button variant="secondary">Lihat Kartu Hutang</Button>
                </Link>
            </div>
        </div>
    );
}
