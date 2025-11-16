'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'Purchase Request', href: '/expenditure/purchase-request' },
  { name: 'Purchase Order', href: '/expenditure/purchase-order' },
  { name: 'Goods Receipt', href: '/expenditure/receive-goods' },
  { name: 'Invoice', href: '/expenditure/invoice' },
  { name: 'Payment', href: '/expenditure/payment' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-card text-card-foreground shadow p-4 h-screen sticky top-0">
      <nav>
        <ul className="space-y-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`block py-2 px-4 rounded-md transition-colors duration-200 ${isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'}`}>
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}