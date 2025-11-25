"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";
import axios from "axios";

export default function PermintaanDetailPage() {
    const router = useRouter();
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({ nama_produk: "", harga: 0, qty: 1 });
    const [loading, setLoading] = useState(true);

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const res = await axios.get(`/api/permintaan/${id}`);
            setData(res.data);
            setForm({
                nama_produk: res.data.nama_produk,
                harga: res.data.harga,
                qty: res.data.qty,
            });
        } catch {
            router.push("/owner/permintaan-pembelian");
        } finally {
            setLoading(false);
        }
    }, [id, router]);

    useEffect(() => { if (id) fetchData(); }, [fetchData, id]);

    async function handleUpdate(e) {
        e.preventDefault();
        try {
            const res = await axios.put(`/api/permintaan/${id}`, {
                nama_produk: form.nama_produk,
                harga: Number(form.harga),
                qty: Number(form.qty),
            });
            setData(res.data);
            setEditing(false);
        } catch {
            alert("Gagal update");
        }
    }

    async function handleDelete() {
        if (!confirm("Hapus permintaan ini?")) return;
        await axios.delete(`/api/permintaan/${id}`);
        router.push("/owner/permintaan-pembelian");
    }

    if (loading) return <div>Loading...</div>;
    if (!data) return <div>Data tidak ditemukan</div>;

    return (
        <div className="p-6">

            <div className="flex justify-between mb-6">
                <h1 className="text-2xl font-semibold text-blue-700">Detail Permintaan</h1>
                <div className="flex gap-2">
                    <Button variant="secondary" onClick={() => router.push("/owner/permintaan-pembelian")}>Kembali</Button>
                    {!editing && <Button variant="destructive" onClick={handleDelete}>Hapus</Button>}
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow max-w-2xl">

                {!editing ? (
                    <>
                        <div className="mb-3">
                            <div className="text-sm text-gray-500">Nama Produk</div>
                            <div className="font-medium">{data.nama_produk}</div>
                        </div>

                        <div className="mb-3">
                            <div className="text-sm text-gray-500">Harga</div>
                            <div className="font-medium">Rp {Number(data.harga).toLocaleString()}</div>
                        </div>

                        <div className="mb-3">
                            <div className="text-sm text-gray-500">Qty</div>
                            <div className="font-medium">{data.qty}</div>
                        </div>

                        <div className="mb-3">
                            <div className="text-sm text-gray-500">Total</div>
                            <div className="font-bold text-green-700">
                                Rp {Number(data.total).toLocaleString()}
                            </div>
                        </div>

                        <Button variant="primary" onClick={() => setEditing(true)}>Edit</Button>
                    </>
                ) : (
                    <form onSubmit={handleUpdate} className="space-y-4">
                        <div>
                            <label className="block mb-1">Nama Produk</label>
                            <Input value={form.nama_produk} onChange={(e) => setForm({ ...form, nama_produk: e.target.value })} />
                        </div>

                        <div>
                            <label className="block mb-1">Harga</label>
                            <Input type="number" value={form.harga} onChange={(e) => setForm({ ...form, harga: e.target.value })} />
                        </div>

                        <div>
                            <label className="block mb-1">Qty</label>
                            <Input type="number" value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} />
                        </div>

                        <div className="flex justify-end gap-2">
                            <Button type="button" variant="secondary" onClick={() => setEditing(false)}>Batal</Button>
                            <Button type="submit" variant="primary">Simpan</Button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}
