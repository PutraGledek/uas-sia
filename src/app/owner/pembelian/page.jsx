'use client';

import { useState } from 'react';
import TransactionForm from '../../components/TransactionForm';
import JournalTable from '../../components/JournalTable';

export default function PembelianPage() {
  const [pembelian, setPembelian] = useState([]);
  const [jurnal, setJurnal] = useState([]);

  const handleNewTransaction = (transaction) => {
    // Add new purchase
    const newPembelian = { id: pembelian.length + 1, ...transaction };
    setPembelian([...pembelian, newPembelian]);

    // Auto-generate journal entry
    const newJurnalEntry = {
      id: jurnal.length + 1,
      tanggal: transaction.date,
      akunDebit: 'Persediaan Barang',
      akunKredit: 'Utang Usaha',
      nominal: transaction.quantity * transaction.price,
      keterangan: `Pembelian ${transaction.item} dari ${transaction.supplier}`,
    };
    setJurnal([...jurnal, newJurnalEntry]);
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8 text-foreground">Halaman Pembelian</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold mb-4 text-foreground">Form Transaksi Pembelian</h2>
          <TransactionForm onSubmit={handleNewTransaction} />
        </div>
        
        <div>
          <h2 className="text-xl font-semibold mb-4 text-foreground">Daftar Pembelian</h2>
          <div className="bg-card text-card-foreground rounded-lg shadow-md overflow-hidden">
            <table className="min-w-full">
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  <th className="py-3 px-4 text-left">ID</th>
                  <th className="py-3 px-4 text-left">Supplier</th>
                  <th className="py-3 px-4 text-left">Barang</th>
                  <th className="py-3 px-4 text-left">Jumlah</th>
                  <th className="py-3 px-4 text-left">Harga</th>
                  <th className="py-3 px-4 text-left">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {/* {pembelian.map((item) => (
                  <tr key={item.id} className="hover:bg-muted">
                    <td className="py-3 px-4">{item.id}</td>
                    <td className="py-3 px-4">{item.supplier}</td>
                    <td className="py-3 px-4">{item.item}</td>
                    <td className="py-3 px-4">{item.quantity}</td>
                    <td className="py-3 px-4">Rp {item.price.toLocaleString('id-ID')}</td>
                    <td className="py-3 px-4 font-semibold">Rp {(item.quantity * item.price).toLocaleString('id-ID')}</td>
                  </tr>
                ))} */}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4 text-foreground">Jurnal Otomatis</h2>
        <div className="bg-card text-card-foreground rounded-lg shadow-md overflow-hidden">
          <JournalTable entries={jurnal} />
        </div>
      </div>
    </div>
  );
}