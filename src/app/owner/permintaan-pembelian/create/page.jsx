"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function BuatPermintaanPembelian() {
  const router = useRouter();

  const [namaProduk, setNamaProduk] = useState("");
  const [harga, setHarga] = useState(0);
  const [qty, setQty] = useState(1);
  const [supplierList, setSupplierList] = useState([]);
  const [idSupplier, setIdSupplier] = useState("");

  useEffect(() => {
    axios.get("/api/supplier").then((res) => setSupplierList(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!idSupplier) return alert("Supplier wajib dipilih!");

    try {
      await axios.post("/api/permintaan", {
        nama_produk: namaProduk,
        harga: Number(harga),
        qty: Number(qty),
        id_supplier: idSupplier,
      });

      alert("Permintaan pembelian berhasil disimpan!");
      router.push("/owner/permintaan-pembelian");
    } catch {
      alert("Terjadi kesalahan saat menyimpan permintaan");
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">
        Buat Permintaan Pembelian
      </h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 w-full max-w-3xl">

        {/* Supplier */}
        <label className="block font-medium mb-1">Supplier</label>
        <select
          className="w-full border p-2 rounded mb-4"
          value={idSupplier}
          onChange={(e) => setIdSupplier(e.target.value)}
        >
          <option value="">-- Pilih Supplier --</option>
          {supplierList.map((s) => (
            <option key={s.id} value={s.id}>{s.nama}</option>
          ))}
        </select>

        {/* Nama Produk */}
        <label className="block font-medium mb-1">Nama Produk</label>
        <input
          type="text"
          className="w-full border p-2 rounded mb-4"
          value={namaProduk}
          onChange={(e) => setNamaProduk(e.target.value)}
          required
        />

        {/* Harga */}
        <label className="block font-medium mb-1">Harga</label>
        <input
          type="number"
          className="w-full border p-2 rounded mb-4"
          value={harga}
          onChange={(e) => setHarga(e.target.value)}
          min="0"
          required
        />

        {/* Qty */}
        <label className="block font-medium mb-1">Qty</label>
        <input
          type="number"
          className="w-full border p-2 rounded mb-4"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
          min="1"
          required
        />

        <div className="flex justify-end gap-3">
          <button type="button" onClick={() => router.back()} className="bg-gray-200 px-4 py-2 rounded">
            Batal
          </button>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
            Simpan Permintaan
          </button>
        </div>
      </form>
    </div>
  );
}
