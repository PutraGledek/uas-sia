"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";

export default function KartuHutangSupplierPage() {
  const { id } = useParams();
  const [data, setData] = useState({ ledger: [], saldo_akhir: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await axios.get(`/api/supplier/${id}/kartu-hutang`);
        if (!cancelled) setData(res.data || { ledger: [], saldo_akhir: 0 });
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [id]);

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Kartu Hutang Supplier</h1>

      <div className="bg-white rounded-xl shadow p-4">
        <div className="flex justify-between items-center mb-4">
          <div className="text-sm text-gray-600">Supplier ID: {id}</div>
          <div className="text-sm">
            Saldo Akhir: <span className="font-semibold">Rp {Number(data.saldo_akhir || 0).toLocaleString("id-ID")}</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-blue-50">
                <th className="border p-2 text-left">Tanggal</th>
                <th className="border p-2 text-left">Jenis</th>
                <th className="border p-2 text-left">Ref</th>
                <th className="border p-2 text-right">Debit</th>
                <th className="border p-2 text-right">Kredit</th>
                <th className="border p-2 text-right">Saldo</th>
              </tr>
            </thead>
            <tbody>
              {data.ledger.map((row, i) => (
                <tr key={i} className="hover:bg-blue-100">
                  <td className="border p-2">{new Date(row.tanggal).toLocaleDateString("id-ID")}</td>
                  <td className="border p-2">{row.jenis}{row.status ? ` (${row.status})` : ""}</td>
                  <td className="border p-2">{row.ref || "-"}</td>
                  <td className="border p-2 text-right">Rp {Number(row.debit || 0).toLocaleString("id-ID")}</td>
                  <td className="border p-2 text-right">Rp {Number(row.credit || 0).toLocaleString("id-ID")}</td>
                  <td className="border p-2 text-right">Rp {Number(row.saldo || 0).toLocaleString("id-ID")}</td>
                </tr>
              ))}
              {data.ledger.length === 0 && (
                <tr>
                  <td className="border p-2 text-center" colSpan={6}>Tidak ada data</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

