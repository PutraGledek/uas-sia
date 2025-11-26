'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import DataTable from '@/components/ui/datatable';
import Button from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import moment from 'moment';

export default function PembayaranPage() {
  const [openInvoices, setOpenInvoices] = useState([]);
  const [history, setHistory] = useState([]);
  const [otherOpen, setOtherOpen] = useState(false);
  const [otherName, setOtherName] = useState('');
  const [otherNominal, setOtherNominal] = useState('');

  async function loadOpenInvoices() {
    const res = await axios.get('/api/faktur?status=open');
    setOpenInvoices(res.data || []);
  }

  async function loadHistory() {
    const res = await axios.get('/api/pembayaran');
    setHistory(res.data || []);
  }

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [invRes, hisRes] = await Promise.all([
        axios.get('/api/faktur?status=open'),
        axios.get('/api/pembayaran'),
      ]);
      if (!cancelled) {
        setOpenInvoices(invRes.data || []);
        setHistory(hisRes.data || []);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  async function payInvoice(id_faktur) {
    await axios.post('/api/pembayaran/pay-invoice', { id_faktur });
    await loadOpenInvoices();
    await loadHistory();
  }

  async function createOtherExpense() {
    const invoiceCode = `EXP-${Date.now()}`;
    await axios.post('/api/pembayaran', {
      invoice_pembayaran_hutang: invoiceCode,
      nama_pembayaran_hutang: otherName || 'Pengeluaran Lainnya',
      nominal_pembayaran_hutang: Number(otherNominal || 0),
    });
    setOtherOpen(false);
    setOtherName('');
    setOtherNominal('');
    await loadHistory();
  }

  const invoiceColumns = [
    { key: 'nomor_faktur', label: 'No Faktur' },
    { key: 'supplier', label: 'Supplier' },
    { key: 'produk', label: 'Produk' },
    { key: 'qty', label: 'Qty' },
    { key: 'total', label: 'Total' },
    { key: 'tanggal', label: 'Tanggal' },
    { key: 'aksi', label: 'Aksi' },
  ];

  const invoiceRows = openInvoices.map((f) => ({
    nomor_faktur: f.nomor_faktur,
    supplier: f.supplier?.nama || '-',
    produk: f.pesanan_pembelian?.permintaan_pembelian?.nama_produk || '-',
    qty: f.pesanan_pembelian?.permintaan_pembelian?.qty ?? '-',
    total: `Rp ${Number(f.total_tagihan).toLocaleString('id-ID')}`,
    tanggal: moment(f.created_at).format('DD/MM/YYYY'),
    aksi: (
      <div className="flex justify-center">
        <Button variant="primary" onClick={() => payInvoice(f.id)}>Payment</Button>
      </div>
    ),
  }));

  const historyColumns = [
    { key: 'invoice', label: 'No Pembayaran' },
    { key: 'nama', label: 'Nama' },
    { key: 'supplier', label: 'Supplier' },
    { key: 'faktur', label: 'Faktur' },
    { key: 'nominal', label: 'Nominal' },
    { key: 'tanggal', label: 'Tanggal' },
  ];

  const historyRows = history.map((p) => ({
    invoice: p.invoice_pembayaran_hutang,
    nama: p.nama_pembayaran_hutang,
    supplier: p.supplier?.nama || '-',
    faktur: p.faktur?.nomor_faktur || '-',
    nominal: `Rp ${Number(p.nominal_pembayaran_hutang).toLocaleString('id-ID')}`,
    tanggal: moment(p.created_at).format('DD/MM/YYYY HH:mm'),
  }));

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-blue-700">Pembayaran</h1>
        <Button variant="secondary" onClick={() => setOtherOpen(true)}>Pengeluaran Lainnya</Button>
      </div>

      <DataTable columns={invoiceColumns} data={invoiceRows} />

      <h2 className="text-lg font-semibold text-blue-700">Riwayat Pembayaran</h2>
      <DataTable columns={historyColumns} data={historyRows} />

      <Dialog open={otherOpen} onOpenChange={setOtherOpen}>
        <DialogContent>
          <DialogTitle>Pengeluaran Lainnya</DialogTitle>
          <DialogDescription>Catat pengeluaran di luar faktur.</DialogDescription>
          <div className="space-y-3">
            <input className="w-full p-2 rounded border" placeholder="Nama pengeluaran" value={otherName} onChange={(e) => setOtherName(e.target.value)} />
            <input className="w-full p-2 rounded border" placeholder="Nominal" type="number" value={otherNominal} onChange={(e) => setOtherNominal(e.target.value)} />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="secondary" onClick={() => setOtherOpen(false)}>Batal</Button>
            <Button variant="primary" onClick={createOtherExpense}>Simpan</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
