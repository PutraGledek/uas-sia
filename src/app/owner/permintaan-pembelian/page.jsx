import prisma from "@/lib/prisma";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import AddPRForm from "@/components/expenditure/AddPRForm";
import DeleteButton from "@/components/expenditure/DeleteButton";

export default async function PRPage() {
  const items = await prisma.purchaseRequest.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Purchase Request</h1>
        <AddPRForm />
      </div>
      <Table>
        <THead>
          <TR>
            <TH>Item</TH>
            <TH>Quantity</TH>
            <TH>Status</TH>
            <TH>Action</TH>
          </TR>
        </THead>
        <TBody>
          {items.map((i) => (
            <TR key={i.id}>
              <TD>{i.item}</TD>
              <TD>{i.quantity}</TD>
              <TD>{i.status}</TD>
              <TD>
                <DeleteButton endpoint="/api/expenditure/pr" id={i.id} />
              </TD>
            </TR>
          ))}
        </TBody>
      </Table>
    </div>
  );
}