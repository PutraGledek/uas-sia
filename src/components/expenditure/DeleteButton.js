"use client";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/button";

export default function DeleteButton({ endpoint, id }) {
  const router = useRouter();
  async function remove() {
    await fetch(endpoint, { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    router.refresh();
  }
  return (
    <Button variant="destructive" onClick={remove}>Delete</Button>
  );
}