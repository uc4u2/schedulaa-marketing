export default function PaymentScene() {
  return (
    <div className="payment-art" role="img" aria-label="Illustration of an approved estimate becoming an invoice and a successful $850 payment">
      <div className="payment-document">
        <div className="payment-approved">✓ &nbsp; Estimate approved</div>
        <header><span className="payment-logo">✦</span><div><strong>NorthStar HVAC</strong><small className="payment-estimate">Estimate #1048</small><small className="payment-invoice">Invoice #1082</small></div><span className="payment-awaiting">Awaiting payment</span><span className="payment-paid">Paid</span></header>
        <p>Prepared for<br /><strong>Daniel Carter</strong></p>
        <div className="payment-line"><span>AC Repair</span><b>$650.00</b></div>
        <div className="payment-line"><span>Replacement Parts</span><b>$200.00</b></div>
        <div className="payment-total"><strong>Total</strong><b>$850.00</b></div>
        <div className="payment-action"><span className="payment-create">Create invoice</span><span className="payment-send">Send payment link</span><span className="payment-sent">Payment link sent ✓</span><span className="payment-complete">Payment received ✓</span></div>
      </div>
      <div className="payment-phone">
        <div className="payment-checkout"><strong>NorthStar HVAC</strong><p>Air Conditioning Repair</p><small>Amount due</small><b>$850.00</b><div className="payment-card">▰<br />•••• ••••</div><span>Pay $850.00</span><small>Secure checkout</small></div>
        <div className="payment-phone-success"><i>✓</i><strong>Payment successful</strong><small>$850.00 · NorthStar HVAC</small></div>
      </div>
      <div className="payment-received"><i>✓</i> $850.00 payment received</div>
    </div>
  );
}
