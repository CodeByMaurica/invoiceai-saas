import { jsPDF } from "jspdf";
import type { Invoice } from "../types";

/**
 * Generates a polished, brand-styled InvoiceAI PDF.
 * Uses jsPDF drawing tools instead of relying on a full-page image.
 */
export function generateInvoicePDF(invoice: Invoice) {
  const doc = new jsPDF("p", "mm", "a4");

  const black = "#121212";
  const teal = "#008080";
  const darkTeal = "#006666";
  const gold = "#d4af37";
  const silver = "#c0c0c0";
  const lightGray = "#f4f4f4";
  const white = "#ffffff";

  const companyName = localStorage.getItem("companyName") || "LTM AI Studio";
  const businessEmail =
    localStorage.getItem("businessEmail") || "m.bellaphant@icloud.com";
  const businessPhone =
    localStorage.getItem("businessPhone") || "612-492-1669";
  const companyLogo = localStorage.getItem("companyLogo");

  const invoiceNumber = invoice.invoice_number || "INV-001";
  const clientName = invoice.client_name || "Client";
  const amount = Number(invoice.amount || 0).toFixed(2);
  const today = new Date().toLocaleDateString();

  // Page background
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, 210, 297, "F");

  // Header
  doc.setFillColor(18, 18, 18);
  doc.rect(0, 0, 210, 52, "F");

  // Logo
  if (companyLogo) {
    try {
      doc.addImage(companyLogo, "PNG", 13, 8, 62, 26);
    } catch (error) {
      console.error("Logo failed to load in PDF", error);
    }
  } else {
    doc.setTextColor(gold);
    doc.setFontSize(24);
    doc.text(companyName, 14, 20);
  }

  doc.setTextColor(silver);
  doc.setFontSize(9);
  doc.text("SMART INVOICING. FASTER PAYMENTS.", 14, 42);

  doc.setTextColor(gold);
  doc.setFontSize(28);
  doc.text("INVOICE", 145, 20);

  doc.setTextColor(white);
  doc.setFontSize(11);
  doc.text("Invoice #", 145, 33);
  doc.text(invoiceNumber, 170, 33);

  doc.text("Date", 145, 43);
  doc.text(today, 170, 43);

  // Gold + teal divider
  doc.setFillColor(212, 175, 55);
  doc.rect(0, 52, 125, 2, "F");

  doc.setFillColor(0, 128, 128);
  doc.rect(125, 52, 85, 2, "F");

  // From section
  doc.setTextColor(teal);
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("FROM", 14, 72);
  doc.line(14, 75, 24, 75);

  doc.setTextColor(black);
  doc.setFontSize(17);
  doc.text(companyName, 14, 88);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(`Email: ${businessEmail}`, 14, 102);
  doc.text(`Phone: ${businessPhone}`, 14, 114);
  doc.text("Location: Des Moines, Iowa, USA", 14, 126);

  // Right metadata panel
  doc.setDrawColor(229, 229, 229);
  doc.line(102, 66, 102, 132);

  doc.setTextColor(black);
  doc.setFontSize(11);

  doc.setTextColor(teal);
  doc.text("Invoice Date", 112, 72);
  doc.text("Due Date", 112, 88);
  doc.text("Status", 112, 104);

  doc.setTextColor(black);
  doc.text(today, 154, 72);
  doc.text("Due on receipt", 154, 88);

  // Status pill
  doc.setDrawColor(212, 175, 55);
  doc.roundedRect(154, 98, 31, 8, 4, 4);

  doc.setTextColor(gold);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text(invoice.status.toUpperCase(), 159, 103.5);

  // Total amount box
  doc.setFillColor(0, 102, 102);
  doc.roundedRect(112, 116, 76, 28, 3, 3, "F");

  doc.setTextColor(white);
  doc.setFontSize(11);
  doc.text("TOTAL AMOUNT", 135, 126);

  doc.setTextColor(gold);
  doc.setFontSize(21);
  doc.text(`$${amount}`, 137, 139);

  // Divider
  doc.setDrawColor(192, 192, 192);
  doc.line(14, 158, 196, 158);

  // Bill To
  doc.setTextColor(teal);
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("BILL TO", 14, 174);
  doc.line(14, 177, 27, 177);

  doc.setTextColor(black);
  doc.setFontSize(16);
  doc.text(clientName, 14, 191);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Client invoice recipient", 14, 204);

  // Invoice table
  const tableX = 14;
  const tableY = 222;
  const tableW = 182;

  doc.setFillColor(0, 102, 102);
  doc.rect(tableX, tableY, tableW, 12, "F");

  doc.setTextColor(white);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("DESCRIPTION", tableX + 6, tableY + 8);
  doc.text("QTY", tableX + 103, tableY + 8);
  doc.text("RATE", tableX + 132, tableY + 8);
  doc.text("AMOUNT", tableX + 162, tableY + 8);

  doc.setDrawColor(229, 229, 229);
  doc.rect(tableX, tableY + 12, tableW, 30);

  doc.line(tableX + 94, tableY + 12, tableX + 94, tableY + 42);
  doc.line(tableX + 124, tableY + 12, tableX + 124, tableY + 42);
  doc.line(tableX + 154, tableY + 12, tableX + 154, tableY + 42);

  const wrappedDescription = doc.splitTextToSize(invoice.description || "", 82);

  doc.setTextColor(black);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Professional Services", tableX + 6, tableY + 22);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(wrappedDescription.slice(0, 3), tableX + 6, tableY + 29);

  doc.setFontSize(11);
  doc.text("1", tableX + 106, tableY + 27);
  doc.text(`$${amount}`, tableX + 130, tableY + 27);
  doc.text(`$${amount}`, tableX + 160, tableY + 27);

  // Totals
  doc.setDrawColor(0, 102, 102);
  doc.line(124, 270, 190, 270);

  doc.setTextColor(black);
  doc.setFontSize(11);
  doc.text("SUBTOTAL", 128, 280);
  doc.text(`$${amount}`, 168, 280);

  doc.text("TAX (0%)", 128, 290);
  doc.text("$0.00", 168, 290);

  doc.setTextColor(darkTeal);
  doc.setFont("helvetica", "bold");
  doc.text("TOTAL", 128, 302);
  doc.text(`$${amount}`, 168, 302);

  // Notes/payment box will go to a clean second page if totals are too low.
  doc.addPage();

  // Second page header strip
  doc.setFillColor(18, 18, 18);
  doc.rect(0, 0, 210, 26, "F");

  doc.setTextColor(gold);
  doc.setFontSize(18);
  doc.text("InvoiceAI Summary", 14, 17);

  doc.setTextColor(silver);
  doc.setFontSize(9);
  doc.text(invoiceNumber, 160, 17);

  // Notes
  doc.setTextColor(teal);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("NOTES", 14, 50);
  doc.line(14, 53, 28, 53);

  doc.setTextColor(black);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text("Thank you for your business!", 14, 65);
  doc.text("If you have any questions, please feel free to contact us.", 14, 75);

  // Payment information box
  doc.setFillColor(244, 244, 244);
  doc.roundedRect(14, 95, 182, 42, 4, 4, "F");

  doc.setTextColor(teal);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("PAYMENT INFORMATION", 24, 110);

  doc.setTextColor(black);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Payable upon receipt.", 24, 122);
  doc.text("Payment Method: Bank Transfer / Stripe", 24, 131);

  // Footer contact row
  doc.setDrawColor(0, 102, 102);
  doc.line(14, 165, 196, 165);

  doc.setTextColor(black);
  doc.setFontSize(10);
  doc.text("Website", 20, 180);
  doc.text("www.ltm-aistudio.com", 20, 188);

  doc.text("Email", 82, 180);
  doc.text(businessEmail, 82, 188);

  doc.text("Phone", 150, 180);
  doc.text(businessPhone, 150, 188);

  doc.setFillColor(0, 102, 102);
  doc.rect(0, 284, 210, 13, "F");

  doc.setTextColor(white);
  doc.setFontSize(10);
  doc.text(`Thank you for choosing ${companyName}.`, 72, 292);

  doc.save(`${invoiceNumber}.pdf`);
}