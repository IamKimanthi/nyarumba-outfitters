import type { Metadata } from "next";
import PolicyLayout from "../../components/PolicyLayout";

export const metadata: Metadata = {
  title: "Privacy Policy | Nyarumba Outfitters",
};

export default function PrivacyPage() {
  return (
    <PolicyLayout
      eyebrow="POLICY"
      title="Privacy policy"
      updated="October 2026"
    >
      <p>
        Nyarumba Outfitters respects your privacy. This page explains what
        information we collect and how we use it.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>Your name, phone number and email address</li>
        <li>Your delivery town or address</li>
        <li>
          Your order details and, for made-to-measure orders, your measurements
        </li>
        <li>
          Payment confirmation details from our payment provider (we do not see
          or store your card number)
        </li>
      </ul>

      <h2>Why we collect it</h2>
      <ul>
        <li>To prepare, quote, make and deliver your order</li>
        <li>To contact you about your order</li>
        <li>To confirm your payment and keep our business records</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>
        We share your details only with the people who help us fulfil your
        order, such as our payment provider and delivery partners. We do not
        sell your information.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep order records for as long as we need them for our business and
        for the law. You can ask us to delete your information at any time,
        except where we must keep it by law.
      </p>

      <h2>Cookies and your cart</h2>
      <p>
        Your shopping cart is saved in your own browser so it is still there
        when you come back. It is not sent to us until you place an order.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete the information we hold about you.
        Contact us on{" "}
        <a href="https://wa.me/254725640405">WhatsApp: 0725 640 405</a>.
      </p>
    </PolicyLayout>
  );
}
