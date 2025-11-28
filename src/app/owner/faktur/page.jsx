// Skeleton React (Next.js App Router) frontend for Invoice Flow
// Tailwind + shadcn/ui

"use client";

import { useState, useEffect } from "react";
import Button from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import axios from "axios";

export default function InvoicePage() {
  const [receipts, setReceipts] = useState([]); // penerimaan barang yang sudah accept
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(false);

  async function loadAcceptReceipts() {
    const res = await axios.get("/api/penerimaan?status=accepted");
    setReceipts(res.data);
  }

  async function previewInvoice(receiptId) {
    setLoading(true);
    const res = await axios.post("/api/faktur/preview-from-receive", { id_penerimaan: receiptId });
    setInvoice(res.data);
    setLoading(false);
  }

  async function printInvoice(receiptId) {
    setLoading(true);
    const res = await axios.post("/api/faktur/create-from-receive", { id_penerimaan: receiptId });
    setInvoice(res.data);
    await loadAcceptReceipts();
    setLoading(false);
  }

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await axios.get("/api/penerimaan?status=accepted");
      if (!cancelled) setReceipts(res.data);
    })();
    return () => { cancelled = true; };
  }, []);


  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Pembuatan Faktur</h1>

      <Card>
        <CardContent className="p-4 space-y-4">
          <h2 className="text-xl font-semibold">Penerimaan Barang Accepted</h2>
          {loading && <p>Loading...</p>}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {receipts.map((r) => (
              <Card key={r.id} className="p-4 border rounded-xl shadow">
                <p>No Penerimaan: {r.invoice_no || r.id}</p>
                <p>Tanggal: {new Date(r.tanggal_penerimaan).toLocaleDateString('id-ID')}</p>
                <Button className="mt-2" onClick={() => previewInvoice(r.id)}>
                  Lihat Detail
                </Button>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {invoice && (
        <Card className="mt-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="text-xl font-semibold text-blue-700">Faktur</div>
              <div className="text-sm text-gray-600">No: {invoice.details?.nomor_faktur || invoice.nomor_faktur || '-'}</div>
            </div>
          </CardHeader>
          <CardContent className="p-4 space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="text-sm text-gray-500">Tanggal Faktur</div>
                <div className="font-medium">{new Date(invoice.details?.tanggal_faktur).toLocaleString('id-ID')}</div>
              </div>
              <div className="space-y-2">
                <div className="text-sm text-gray-500">Tipe Pembayaran</div>
                <div className="font-medium">{invoice.details?.tipe_pembayaran}</div>
              </div>
              <div className="space-y-2">
                <div className="text-sm text-gray-500">Supplier</div>
                <div className="font-medium">{invoice.details?.nama_supplier}</div>
              </div>
              <div className="space-y-2">
                <div className="text-sm text-gray-500">No Penerimaan</div>
                <div className="font-medium">{invoice.details?.no_penerimaan}</div>
              </div>
              <div className="space-y-2">
                <div className="text-sm text-gray-500">ID Pesanan Pembelian</div>
                <div className="font-medium">{invoice.details?.id_pesanan_pembelian}</div>
              </div>
              <div className="space-y-2">
                <div className="text-sm text-gray-500">Di-approve oleh</div>
                <div className="font-medium">{invoice.details?.approved_by}</div>
              </div>
              <div className="space-y-2">
                <div className="text-sm text-gray-500">Tanggal Jatuh Tempo</div>
                <div className="font-medium">{invoice.details?.tanggal_jatuh_tempo ? new Date(invoice.details?.tanggal_jatuh_tempo).toLocaleDateString('id-ID') : '-'}</div>
              </div>
              <div className="space-y-2">
                <div className="text-sm text-gray-500">Jumlah Cicilan</div>
                <div className="font-medium">{invoice.details?.jumlah_cicilan ?? '-'}</div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="border p-2 text-left font-semibold">Nama Produk</th>
                    <th className="border p-2 text-right font-semibold">Harga Satuan</th>
                    <th className="border p-2 text-center font-semibold">Qty</th>
                    <th className="border p-2 text-right font-semibold">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-blue-100">
                    <td className="border p-2">{invoice.details?.nama_produk}</td>
                    <td className="border p-2 text-right">{invoice.details?.harga_satuan != null ? `Rp ${Number(invoice.details?.harga_satuan).toLocaleString('id-ID')}` : '-'}</td>
                    <td className="border p-2 text-center">{invoice.details?.qty}</td>
                    <td className="border p-2 text-right">{invoice.details?.total_harga != null ? `Rp ${Number(invoice.details?.total_harga).toLocaleString('id-ID')}` : '-'}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex justify-end">
              <Button onClick={() => printInvoice(invoice.details?.penerimaan_id)}> Cetak Faktur </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
