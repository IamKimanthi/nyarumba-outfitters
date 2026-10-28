import type { Metadata } from "next";
import PolicyLayout from "../../components/PolicyLayout";

export const metadata: Metadata = {
  title: "Returns and Refunds | Nyarumba Outfitters",
};

export default function ReturnsPage() {
  return (
    <PolicyLayout
      eyebrow="POLICY"
      title="Returns and refunds"
      updated="October 2026"
    >
      <p>
        We want you to be happy with what we make. This page explains what
        happens if something is not right.
      </p>

      <h2>Made-to-measure and school uniform orders</h2>
      <p>
        These items are cut and sewn specially for you or your school, so we
        cannot take them back or refund them because of a change of mind. If an
        item is faulty, or is not made as we agreed, tell us within 7 days of
        receiving it. We will repair, alter or remake it at no cost to you.
      </p>

      <h2>Ready-made items from our clothing line</h2>
      <p>
        You can exchange an item for another size within 7 days of receiving it,
        as long as it is unworn, unwashed and in its original condition. If we
        cannot supply a replacement, we will refund you.
      </p>

      <h2>Damaged or wrong items</h2>
      <p>
        If your order arrives damaged or is not what you ordered, contact us
        within 48 hours of delivery and send photos on WhatsApp. We will replace
        it or refund you.
      </p>

      <h2>Deposits</h2>
      <p>
        A deposit secures your order and the fabric. It is not refundable once
        we have started cutting or sewing.
      </p>

      <h2>How refunds are paid</h2>
      <p>
        Approved refunds are paid back to you by M-Pesa or to the method you
        paid with, within 7 working days.
      </p>

      <h2>How to start a return</h2>
      <p>
        Message us on{" "}
        <a href="https://wa.me/254725640405">WhatsApp: 0725 640 405</a> with
        your name, your order details and a short description of the problem.
      </p>
    </PolicyLayout>
  );
}
