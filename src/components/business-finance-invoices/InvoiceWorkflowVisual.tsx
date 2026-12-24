/** Fictional example of the supported estimate, invoice and payment-link workflow. */
export default function InvoiceWorkflowVisual() {
  return <div className="invoice-flow-art" role="img" aria-label="An approved estimate for NorthStar HVAC becomes an invoice and a payment is recorded.">
    <div className="invoice-flow-backdrop" />
    <div className="invoice-flow-estimate"><span>ESTIMATE #1048</span><strong>Air conditioning repair</strong><div><b>$850.00</b><em>✓ Approved</em></div></div>
    <div className="invoice-flow-document"><div className="invoice-flow-doc-head"><div><small>NORTHSTAR HVAC</small><strong>Invoice</strong></div><span>Paid</span></div><p>Prepared for <b>Daniel Carter</b></p><div className="invoice-flow-line"><span>AC repair</span><b>$650.00</b></div><div className="invoice-flow-line"><span>Replacement parts</span><b>$200.00</b></div><div className="invoice-flow-total"><span>Total</span><b>$850.00</b></div><div className="invoice-flow-link">✓ &nbsp; Paid online</div></div>
    <div className="invoice-flow-confirm"><span>✓</span><div><strong>Payment received</strong><small>$850.00 · Invoice #1082</small></div></div>
  </div>;
}
