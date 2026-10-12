import Image from 'next/image';

const paymentMarks = [
  { label: 'Visa', file: 'visa' },
  { label: 'Mastercard', file: 'master' },
  { label: 'American Express', file: 'american_express' },
  { label: 'Discover', file: 'discover' },
  { label: 'PayPal', file: 'paypal' },
  { label: 'Apple Pay', file: 'apple_pay' },
] as const;

export function PaymentIcons() {
  return (
    <ul className="payment-marks" aria-label="Payment marks" role="list">
      {paymentMarks.map(({ label, file }) => (
        <li key={label} aria-label={label} className="payment-mark">
          <Image src={`/products/payment-marks/${file}.svg`} alt="" width={76} height={48} unoptimized />
        </li>
      ))}
    </ul>
  );
}
