"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/button";
import axios from "axios";

export default function SupplierCreatePage() {
    const router = useRouter();
    const [form, setForm] = useState({ nama: "", telp: "", saldo_hutang: "" });
    const [error, setError] = useState("");

    function onChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function submit() {
        try {
            setError("");
            await axios.post("/api/supplier", {
                nama: form.nama,
                telp: Number(form.telp),
                saldo_hutang: Number(form.saldo_hutang),
            });
            router.push("/owner/supplier");
        } catch (err) {
            setError(err.response?.data?.error || "Terjadi kesalahan");
        }
    }

    return (
        <div className="p-6 max-w-xl mx-auto">
            <h1 className="text-xl font-semibold mb-6">Tambah Supplier</h1>

            {error && <p className="text-red-500 mb-3">{error}</p>}

            <div className="grid gap-3">
                <input type="text" name="nama" placeholder="Nama Supplier" className="border p-2 rounded"
                    value={form.nama} onChange={onChange} />

                <input type="number" name="telp" placeholder="No Telepon" className="border p-2 rounded"
                    value={form.telp} onChange={onChange} />

                <input type="number" name="saldo_hutang" placeholder="Saldo Hutang awal"
                    className="border p-2 rounded" value={form.saldo_hutang} onChange={onChange} />
            </div>

            <div className="flex gap-2 mt-6">
                <Button onClick={submit}>Simpan</Button>
                <Button variant="outline" onClick={() => router.back()}>Batal</Button>
            </div>
        </div>
    );
}
