"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

export function NewsletterForm() {
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email"),
          consent: formData.get("consent") === "on",
        }),
      });
      const result = (await response.json()) as { message?: string; error?: string };
      if (!response.ok) {
        setMessage(result.error ?? "Não foi possível concluir sua inscrição.");
        return;
      }

      setMessage(result.message ?? "Inscrição confirmada.");
      form.reset();
    } catch (error) {
      console.error("Falha na solicitação da newsletter.", error);
      setMessage("Não foi possível conectar. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="newsletter-email">
        Seu e-mail
      </label>
      <div className="newsletter-input-row">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          placeholder="Seu melhor e-mail"
          required
        />
        <button type="submit" disabled={submitting}>
          {submitting ? "Enviando..." : "Inscrever-se"}
          <ArrowRight size={16} />
        </button>
      </div>
      <label className="newsletter-consent">
        <input name="consent" type="checkbox" required />
        <span>
          Aceito receber novidades por e-mail. Posso cancelar a inscrição
          quando quiser.
        </span>
      </label>
      <p className="newsletter-feedback" role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
