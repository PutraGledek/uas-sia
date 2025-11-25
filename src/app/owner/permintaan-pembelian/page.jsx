"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import moment from "moment";

import DataTable from "@/components/ui/datatable";
import Button from "@/components/ui/button";
import axios from "axios";

export default function PermintaanListPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  async function fetchList() {
    setLoading(true);
    try {
      const res = await axios.get("/api/permintaan");
      setData(res.data || []);
    } catch (e) {
      console.error(e);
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
    { key: "supplier", label: "Supplier" },
    { key: "nama_produk", label: "Nama Produk" },
    { key: "harga", label: "Harga" },
    { key: "qty", label: "Qty" },
    { key: "total", label: "Total" },
    { key: "created_at", label: "Tanggal" },
    { key: "action", label: "Aksi" },
  ];

  const rows = data
    .filter((row) => {
      const searchableText = Object.values(row)
        .filter((v) => typeof v === "string" || typeof v === "number")
        .join(" ")
        .toLowerCase();
      return searchableText.includes(query.toLowerCase());
    })
    .map((r, i) => ({
      id: i + 1,
      supplier: r.supplier?.nama || "-",
      nama_produk: r.nama_produk,
      harga:
        typeof r.harga === "number"
          ? `Rp ${r.harga.toLocaleString()}`
          : r.harga,
      qty: r.qty ?? "-", // mengambil qty dari API
      total:
        typeof r.total === "number"
          ? `Rp ${r.total.toLocaleString()}`
          : r.total ?? "-",
      created_at: moment(r.created_at).format("DD/MM/YYYY"),
      action: (
        <div className="flex gap-2">
          <Link
            href={`/owner/permintaan-pembelian/${r.id}`}
            className="text-blue-600 hover:underline"
          >
            Detail
          </Link>
        </div>
      ),
    }));

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-blue-700">
          Permintaan Pembelian
        </h1>
        <Link href="/owner/permintaan-pembelian/create">
          <Button variant="primary">Buat Permintaan</Button>
        </Link>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Cari..."
          className="border px-3 py-2 rounded w-72"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="bg-white p-6 rounded-lg shadow">Loading...</div>
      ) : (
        <DataTable columns={columns} data={rows} />
      )}
    </div>
  );
}
