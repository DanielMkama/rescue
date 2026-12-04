import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Does it cost anything to attend?",
    answer:
      "No. Rescue Day is free, whether you're bringing a project or coming to help. There's never a fee to participate, and nobody pays anyone for the help exchanged there.",
  },
  {
    question: "My project is too big or heavy to bring. What do I do?",
    answer:
      "Bring photos, video, or just the part that's giving you trouble (a stuck component, a problem piece of wood, a printed draft). You can also describe it on your registration so contributors know what to expect before they arrive.",
  },
  {
    question: "What if nobody there can help with my specific project?",
    answer:
      "Every Rescue Day draws a different mix of people. If no one on the day has the exact skill you need, you can still post your project on the platform afterward so people who weren't able to make it can reach out.",
  },
  {
    question: "Can I just come to help, without a project of my own?",
    answer:
      "Yes. Plenty of people come only to offer time, tools or skills. You're welcome even if you have nothing unfinished of your own.",
  },
  {
    question: "Are kids welcome?",
    answer:
      "Yes, accompanied by an adult. It's a public community hall or makerspace, not a worksite with heavy machinery running unsupervised, but please use judgment around any tools in use.",
  },
  {
    question: "Is there a limit on how many people can come?",
    answer:
      "Each venue has a capacity, shown on the event card above. Once an event is full you can join the waitlist, and we'll let you know if a spot opens up.",
  },
];

export function Faq() {
  return (
    <div className="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-white">
      {faqs.map((faq) => (
        <details key={faq.question} className="group p-5 sm:p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-forest-800 marker:content-none">
            {faq.question}
            <ChevronDown className="h-4 w-4 shrink-0 text-moss-500 transition-transform group-open:rotate-180" />
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-forest-600/80">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
