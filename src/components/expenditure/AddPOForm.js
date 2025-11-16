"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";

export default function AddPOForm() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ prId: "", vendor: "", amount: 0 });
  const router = useRouter();

  async function create() {
    await fetch("/api/expenditure/po", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setOpen(false);
    setForm({ prId: "", vendor: "", amount: 0 });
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
            <label className="block text-sm mb-1">PR ID</label>
            <Input value={form.prId} onChange={(e) => setForm({ ...form, prId: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm mb-1">Vendor</label>
            <Input value={form.vendor} onChange={(e) => setForm({ ...form, vendor: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm mb-1">Amount</label>
            <Input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} />
          </div>
          <Button onClick={create}>Save</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}