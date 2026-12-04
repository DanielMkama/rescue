"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Info, MessageCircle, X } from "lucide-react";
import { ProjectCreator } from "@/types";
import { contactCreatorSchema, ContactCreatorInput } from "@/lib/validations/contact";
import { isDemoMode } from "@/lib/utils/demo-mode";
import { Button } from "@/components/ui/Button";

export function ContactCreatorModal({
  projectTitle,
  creator,
}: {
  projectTitle: string;
  creator: ProjectCreator;
}) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState<ContactCreatorInput | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactCreatorInput>({
    resolver: zodResolver(contactCreatorSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    setSent(null);
    reset();
  };

  const onSubmit = async (data: ContactCreatorInput) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSent(data);
  };

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen(true);
        }}
        className="w-full"
      >
        <MessageCircle className="h-4 w-4" />
        Reach out to {creator.name.split(" ")[0]}
      </Button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-900/50 p-4"
          onClick={close}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-border-subtle bg-white p-6 shadow-card sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-moss-600">
                  Reach out
                </p>
                <h3 className="mt-1 font-serif text-xl text-forest-800">
                  {creator.name}, re: &ldquo;{projectTitle}&rdquo;
                </h3>
              </div>
              <button
                aria-label="Close"
                onClick={close}
                className="rounded-full p-1 text-forest-600/60 hover:bg-cream-200 hover:text-forest-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {sent ? (
              <div className="mt-6 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-moss-600" />
                <p className="mt-3 text-sm leading-relaxed text-forest-700">
                  Your note would be sent to {creator.name} without sharing
                  your email publicly. They can reply and decide whether to
                  share contact details with you.
                </p>
                {isDemoMode && (
                  <p className="mx-auto mt-4 flex max-w-sm items-start gap-2 rounded-xl border border-gold/30 bg-gold/10 p-3 text-left text-xs text-forest-700">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    Demo mode: nothing was actually sent. Once Supabase is
                    connected, this reaches the project creator for real.
                  </p>
                )}
                <Button variant="outline" size="sm" className="mt-6" onClick={close}>
                  Close
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="text-sm font-medium text-forest-800">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    {...register("name")}
                    className="mt-1.5 w-full rounded-xl border border-border-subtle px-3.5 py-2.5 text-sm text-forest-800 focus:border-moss-500 focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-clay">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="text-sm font-medium text-forest-800">
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    {...register("email")}
                    className="mt-1.5 w-full rounded-xl border border-border-subtle px-3.5 py-2.5 text-sm text-forest-800 focus:border-moss-500 focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-clay">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="text-sm font-medium text-forest-800">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder={`Hi ${creator.name.split(" ")[0]}, I think I can help with...`}
                    {...register("message")}
                    className="mt-1.5 w-full rounded-xl border border-border-subtle px-3.5 py-2.5 text-sm text-forest-800 focus:border-moss-500 focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-clay">{errors.message.message}</p>
                  )}
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? "Sending..." : "Send message"}
                </Button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
