"use client";

import { useState } from "react";
import styles from "./Faq.module.scss";

// Written from what the site itself says. Edit freely as real questions come in.
const faqs = [
  {
    question: "Who is Dr. Odera Ezenna?",
    answer:
      "Dr. Odera Ezenna, also known as Dr. Code, is a writer, editor and educator whose work sits where education and writing meet. The Biography page and CV have the full story.",
  },
  {
    question: "Where can I find the CV?",
    answer: "Use the CV link in the menu at the top of every page. It opens the latest CV as a PDF.",
  },
  {
    question: "What does Dr. Ezenna teach?",
    answer:
      "The Teaching page lists courses, seminars and workshops. Select any card to read more about it.",
  },
  {
    question: "Can I invite Dr. Ezenna to speak, teach or edit?",
    answer:
      "Yes. Send a short note through the Contact page with what you have in mind, the dates and the audience, and you will get a reply.",
  },
  {
    question: "What is Dr Codes Times?",
    answer:
      "It is the blog, laid out like a newspaper. On a computer you can turn its pages; on a phone the articles are listed one after another.",
  },
  {
    question: "How do I get new posts by email?",
    answer:
      "Fill in the Stay updated box on the home page and choose Blog, Teaching or both. You will get an email when something new is published.",
  },
  {
    question: "How do I unsubscribe?",
    answer:
      "Every email has an unsubscribe link at the bottom. One click and you will stop receiving updates.",
  },
];

export default function FaqClient() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  return (
    <div className={styles.wrapper}>
      <h1>Frequently Asked Questions</h1>
      <p className={styles.lede}>Quick answers about the site, teaching and the newsletter.</p>
      <div className={styles.accordion}>
        {faqs.map((item, index) => (
          <div key={index} className={styles.item}>
            <button
              className={styles.question}
              onClick={() => toggle(index)}
              aria-expanded={openIndex === index}
            >
              {item.question}
              <span className={styles.icon}>{openIndex === index ? "−" : "+"}</span>
            </button>
            <div className={`${styles.answer} ${openIndex === index ? styles.open : ""}`}>
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
