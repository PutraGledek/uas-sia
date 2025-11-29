/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import Button from "@/components/ui/button";
import moment from "moment";
import DataTable from "@/components/ui/datatable";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";

export default function PenerimaanPage() {
  const [data, setData] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openReject, setOpenReject] = useState(false);
  const [rejectItem, setRejectItem] = useState(null);
  const [alasan, setAlasan] = useState("");

  const fetchData = useCallback(async () => {
    try {
      const res = await axios.get("/api/penerimaan");
      setData(res.data || []);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  }, [])

  const fetchHistory = useCallback(async () => {
    try {
      const res = await axios.get("/api/penerimaan/history");
      setHistory(res.data || []);
    } catch {}
  }, [])

  async function handleAccept(id) {
    await axios.post(`/api/penerimaan/${id}`, { status: "ACCEPT", userId: "owner" });
    fetchData();
    fetchHistory();
  }

  async function handleReject(id) {
    setRejectItem(id);
    setOpenReject(true);
  }

  async function confirmReject() {
    if (!rejectItem) return;
    await axios.post(`/api/penerimaan/${rejectItem}`, { status: "REJECT", alasan, userId: "owner" });
    setOpenReject(false);
    setRejectItem(null);
    setAlasan("");
    fetchData();
    fetchHistory();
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
    fetchHistory();
  }, [fetchData]);

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4 text-blue-700">
        Penerimaan Barang
      </h1>
      {loading ? <div>Loading...</div> : <DataTable columns={columns} data={rows} center />}

      <h2 className="text-lg font-semibold my-6 text-blue-700">Riwayat Penerimaan</h2>
      <DataTable
        columns={[
          { key: "status", label: "Status" },
          { key: "keterangan", label: "Keterangan" },
          { key: "tanggal", label: "Tanggal" },
        ]}
        data={history.map((h) => ({
          status: h.action,
          keterangan: h.description || "-",
          tanggal: moment(h.created_at).format("DD/MM/YYYY HH:mm"),
        }))}
        center
      />

      <Dialog open={openReject} onOpenChange={setOpenReject}>
        <DialogContent>
          <DialogTitle>Alasan Penolakan</DialogTitle>
          <DialogDescription>Masukkan alasan mengapa penerimaan ditolak</DialogDescription>
          <input
            className="w-full p-2 border rounded"
            value={alasan}
            onChange={(e) => setAlasan(e.target.value)}
            placeholder="Alasan"
          />
          <div className="mt-4 flex justify-end gap-2">
            <DialogClose asChild>
              <Button variant="secondary">Batal</Button>
            </DialogClose>
            <Button variant="destructive" onClick={confirmReject}>Simpan</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
