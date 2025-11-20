"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";
import axios from "axios";

export default function PermintaanDetailPage() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id;
    const [data, setData] = useState(null);
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({ nama_produk: "", harga: 0 });
    const [loading, setLoading] = useState(true);

    const dataDetail = useCallback(async () => {
        setLoading(true);
        try {
            const res = await axios.get(`/api/permintaan/${id}`);
            setData(res.data);
            setForm({ nama_produk: res.data.nama_produk, harga: res.data.harga });
        } catch (e) {
            router.push("/owner/permintaan-pembelian");
        } finally {
            setLoading(false);
        }
    }, [id, router])

    useEffect(() => {
        if (id) dataDetail();
    }, [dataDetail, id]);

    async function handleUpdate(e) {
        e.preventDefault();
        try {
            const res = await axios.put(`/api/permintaan/${id}`, { nama_produk: form.nama_produk, harga: Number(form.harga) });
            const updated = await res.data;
            setData(updated);
            setEditing(false);
        } catch (err) {
            console.error(err);
            alert("Gagal update: " + err.message);
        }
    }

    async function handleDelete() {
        if (!confirm("Hapus permintaan ini?")) return;
        try {
            await axios.delete(`/api/permintaan/${id}`);
            router.push("/owner/permintaan-pembelian");
        } catch (err) {
            console.error(err);
            alert("Gagal menghapus: " + err.message);
        }
    }

    if (loading) return <div className="p-6">Loading...</div>;
    if (!data) return <div className="p-6">Data tidak ditemukan</div>;

    return (
        <div className="p-6">
            <div className="flex items-center justify-between mb-6">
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
                            <div className="text-sm text-gray-500">ID</div>
                            <div className="font-medium">{data.id}</div>
                        </div>

                        <div className="mb-3">
                            <div className="text-sm text-gray-500">Nama Produk</div>
                            <div className="font-medium">{data.nama_produk}</div>
                        </div>

                        <div className="mb-3">
                            <div className="text-sm text-gray-500">Harga</div>
                            <div className="font-medium">Rp {Number(data.harga).toLocaleString()}</div>
                        </div>

                        <div className="mt-4">
                            <Button variant="primary" onClick={() => setEditing(true)}>Edit</Button>
                        </div>
                    </>
                ) : (
                    <form onSubmit={handleUpdate} className="space-y-4">
                        <div>
                            <label className="text-sm text-gray-600 block mb-1">Nama Produk</label>
                            <Input value={form.nama_produk} onChange={(e) => setForm({ ...form, nama_produk: e.target.value })} />
                        </div>

                        <div>
                            <label className="text-sm text-gray-600 block mb-1">Harga</label>
                            <Input type="number" value={form.harga} onChange={(e) => setForm({ ...form, harga: e.target.value })} />
                        </div>

                        <div className="flex justify-end gap-2">
                            <Button variant="secondary" type="button" onClick={() => setEditing(false)}>Batal</Button>
                            <Button variant="primary" type="submit">Simpan</Button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}
