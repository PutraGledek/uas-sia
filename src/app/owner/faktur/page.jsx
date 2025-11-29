// Skeleton React (Next.js App Router) frontend for Invoice Flow
// Tailwind + shadcn/ui

"use client";

import { useState, useEffect } from "react";
import Button from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import axios from "axios";
import { useRouter } from "next/navigation";
import moment from "moment";

export default function InvoicePage() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function loadInvoices() {
    setLoading(true);
    const res = await axios.get("/api/faktur");
    const onlyOpen = (res.data || []).filter((f) => f.status_faktur === "OPEN");
    setInvoices(onlyOpen);
    setLoading(false);
  }

  async function printInvoice(id) {
    setLoading(true);
    try {
      await axios.post("/api/faktur/print", { id_faktur: id });
      await loadInvoices();
    } catch { }
    setLoading(false);
  }

  useEffect(() => {
    const t = setTimeout(() => {
      loadInvoices();
    }, 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Daftar Faktur</h1>

      <Card>
        <CardContent className="p-4 space-y-4">
          {loading && <p>Loading...</p>}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {invoices.map((invoice) => (
              <Card key={invoice.id} className="p-4 border rounded-xl shadow">
                <div className="relative">
                  <h3 className="text-lg font-semibold">Faktur</h3>
                  <div className="absolute top-0 right-0 text-sm font-bold">No Faktur: {invoice.nomor_faktur}</div>
                </div>
                <div className="mt-4">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-blue-50">
                        <th className="border p-2 text-left">Tanggal</th>
                        <th className="border p-2 text-left">Nama Produk</th>
                        <th className="border p-2 text-left">Nama Supplier</th>
                        <th className="border p-2 text-right">Harga</th>
                        <th className="border p-2 text-right">Qty</th>
                        <th className="border p-2 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border p-2">
                          {moment(invoice.created_at || invoice.penerimaan_barang?.tanggal_penerimaan).format("DD/MM/YYYY")}
                        </td>
                        <td className="border p-2">{invoice.penerimaan_barang?.nama_produk || "-"}</td>
                        <td className="border p-2">{invoice.supplier?.nama || "-"}</td>
                        <td className="border p-2 text-right">
                          {invoice.pesanan_pembelian?.permintaan_pembelian?.harga?.toLocaleString?.() || 0}
                        </td>
                        <td className="border p-2 text-right">
                          {(invoice.penerimaan_barang?.kuantitas ?? invoice.pesanan_pembelian?.permintaan_pembelian?.qty) || 0}
                        </td>
                        <td className="border p-2 text-right">
                          {(() => {
                            const harga = invoice.pesanan_pembelian?.permintaan_pembelian?.harga || 0;
                            const qty = (invoice.penerimaan_barang?.kuantitas ?? invoice.pesanan_pembelian?.permintaan_pembelian?.qty) || 0;
                            return Number(harga * qty).toLocaleString();
                          })()}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-4 flex justify-end">
                  <Button onClick={() => printInvoice(invoice.id)}> Cetak Faktur </Button>
                </div>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
