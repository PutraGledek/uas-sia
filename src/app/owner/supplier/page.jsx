"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import moment from "moment";

import DataTable from "@/components/ui/datatable";
import Button from "@/components/ui/button";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";

export default function SupplierListPage() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalSupplier, setModalSupplier] = useState(null);
    const [modalLoading, setModalLoading] = useState(false);
    const [modalLedger, setModalLedger] = useState({ ledger: [], saldo_akhir: 0 });

    async function fetchList() {
        setLoading(true);
        try {
            const res = await axios.get("/api/supplier");
            setData(res.data || []);
        } catch (err) {
            console.error(err);
            setData([]);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchList();
    }, []);

    const columns = [
        { key: "id", label: "No" },
        { key: "nama", label: "Nama Supplier" },
        { key: "telp", label: "Telepon" },
        { key: "saldo_hutang", label: "Saldo Hutang" },
        { key: "created_at", label: "Tanggal Input" },
        { key: "kartu_hutang", label: "Kartu Hutang" },
        { key: "action", label: "Aksi" },
    ];

    const rows = data.map((s, i) => ({
        id: i + 1,
        nama: s.nama,
        telp: s.telp,
        saldo_hutang: `Rp ${Number(s.saldo_hutang || 0).toLocaleString("id-ID")}`,
        created_at: moment(s.created_at).format("DD/MM/YYYY"),
        kartu_hutang: (
            <Button variant="secondary" onClick={() => openKartuHutang(s)}>
                Kartu Hutang
            </Button>
        ),
        action: (
            <Link href={`/owner/supplier/${s.id}`} className="text-blue-600 hover:underline">
                Detail
            </Link>
        ),
    }));

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-semibold text-blue-700">Daftar Supplier</h1>
                <Link href="/owner/supplier/create">
                    <Button variant="primary">Tambah Supplier</Button>
                </Link>
            </div>

            {loading ? (
                <div className="bg-white p-6 shadow rounded-lg">Loading...</div>
            ) : (
                <DataTable columns={columns} data={rows} />
            )}

            {modalOpen && (
                <Dialog open={modalOpen} onOpenChange={setModalOpen}>
                    <DialogContent>
                        <DialogTitle>Kartu Hutang Supplier</DialogTitle>
                        <DialogDescription>
                            {modalSupplier ? `${modalSupplier.nama} (Saldo Akhir: Rp ${Number(modalLedger.saldo_akhir || 0).toLocaleString('id-ID')})` : ''}
                        </DialogDescription>
                        <div className="mt-4">
                            {modalLoading ? (
                                <div>Loading...</div>
                            ) : (
                                (() => {
                                    const cols = [
                                        { key: 'tanggal', label: 'Tanggal' },
                                        { key: 'jenis', label: 'Jenis' },
                                        { key: 'ref', label: 'Ref' },
                                        { key: 'debit', label: 'Debit' },
                                        { key: 'credit', label: 'Kredit' },
                                        { key: 'saldo', label: 'Saldo' },
                                    ];
                                    const rows = (modalLedger.ledger || []).map((r) => ({
                                        tanggal: new Date(r.tanggal).toLocaleDateString('id-ID'),
                                        jenis: r.jenis,
                                        ref: r.ref,
                                        debit: r.debit ? `Rp ${Number(r.debit).toLocaleString('id-ID')}` : '-',
                                        credit: r.credit ? `Rp ${Number(r.credit).toLocaleString('id-ID')}` : '-',
                                        saldo: `Rp ${Number(r.saldo || 0).toLocaleString('id-ID')}`,
                                    }));
                                    return <DataTable columns={cols} data={rows} />;
                                })()
                            )}
                        </div>
                        <div className="mt-4 text-right">
                            <DialogClose asChild>
                                <Button variant="primary">Tutup</Button>
                            </DialogClose>
                        </div>
                    </DialogContent>
                </Dialog>
            )}
        </div>
    );
}
    async function openKartuHutang(supplier) {
        try {
            setModalSupplier(supplier);
            setModalOpen(true);
            setModalLoading(true);
            const res = await axios.get(`/api/supplier/${supplier.id}/kartu-hutang`);
            setModalLedger(res.data || { ledger: [], saldo_akhir: 0 });
        } catch (err) {
            console.error(err);
            setModalLedger({ ledger: [], saldo_akhir: 0 });
        } finally {
            setModalLoading(false);
        }
    }
