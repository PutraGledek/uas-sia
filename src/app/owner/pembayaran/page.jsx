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
  const [otherCode, setOtherCode] = useState('');
  const [expenseOptions, setExpenseOptions] = useState([]);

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
      const [invRes, hisRes, akunRes] = await Promise.all([
        axios.get('/api/faktur?status=open'),
        axios.get('/api/pembayaran'),
        axios.get('/api/akun'),
      ]);
      if (!cancelled) {
        setOpenInvoices(invRes.data || []);
        setHistory(hisRes.data || []);
        const opts = (akunRes.data || [])
          .filter((a) => String(a.kode || '').startsWith('52'))
          .map((a) => ({ label: a.nama, code: a.kode }));
        setExpenseOptions(opts);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const [payDialog, setPayDialog] = useState({ open: false, fakturId: null, method: 'BANK' });

  async function payInvoiceConfirmed() {
    const account_code = payDialog.method === 'BANK' ? '1110' : '1101';
    await axios.post('/api/pembayaran/pay-invoice', { id_faktur: payDialog.fakturId, account_code });
    setPayDialog({ open: false, fakturId: null, method: 'BANK' });
    await loadOpenInvoices();
    await loadHistory();
  }

  async function createOtherExpense() {
    const invoiceCode = `EXP-${Date.now()}`;
    await axios.post('/api/pembayaran', {
      invoice_pembayaran_hutang: invoiceCode,
      nama_pembayaran_hutang: otherName || 'Pengeluaran Lainnya',
      nominal_pembayaran_hutang: Number(otherNominal || 0),
      account_code: otherCode || null,
    });
    setOtherOpen(false);
    setOtherName('');
    setOtherNominal('');
    setOtherCode('');
    await loadOpenInvoices();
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

  const invoiceRows = openInvoices.map((f) => {
    const debitJournal = Array.isArray(f.jurnal) ? f.jurnal.find((j) => Number(j.debet) > 0) : null;
    return {
      nomor_faktur: f.nomor_faktur,
      supplier: f.supplier?.nama || '-',
      produk: f.pesanan_pembelian?.permintaan_pembelian?.nama_produk || debitJournal?.nama_jurnal_umum || '-',
      qty: f.pesanan_pembelian?.permintaan_pembelian?.qty ?? '-',
      total: `Rp ${Number(f.total_tagihan).toLocaleString('id-ID')}`,
      tanggal: moment(f.created_at).format('DD/MM/YYYY'),
      aksi: (
        <div className="flex justify-center gap-2">
          <Button variant="primary" onClick={() => setPayDialog({ open: true, fakturId: f.id, method: 'BANK' })}>Payment</Button>
        </div>
      ),
    };
  });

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
            <select
              className="w-full p-2 rounded border"
              value={otherName}
              onChange={(e) => {
                const val = e.target.value;
                setOtherName(val);
                const found = expenseOptions.find((o) => o.label === val);
                setOtherCode(found?.code || '');
              }}
            >
              <option value="">Pilih jenis pengeluaran</option>
              {expenseOptions.map((o) => (
                <option key={o.code} value={o.label}>{o.label}</option>
              ))}
            </select>
            <input className="w-full p-2 rounded border" placeholder="Kode Akun" value={otherCode} readOnly />
            <input className="w-full p-2 rounded border" placeholder="Nominal" type="number" value={otherNominal} onChange={(e) => setOtherNominal(e.target.value)} />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="secondary" onClick={() => setOtherOpen(false)}>Batal</Button>
            <Button variant="primary" onClick={createOtherExpense}>Simpan</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={payDialog.open} onOpenChange={(o) => setPayDialog((s) => ({ ...s, open: o }))}>
        <DialogContent>
          <DialogTitle>Pilih Metode Pembayaran</DialogTitle>
          <DialogDescription>Pilih akun kas/bank untuk mencatat pembayaran.</DialogDescription>
          <div className="flex gap-3">
            <Button variant={payDialog.method === 'BANK' ? 'primary' : 'secondary'} onClick={() => setPayDialog((s) => ({ ...s, method: 'BANK' }))}>Bank (1110)</Button>
            <Button variant={payDialog.method === 'KAS' ? 'primary' : 'secondary'} onClick={() => setPayDialog((s) => ({ ...s, method: 'KAS' }))}>Kas Besar (1101)</Button>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="secondary" onClick={() => setPayDialog({ open: false, fakturId: null, method: 'BANK' })}>Batal</Button>
            <Button variant="primary" onClick={payInvoiceConfirmed}>Bayar</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
