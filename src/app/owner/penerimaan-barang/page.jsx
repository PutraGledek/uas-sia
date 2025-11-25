/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import Button from "@/components/ui/button";
import moment from "moment";
import DataTable from "@/components/ui/datatable";

export default function PenerimaanPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const res = await axios.get("/api/penerimaan");
      setData(res.data || []);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  }, [])

  async function handleAccept(id) {
    await axios.post(`/api/penerimaan/${id}`, { status: "ACCEPT" });
    // fetchData();
  }

  async function handleReject(id) {
    const alasan = prompt("Masukkan alasan penolakan:");
    await axios.post(`/api/penerimaan/${id}`, { status: "REJECT", alasan });
    // fetchData();
  }

  const columns = [
    { key: "invoice", label: "Invoice" },
    { key: "nama_produk", label: "Nama Produk" },
    { key: "supplier", label: "Supplier" },
    { key: "kuantitas", label: "Qty" },
    { key: "tanggal", label: "Tanggal" },
    { key: "aksi", label: "Aksi" },
  ];

  const rows = data.map((r) => ({
    invoice: r.invoice_no,
    nama_produk: r.nama_produk,
    supplier: r.pesanan_pembelian?.supplier?.nama || "-",
    kuantitas: r.kuantitas,
    tanggal: moment(r.created_at).format("DD/MM/YYYY"),
    aksi: (
      <div className="flex gap-2 justify-center">
        <Button variant="primary" onClick={() => handleAccept(r.id)}>Accept</Button>
        <Button variant="destructive" onClick={() => handleReject(r.id)}>Reject</Button>
      </div>
    ),
  }));

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4 text-blue-700">
        Penerimaan Barang
      </h1>
      {loading ? <div>Loading...</div> : <DataTable columns={columns} data={rows} center />}
    </div>
  );
}
