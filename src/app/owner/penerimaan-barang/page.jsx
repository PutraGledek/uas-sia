'use client';

import axios from 'axios';
import { useState, useEffect } from 'react';

export default function PenerimaanBarangPage() {
  const [pembelian, setPembelian] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const res = await axios.get('/api/penerimaan');
      const data = res.data;
      setPembelian(data);
    }
    fetchData();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8 text-foreground">Penerimaan Barang</h1>

      <div className="bg-card text-card-foreground rounded-lg shadow-md overflow-hidden mb-8">
        <table className="min-w-full">
          <thead className="bg-primary text-primary-foreground">
            <tr>
              <th className="py-3 px-4 text-left">ID</th>
              <th className="py-3 px-4 text-left">Item</th>
              <th className="py-3 px-4 text-left">Status</th>
              <th className="py-3 px-4 text-left">Nominal</th>
              <th className="py-3 px-4 text-left">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {/* {pembelian.map((item) => (
              <tr key={item.id} className="hover:bg-muted">
                <td className="py-3 px-4">{item.id}</td>
                <td className="py-3 px-4">{item.item}</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.status === 'Diterima'
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="py-3 px-4">{`Rp ${item.total.toLocaleString()}`}</td>
                <td className="py-3 px-4">
                  {item.status === 'Belum Diterima' && (
                    <button 
                      className="bg-primary text-primary-foreground px-3 py-1 rounded-md hover:opacity-90 transition-opacity duration-200 text-sm"
                    >
                      Terima
                    </button>
                  )}
                </td>
              </tr>
            ))} */}
          </tbody>
        </table>
      </div>
    </div>
  );
}