"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Button from "@/components/ui/button";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import moment from "moment";
import DataTable from "@/components/ui/datatable";

export default function PembelianPage() {
  const [data, setData] = useState([]);
  const [history, setHistory] = useState([]); // ⭐ untuk riwayat
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);

  async function fetchData() {
    setLoading(true);
    try {
      const res = await axios.get("/api/pembelian");
      setData(res.data || []);
    } finally {
      setLoading(false);
    }
  }

  async function fetchHistory() {
    const res = await axios.get("/api/pembelian/history");
    setHistory(res.data || []);
  }

  useEffect(() => {
    fetchData();
    fetchHistory(); // ⭐ ambil riwayat saat load
  }, []);

  async function handleApprove(id, id_supplier, tipe) {
    const normalized = (tipe || "KREDIT").toUpperCase();
    await axios.post("/api/pembelian/approve", {
      id_permintaan: id,
      id_supplier,
      tipe_pembayaran: normalized,
      approved_role: "Owner",
      userId: "Owner - User",
    });
    fetchData();
    fetchHistory();
  }

  async function handleReject(id) {
    const alasan = prompt("Keterangan penolakan:");
    if (!alasan) return;
    await axios.post("/api/pembelian/reject", {
      id_permintaan: id,
      userId: "owner",
      alasan,
    });
    await fetchData();
    await fetchHistory();
  }

  const columns = [
    { key: "supplier", label: "Supplier", className: "text-center" },
    { key: "nama_produk", label: "Nama Produk", className: "text-center" },
    { key: "qty", label: "Qty", className: "text-center" },
    { key: "total", label: "Total", className: "text-center" },
    { key: "created_at", label: "Tanggal", className: "text-center" },
    { key: "aksi", label: "Aksi", className: "text-center" },
  ];

  const rows = data.map((r) => ({
    supplier: r.supplier?.nama || "-",
    nama_produk: r.nama_produk,
    qty: r.qty,
    total: `Rp ${r.total.toLocaleString()}`,
    created_at: moment(r.created_at).format("DD/MM/YYYY"),
    aksi: (
      <div className="flex gap-2 justify-center">
        <Button
          variant="primary"
          onClick={() => { setSelected({ id: r.id, id_supplier: r.id_supplier }); setOpen(true); }}
        >
          Approve
        </Button>
        <Button variant="destructive" onClick={() => handleReject(r.id)}>Reject</Button>
      </div>
    ),
  }));

  // ⭐ kolom tabel riwayat
  const historyRows = history.map((h) => ({
    status: h.action === "APPROVED" ? "✔ Disetujui" : "✖ Ditolak",
    supplier: h.supplier || "-",
    nama_produk: h.nama_produk || "-",
    total: h.total != null ? `Rp ${Number(h.total).toLocaleString()}` : "-",
    keterangan: h.description || "-",
    tanggal: moment(h.created_at).format("DD/MM/YYYY HH:mm"),
  }));

  const historyColumns = [
    { key: "status", label: "Status", className: "text-center" },
    { key: "supplier", label: "Supplier", className: "text-center" },
    { key: "nama_produk", label: "Nama Produk", className: "text-center" },
    { key: "total", label: "Total", className: "text-center" },
    { key: "keterangan", label: "Keterangan", className: "text-center" },
    { key: "tanggal", label: "Tanggal", className: "text-center" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4 text-blue-700">
        Pembelian (Approval)
      </h1>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <DataTable columns={columns} data={rows} center />
      )}

      {/* ⭐ Table Riwayat */}
      <h2 className="text-lg font-semibold my-6 text-blue-700">
        Riwayat Approval
      </h2>
      <DataTable columns={historyColumns} data={historyRows} center />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>Pilih Tipe Pembayaran</DialogTitle>
          <DialogDescription>Silakan pilih salah satu metode pembayaran untuk pesanan ini.</DialogDescription>
          <div className="flex gap-3 justify-end">
            <Button
              variant="secondary"
              onClick={() => setOpen(false)}
            >
              Batal
            </Button>
            <Button
              variant="primary"
              onClick={async () => {
                if (!selected) return;
                await handleApprove(selected.id, selected.id_supplier, 'TUNAI');
                setOpen(false);
              }}
            >
              Tunai
            </Button>
            <Button
              variant="primary"
              onClick={async () => {
                if (!selected) return;
                await handleApprove(selected.id, selected.id_supplier, 'KREDIT');
                setOpen(false);
              }}
            >
              Kredit
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

