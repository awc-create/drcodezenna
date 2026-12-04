import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Dr. Odera Ezenna.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return <ContactClient />;
}
