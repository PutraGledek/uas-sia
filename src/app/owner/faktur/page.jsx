import prisma from "@/lib/prisma";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import AddInvoiceForm from "@/components/expenditure/AddInvoiceForm";
import DeleteButton from "@/components/expenditure/DeleteButton";

export default async function InvoicePage() {
  const items = await prisma.invoice.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Invoice List</h1>
        <AddInvoiceForm />
      </div>
      <Table>
        <THead>
          <TR>
            <TH>GR ID</TH>
            <TH>Invoice No</TH>
            <TH>Amount</TH>
            <TH>Action</TH>
          </TR>
        </THead>
        <TBody>
          {items.map((i) => (
            <TR key={i.id}>
              <TD>{i.grId}</TD>
              <TD>{i.invoiceNo}</TD>
              <TD>{i.amount}</TD>
              <TD>
                <DeleteButton endpoint="/api/expenditure/invoice" id={i.id} />
              </TD>
            </TR>
          ))}
        </TBody>
      </Table>
    </div>
  );
}