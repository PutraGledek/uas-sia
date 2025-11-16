"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";

export default function AddPRForm() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ item: "", quantity: 1, status: "Pending" });
  const router = useRouter();

  async function create() {
    await fetch("/api/expenditure/pr", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setOpen(false);
    setForm({ item: "", quantity: 1, status: "Pending" });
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
            <label className="block text-sm mb-1">Item</label>
            <Input value={form.item} onChange={(e) => setForm({ ...form, item: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm mb-1">Quantity</label>
            <Input type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })} />
          </div>
          <div>
            <label className="block text-sm mb-1">Status</label>
            <Input value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} />
          </div>
          <Button onClick={create}>Save</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}