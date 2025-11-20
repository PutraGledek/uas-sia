"use client";

// app/(dashboard)/dashboard/page.jsx
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useEffect, useState } from "react";
import axios from "axios";

export default function DashboardPage() {
  const [summary, setSummary] = useState({
    totalPO: 0,
    totalHutang: 0,
    totalPembayaran: 0,
    totalSupplier: 0,
  });

  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    async function fetchSummary() {
      const res = await axios.get("/api/dashboard/summary");
      const data = res.data;
      setSummary(data.summary);
      setChartData(data.chart);
    }
    fetchSummary();
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-blue-700">Dashboard</h1>

      {/* Ringkasan */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white shadow-md rounded-2xl border-blue-100">
          <CardHeader className="text-sm text-gray-500">Total PO</CardHeader>
          <CardContent className="text-2xl font-bold text-blue-700">{summary.totalPO}</CardContent>
        </Card>
        <Card className="bg-white shadow-md rounded-2xl border-blue-100">
          <CardHeader className="text-sm text-gray-500">Total Hutang</CardHeader>
          <CardContent className="text-2xl font-bold text-blue-700">Rp {summary.totalHutang.toLocaleString()}</CardContent>
        </Card>
        <Card className="bg-white shadow-md rounded-2xl border-blue-100">
          <CardHeader className="text-sm text-gray-500">Total Pembayaran</CardHeader>
          <CardContent className="text-2xl font-bold text-blue-700">Rp {summary.totalPembayaran.toLocaleString()}</CardContent>
        </Card>
        <Card className="bg-white shadow-md rounded-2xl border-blue-100">
          <CardHeader className="text-sm text-gray-500">Total Supplier</CardHeader>
          <CardContent className="text-2xl font-bold text-blue-700">{summary.totalSupplier}</CardContent>
        </Card>
      </div>

      {/* Grafik */}
      <Card className="p-4 bg-white shadow-md rounded-2xl border-blue-100">
        <h2 className="text-lg font-semibold mb-4 text-blue-700">Grafik Pembelian per Bulan</h2>
        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <BarChart data={chartData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="total" fill="#1d4ed8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
