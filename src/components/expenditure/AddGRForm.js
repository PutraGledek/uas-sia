"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";

export default function AddGRForm() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ poId: "", received: false });
  const router = useRouter();

  async function create() {
    await fetch("/api/expenditure/gr", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setOpen(false);
    setForm({ poId: "", received: false });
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
            <label className="block text-sm mb-1">PO ID</label>
            <Input value={form.poId} onChange={(e) => setForm({ ...form, poId: e.target.value })} />
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" checked={form.received} onChange={(e) => setForm({ ...form, received: e.target.checked })} />
            <span className="text-sm">Received</span>
          </div>
          <Button onClick={create}>Save</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}