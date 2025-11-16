'use client';

import { useState } from 'react';

export default function TransactionForm({ onSubmit }) {
  const [supplier, setSupplier] = useState('');
  const [poNumber, setPoNumber] = useState('');
  const [date, setDate] = useState('');
  const [item, setItem] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ supplier, poNumber, date, item, quantity, price });
    // Reset form
    setSupplier('');
    setPoNumber('');
    setDate('');
    setItem('');
    setQuantity('');
    setPrice('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card text-card-foreground p-6 rounded-lg shadow-lg mb-6">
      <h2 className="text-xl font-semibold mb-4">Form Transaksi Pembelian</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="supplier" className="block text-sm font-medium text-muted-foreground mb-1">
            Supplier
          </label>
          <input
            type="text"
            id="supplier"
            value={supplier}
            onChange={(e) => setSupplier(e.target.value)}
            className="w-full p-2 border border-input rounded-md bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-ring"
            required
          />
        </div>
        <div>
          <label htmlFor="poNumber" className="block text-sm font-medium text-muted-foreground mb-1">
            Nomor PO
          </label>
          <input
            type="text"
            id="poNumber"
            value={poNumber}
            onChange={(e) => setPoNumber(e.target.value)}
            className="w-full p-2 border border-input rounded-md bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-ring"
            required
          />
        </div>
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-muted-foreground mb-1">
            Tanggal
          </label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full p-2 border border-input rounded-md bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-ring"
            required
          />
        </div>
        <div>
          <label htmlFor="item" className="block text-sm font-medium text-muted-foreground mb-1">
            Barang
          </label>
          <input
            type="text"
            id="item"
            value={item}
            onChange={(e) => setItem(e.target.value)}
            className="w-full p-2 border border-input rounded-md bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-ring"
            required
          />
        </div>
        <div>
          <label htmlFor="quantity" className="block text-sm font-medium text-muted-foreground mb-1">
            Jumlah
          </label>
          <input
            type="number"
            id="quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full p-2 border border-input rounded-md bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-ring"
            required
          />
        </div>
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-muted-foreground mb-1">
            Harga Satuan
          </label>
          <input
            type="number"
            id="price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full p-2 border border-input rounded-md bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-ring"
            required
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-4 bg-primary text-primary-foreground px-4 py-2 rounded-md hover:opacity-90 transition-opacity duration-200"
      >
        Simpan Transaksi
      </button>
    </form>
  );
}