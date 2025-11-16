export default function JournalTable({ entries }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-card text-card-foreground rounded-lg shadow-md">
        <thead className="bg-primary text-primary-foreground">
          <tr>
            <th className="py-3 px-4 text-left">ID</th>
            <th className="py-3 px-4 text-left">Tanggal</th>
            <th className="py-3 px-4 text-left">Akun Debit</th>
            <th className="py-3 px-4 text-left">Akun Kredit</th>
            <th className="py-3 px-4 text-left">Nominal</th>
            <th className="py-3 px-4 text-left">Keterangan</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.id} className="border-b border-border hover:bg-accent hover:text-accent-foreground transition-colors duration-150">
              <td className="py-3 px-4">{entry.id}</td>
              <td className="py-3 px-4">{entry.tanggal}</td>
              <td className="py-3 px-4">{entry.akunDebit}</td>
              <td className="py-3 px-4">{entry.akunKredit}</td>
              <td className="py-3 px-4">{entry.nominal.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}</td>
              <td className="py-3 px-4">{entry.keterangan}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}