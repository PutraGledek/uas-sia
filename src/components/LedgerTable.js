export default function LedgerTable({ entries }) {
  // Group entries by account
  const accounts = {};
  entries.forEach((entry) => {
    if (!accounts[entry.akunDebit]) {
      accounts[entry.akunDebit] = { name: entry.akunDebit, debit: 0, credit: 0 };
    }
    if (!accounts[entry.akunKredit]) {
      accounts[entry.akunKredit] = { name: entry.akunKredit, debit: 0, credit: 0 };
    }
    accounts[entry.akunDebit].debit += entry.nominal;
    accounts[entry.akunKredit].credit += entry.nominal;
  });

  const accountList = Object.values(accounts).map((account) => {
    const balance = account.debit - account.credit;
    return {
      ...account,
      balance,
      type: balance >= 0 ? 'Debit' : 'Kredit',
    };
  });

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-card text-card-foreground rounded-lg shadow-md">
        <thead className="bg-primary text-primary-foreground">
          <tr>
            <th className="py-3 px-4 text-left">Akun</th>
            <th className="py-3 px-4 text-left">Debit</th>
            <th className="py-3 px-4 text-left">Kredit</th>
            <th className="py-3 px-4 text-left">Saldo</th>
            <th className="py-3 px-4 text-left">Tipe</th>
          </tr>
        </thead>
        <tbody>
          {accountList.map((account, index) => (
            <tr key={index} className="border-b border-border hover:bg-accent hover:text-accent-foreground transition-colors duration-150">
              <td className="py-3 px-4 font-medium">{account.name}</td>
              <td className="py-3 px-4">{account.debit.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}</td>
              <td className="py-3 px-4">{account.credit.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}</td>
              <td className="py-3 px-4 font-semibold">{Math.abs(account.balance).toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}</td>
              <td className="py-3 px-4">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  account.type === 'Debit' ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'
                }`}>
                  {account.type}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}