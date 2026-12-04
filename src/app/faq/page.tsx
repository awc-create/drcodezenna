import FaqClient from "./FaqClient";

export const metadata = {
  title: "FAQs",
  alternates: { canonical: "/faq/" },
  description: "Answers to common questions about Dr. Odera Ezenna, teaching, the blog and the newsletter.",
};

export default function FaqPage() {
  return <FaqClient />;
}
