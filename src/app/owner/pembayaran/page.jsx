'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import axios from 'axios';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import moment from 'moment';

function PembayaranContent() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [charges, setCharges] = useState({});
  const searchParams = useSearchParams();

  async function fetchOpenInvoices() {
    setLoading(true);
    try {
      const res = await axios.get('/api/faktur');
      let data = (res.data || []).filter((f) => f.status_faktur === 'OPEN');
      const target = searchParams.get('faktur');
      if (target) {
        data = data.filter((f) => f.id === target);
      }
      setInvoices(data);
    } catch {
      setInvoices([]);
    } finally {
      setLoading(false);
    }
  }

  async function payInvoice(id) {
    setLoading(true);
    try {
      const beban_biaya = Number(charges[id] ?? 0) || 0;
      await axios.post('/api/pembayaran/pay-invoice', { id_faktur: id, beban_biaya });
      await fetchOpenInvoices();
    } catch { }
    setLoading(false);
  }

  useEffect(() => {
    fetchOpenInvoices();
  }, [searchParams]);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const res = await axios.get('/api/pembayaran');
        setHistory(res.data || []);
      } catch {
        setHistory([]);
      }
    }
    fetchHistory();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6 text-blue-700">Pembayaran Faktur</h1>

      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        <table className="min-w-full">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="py-3 px-4 text-left">No Faktur</th>
              <th className="py-3 px-4 text-left">Tanggal</th>
              <th className="py-3 px-4 text-left">Supplier</th>
              <th className="py-3 px-4 text-left">Nama Produk</th>
              <th className="py-3 px-4 text-right">Harga</th>
              <th className="py-3 px-4 text-right">Qty</th>
              <th className="py-3 px-4 text-right">Total Faktur</th>
              <th className="py-3 px-4 text-right">Beban Biaya</th>
              <th className="py-3 px-4 text-left">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {invoices.map((f) => (
              <tr key={f.id} className="hover:bg-blue-50">
                <td className="py-3 px-4">{f.nomor_faktur}</td>
                <td className="py-3 px-4">{moment(f.created_at).format('DD/MM/YYYY')}</td>
                <td className="py-3 px-4">{f.supplier?.nama || '-'}</td>
                <td className="py-3 px-4">{f.penerimaan_barang?.nama_produk || '-'}</td>
                <td className="py-3 px-4 text-right">{`Rp ${Number(f.pesanan_pembelian?.permintaan_pembelian?.harga ?? 0).toLocaleString()}`}</td>
                <td className="py-3 px-4 text-right">{Number(f.penerimaan_barang?.kuantitas ?? f.pesanan_pembelian?.permintaan_pembelian?.qty ?? 0)}</td>
                <td className="py-3 px-4 text-right">{`Rp ${Number(f.total_tagihan ?? 0).toLocaleString()}`}</td>
                <td className="py-3 px-4 text-right">
                  <Input
                    type="number"
                    value={charges[f.id] ?? ''}
                    onChange={(e) => setCharges((prev) => ({ ...prev, [f.id]: e.target.value }))}
                    placeholder="0"
                    className="w-28 text-right"
                  />
                </td>
                <td className="py-3 px-4">
                  <Button variant="primary" onClick={() => payInvoice(f.id)} disabled={loading}>Bayar</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <h2 className="text-lg font-semibold px-4 pt-4 text-blue-700">Riwayat Pembayaran</h2>
        <table className="min-w-full mt-2">
          <thead className="bg-blue-50">
            <tr>
              <th className="py-2 px-4 text-left">Tanggal</th>
              <th className="py-2 px-4 text-left">Invoice Bayar</th>
              <th className="py-2 px-4 text-left">Supplier</th>
              <th className="py-2 px-4 text-left">No Faktur</th>
              <th className="py-2 px-4 text-right">Nominal</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {history.map((h) => (
              <tr key={h.id} className="hover:bg-blue-50">
                <td className="py-2 px-4">{moment(h.created_at).format('DD/MM/YYYY')}</td>
                <td className="py-2 px-4">{h.invoice_pembayaran_hutang}</td>
                <td className="py-2 px-4">{h.supplier?.nama || '-'}</td>
                <td className="py-2 px-4">{h.faktur?.nomor_faktur || '-'}</td>
                <td className="py-2 px-4 text-right">{`Rp ${Number(h.nominal_pembayaran_hutang).toLocaleString()}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function PembayaranPage() {
  return (
    <Suspense fallback={<div className="p-8">Memuat...</div>}>
      <PembayaranContent />
    </Suspense>
  );
}
