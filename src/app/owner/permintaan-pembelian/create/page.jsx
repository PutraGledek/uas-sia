"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";

export default function CreatePermintaanPage() {
  const [nama_produk, setNamaProduk] = useState("");
  const [harga, setHarga] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!nama_produk || harga === "") {
      alert("Nama produk dan harga wajib diisi.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/permintaan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama_produk,
          harga: Number(harga),
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err?.error || "Terjadi kesalahan");
      }

      const created = await res.json();
      // redirect to detail or list
      router.push(`/owner/permintaan-pembelian/${created.id}`);
    } catch (err) {
      console.error(err);
      alert("Gagal membuat permintaan: " + err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold text-blue-700 mb-4">Buat Permintaan Pembelian</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-4 max-w-xl">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nama Produk</label>
          <Input value={nama_produk} onChange={(e) => setNamaProduk(e.target.value)} />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Harga</label>
          <Input
            type="number"
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            placeholder="0"
          />
        </div>

        <div className="flex gap-2 justify-end">
          <Button variant="secondary" type="button" onClick={() => router.push("/owner/permintaan-pembelian")}>
            Batal
          </Button>
          <Button variant="primary" type="submit" disabled={submitting}>
            {submitting ? "Menyimpan..." : "Simpan Permintaan"}
          </Button>
        </div>
      </form>
    </div>
  );
}
