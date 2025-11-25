// Skeleton React (Next.js App Router) frontend for Invoice Flow
// Tailwind + shadcn/ui

"use client";

import { useState, useEffect } from "react";
import Button from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import axios from "axios";

export default function InvoicePage() {
  const [receipts, setReceipts] = useState([]); // penerimaan barang yang sudah accept
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(false);

  async function loadAcceptReceipts() {
    setLoading(true);
    const res = await axios.get("/api/penerimaan?status=accepted");
    setReceipts(res.data);
    setLoading(false);
  }

  async function createInvoice(receiptId) {
    setLoading(true);
    const res = await axios.post("/api/faktur", { penerimaan_id: receiptId });
    setInvoice(res.data);
    setLoading(false);
  }

  useEffect(() => {
    let cancelled = false;

    async function fetch() {
      setLoading(true);
      const res = await axios.get("/api/penerimaan?status=accepted");

      if (!cancelled) {
        setReceipts(res.data);
        setLoading(false);
      }
    }

    fetch();

    return () => {
      cancelled = true;
    };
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
                <p>No Penerimaan: {r.id}</p>
                <p>Tanggal: {r.tanggal}</p>
                <Button className="mt-2" onClick={() => createInvoice(r.id)}>
                  Buat Faktur
                </Button>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {invoice && (
        <Card className="mt-6">
          <CardContent className="p-4 space-y-2">
            <h2 className="text-xl font-semibold">Faktur Berhasil Dibuat</h2>
            <p>ID Faktur: {invoice.id}</p>
            <p>No Penerimaan: {invoice.penerimaan_id}</p>
            <p>Total: {invoice.total}</p>
            <Button> Cetak Faktur </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
