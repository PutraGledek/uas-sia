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
  const [history, setHistory] = useState([]);

  const fetchData = useCallback(async () => {
    try {
      const res = await axios.get("/api/penerimaan");
      setData(res.data || []);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  }, [])

  async function fetchHistory() {
    const res = await axios.get("/api/penerimaan/history");
    setHistory(res.data || []);
  }

  async function handleAccept(id) {
    await axios.post(`/api/penerimaan/${id}`, { status: "ACCEPT" });
    await fetchData();
    await fetchHistory();
  }

  async function handleReject(id) {
    const alasan = prompt("Masukkan alasan pembatalan:");
    if (!alasan) return;
    await axios.post(`/api/penerimaan/${id}`, { status: "REJECT", alasan });
    await fetchData();
    await fetchHistory();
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
        <Button variant="destructive" onClick={() => handleReject(r.id)}>Cancel</Button>
      </div>
    ),
  }));

  useEffect(() => {
    fetchData();
    fetchHistory();
  }, [fetchData]);

  const historyColumns = [
    { key: 'status', label: 'Status', className: 'text-center' },
    { key: 'supplier', label: 'Supplier', className: 'text-center' },
    { key: 'nama_produk', label: 'Nama Produk', className: 'text-center' },
    { key: 'total', label: 'Total', className: 'text-center' },
    { key: 'keterangan', label: 'Keterangan', className: 'text-center' },
    { key: 'tanggal', label: 'Tanggal', className: 'text-center' },
  ];

  const historyRows = history.map(h => ({
    status: h.action === 'ACCEPTED' ? '✔ Diterima' : h.action === 'REJECTED' ? '✖ Dibatalkan' : '• Pending',
    supplier: h.supplier || '-',
    nama_produk: h.nama_produk || '-',
    total: h.total != null ? `Rp ${Number(h.total).toLocaleString()}` : '-',
    keterangan: h.description || '-',
    tanggal: moment(h.created_at).format('DD/MM/YYYY HH:mm'),
  }));

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4 text-blue-700">
        Penerimaan Barang
      </h1>
      {loading ? <div>Loading...</div> : <DataTable columns={columns} data={rows} center />}
      <h2 className="text-lg font-semibold my-6 text-blue-700">Riwayat Penerimaan</h2>
      <DataTable columns={historyColumns} data={historyRows} center />
    </div>
  );
}
