"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";

export default function AddPaymentForm() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ invoiceId: "", paid: false, paidDate: "" });
  const router = useRouter();

  async function create() {
    const payload = { ...form, paidDate: form.paidDate ? new Date(form.paidDate) : null };
    await fetch("/api/expenditure/payment", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    setOpen(false);
    setForm({ invoiceId: "", paid: false, paidDate: "" });
    router.refresh();
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Add New</Button>
      </DialogTrigger>
      <DialogContent>
        <div className="space-y-3">
          <div>
            <label className="block text-sm mb-1">Invoice ID</label>
            <Input value={form.invoiceId} onChange={(e) => setForm({ ...form, invoiceId: e.target.value })} />
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" checked={form.paid} onChange={(e) => setForm({ ...form, paid: e.target.checked })} />
            <span className="text-sm">Paid</span>
          </div>
          <div>
            <label className="block text-sm mb-1">Paid Date</label>
            <Input type="date" value={form.paidDate} onChange={(e) => setForm({ ...form, paidDate: e.target.value })} />
          </div>
          <Button onClick={create}>Save</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}