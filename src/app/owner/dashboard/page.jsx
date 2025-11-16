export default async function DashboardPage() {
  // const [pr, po, gr, inv, pay] = await Promise.all([
  //   fetch(process.env.NEXT_PUBLIC_BASE_URL ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/expenditure/pr` : `${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/expenditure/pr`, { cache: 'no-store' }).then((r) => r.json()),
  //   fetch(process.env.NEXT_PUBLIC_BASE_URL ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/expenditure/po` : `${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/expenditure/po`, { cache: 'no-store' }).then((r) => r.json()),
  //   fetch(process.env.NEXT_PUBLIC_BASE_URL ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/expenditure/gr` : `${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/expenditure/gr`, { cache: 'no-store' }).then((r) => r.json()),
  //   fetch(process.env.NEXT_PUBLIC_BASE_URL ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/expenditure/invoice` : `${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/expenditure/invoice`, { cache: 'no-store' }).then((r) => r.json()),
  //   fetch(process.env.NEXT_PUBLIC_BASE_URL ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/expenditure/payment` : `${process.env.NEXT_PUBLIC_BASE_URL ?? ''}/api/expenditure/payment`, { cache: 'no-store' }).then((r) => r.json()),
  // ]);
  // const cards = [
  //   { label: "Total PR", value: pr.length },
  //   { label: "Total PO", value: po.length },
  //   { label: "Total GRN", value: gr.length },
  //   { label: "Total Invoice", value: inv.length },
  //   { label: "Total Payment", value: pay.length },
  // ];

  return (
    <>
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Dashboard Sistem Informasi Akuntansi</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card text-card-foreground p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-muted-foreground">Total Pembelian</h2>
          <p className="text-2xl font-bold text-foreground">Rp 15.000.000</p>
        </div>
        <div className="bg-card text-card-foreground p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-muted-foreground">Total Hutang</h2>
          <p className="text-2xl font-bold text-foreground">Rp 5.000.000</p>
        </div>
        <div className="bg-card text-card-foreground p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-muted-foreground">Transaksi Terakhir</h2>
          <p className="text-2xl font-bold text-foreground">12 November 2023</p>
        </div>
        <div className="bg-card text-card-foreground p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-muted-foreground">Jumlah Jurnal</h2>
          <p className="text-2xl font-bold text-foreground">42</p>
        </div>
      </div>

      <div className="bg-card text-card-foreground p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Jurnal Umum</h2>
        {/* <JournalTable entries={journalEntries} /> */}
      </div>

      <div className="bg-card text-card-foreground p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Buku Besar</h2>
        {/* <LedgerTable entries={journalEntries} /> */}
      </div>
    </div>
    {/* <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {cards.map((c) => (
        <div key={c.label} className="rounded-md border border-neutral-200 p-4 bg-white text-black">
          <div className="text-sm">{c.label}</div>
          <div className="text-2xl font-semibold">{c.value}</div>
        </div>
      ))}
    </div> */}
    </>
  );
}