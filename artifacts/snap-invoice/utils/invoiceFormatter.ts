import { Invoice } from "@/context/InvoicesContext";

function formatDate(isoDate: string): string {
  const d = new Date(isoDate);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  const hours = String(d.getHours()).padStart(2, "0");
  const minutes = String(d.getMinutes()).padStart(2, "0");
  return `${day}/${month}/${year} ${hours}:${minutes}`;
}

export function formatInvoiceText(invoice: Invoice): string {
  const separator = "----------------------------------------";
  const lines: string[] = [];

  lines.push("        *** SnapInvoice ***");
  lines.push(separator);
  lines.push(`Date        : ${formatDate(invoice.createdAt)}`);
  lines.push(`Facture N°  : ${invoice.invoiceNumber}`);
  lines.push(separator);
  lines.push(`Nom         : ${invoice.customerName}`);
  lines.push(`Téléphone   : ${invoice.customerPhone}`);
  if (invoice.customerAddress) {
    lines.push(`Adresse     : ${invoice.customerAddress}`);
  }
  if (invoice.customerCity) {
    lines.push(`Ville       : ${invoice.customerCity}`);
  }
  lines.push(separator);
  lines.push("Articles:");
  lines.push("");

  for (const item of invoice.items) {
    const lineTotal = item.price * item.quantity;
    const productLine = `- ${item.productName}`;
    const qtyPrice = `x${item.quantity} = ${lineTotal.toFixed(2)} ${invoice.currency}`;
    lines.push(`${productLine}`);
    lines.push(`  ${qtyPrice}`);
  }

  lines.push("");
  lines.push(separator);
  lines.push(`TOTAL: ${invoice.total.toFixed(2)} ${invoice.currency}`);
  lines.push(separator);
  lines.push("   Merci pour votre confiance");
  lines.push(separator);

  return lines.join("\n");
}
