import type { Metadata } from "next";
import PolicyLayout from "../../components/PolicyLayout";

export const metadata: Metadata = {
  title: "Terms of Service | Nyarumba Outfitters",
};

export default function TermsPage() {
  return (
    <PolicyLayout
      eyebrow="POLICY"
      title="Terms of service"
      updated="October 2026"
    >
      <p>
        By placing an order with Nyarumba Outfitters, you agree to these terms.
      </p>

      <h2>Quotes and prices</h2>
      <p>
        All prices are in Kenya shillings (KES). A written quote is valid for
        the period stated on it. Prices for made-to-measure and uniform orders
        depend on the fabric, design and quantity.
      </p>

      <h2>Orders and deposits</h2>
      <p>
        An order is confirmed once we have agreed the details with you and
        received any deposit. Deposits are described in our{" "}
        <a href="/returns">returns and refunds policy</a>.
      </p>

      <h2>Delivery times</h2>
      <p>
        We agree a delivery date with you when you place your order and work to
        it. Delays caused by late measurements, late payment or changes to the
        order may move the date.
      </p>

      <h2>Delivery</h2>
      <p>
        We deliver countrywide. Delivery fees depend on your location and are
        confirmed before you pay.
      </p>

      <h2>Payments</h2>
      <p>
        You can pay by M-Pesa or other methods we show at checkout. Payments are
        handled securely by our payment provider.
      </p>

      <h2>Our liability</h2>
      <p>
        We take care with every order. Our responsibility for any item is
        limited to repairing, remaking or refunding it as described in our
        returns policy.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of Kenya.</p>

      <h2>Contact</h2>
      <p>
        <a href="https://wa.me/254725640405">WhatsApp: 0725 640 405</a>.
        Crescent Business Stalls, Uhuru Market, Shop B12, Nairobi.
      </p>
    </PolicyLayout>
  );
}
