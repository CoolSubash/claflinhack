// FAQSection.tsx
import { useState } from "react";
import "./faq.css";

type FAQItem = {
  question: string;
  answer: string;
};

const FAQS: FAQItem[] = [
  {
    question: "Who can participate?",
    answer:
      "HackClaflin welcomes students from any school, any major, and any skill level. Everyone is encouraged to join.",
  },
  {
    question: "Can I bring a team?",
    answer:
      "Yes! You can come with a team or form one at the event during team formation.",
  },
  {
    question: "Do I need coding experience?",
    answer:
      "Not at all. Beginners are welcome. We provide workshops, mentors, and resources to help you learn.",
  },
  {
    question: "What should I bring?",
    answer:
      "Bring your laptop, charger, student ID, and your creativity. We'll provide food and snacks.",
  },
  {
    question: "Is it free to attend?",
    answer:
      "Yes, HackClaflin is completely free for participants.",
  },
  {
    question: "Will there be food?",
    answer:
      "Yes! We provide meals, snacks, and drinks throughout the event.",
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faqSection" id="faq">
      <div className="faqContainer">
        <div className="faqHeader">
          <div className="faqKicker">FAQ</div>
          <h2 className="faqTitle">
            Frequently Asked <span>Questions</span>
          </h2>
        </div>

        <div className="faqList">
          {FAQS.map((faq, index) => (
            <div
              key={index}
              className={`faqItem ${openIndex === index ? "open" : ""}`}
            >
              <button
                className="faqQuestion"
                onClick={() => toggle(index)}
              >
                {faq.question}
                <span className="arrow">
                  {openIndex === index ? "▲" : "▼"}
                </span>
              </button>

              {openIndex === index && (
                <div className="faqAnswer">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}