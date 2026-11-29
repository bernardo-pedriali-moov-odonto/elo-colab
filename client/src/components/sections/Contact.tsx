import { FormEvent, useState } from "react";
import { ArrowUpRight, Check, LoaderCircle, MessageCircle } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";
import { validDdds } from "@shared/leads";

type LeadForm = { name: string; phone: string; specialty: string; interest: string };
const emptyForm: LeadForm = { name: "", phone: "", specialty: "", interest: "" };
function formatPhone(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits ? `(${digits}` : "";
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return digits.length <= 10
    ? `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`
    : `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function Contact() {
  const [form, setForm] = useState<LeadForm>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof LeadForm, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  function update<K extends keyof LeadForm>(key: K, value: LeadForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    if (status === "error") setStatus("idle");
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: typeof errors = {};
    const nameParts = form.name.trim().split(/\s+/).filter(Boolean);
    if (nameParts.length < 2 || form.name.trim().length < 3 || form.name.trim().length > 150) next.name = "Informe seu nome completo (nome e sobrenome).";
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (phoneDigits.length !== 11 || !validDdds.has(phoneDigits.slice(0, 2)) || phoneDigits[2] !== "9") next.phone = "Informe um celular brasileiro válido com DDD.";
    if (form.specialty.trim().length > 150) next.specialty = "Use até 150 caracteres.";
    if (!siteConfig.interestOptions.includes(form.interest as (typeof siteConfig.interestOptions)[number])) next.interest = "Selecione seu interesse principal.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus("sending");
    setServerError("");
    try {
      const response = await fetch(import.meta.env.VITE_LEADS_ENDPOINT || "/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name.trim(), phone: form.phone, specialty: form.specialty.trim(), interest: form.interest }),
      });
      const result = await response.json().catch(() => ({})) as { message?: string; field?: string; id?: string | number };
      if (response.status === 201) setStatus("success");
      else {
        if (result.field && result.field in form) setErrors((current) => ({ ...current, [result.field as keyof LeadForm]: result.message || "Verifique este campo." }));
        setServerError(result.message || "Não foi possível enviar seus dados. Tente novamente.");
        setStatus("error");
      }
    } catch {
      setServerError("Não foi possível conectar agora. Tente novamente ou fale com a equipe pelo WhatsApp.");
      setStatus("error");
    }
  }
  const summary = `Olá! Sou ${form.name.trim()}${form.specialty ? `, ${form.specialty}` : ""}. Tenho interesse em: ${form.interest}. Meu WhatsApp é ${form.phone}. Gostaria de agendar uma visita ao ELO CoLab.`;
  const fieldClass = "mt-2 w-full border border-[#D0C7BE] bg-[#F7F5F2] px-4 py-3 text-sm text-[#514B46] outline-none transition focus:border-[#B28A67] focus:ring-1 focus:ring-[#B28A67]/35";

  return <section id="contact" data-nav-theme="light" className="border-t border-[#D0C7BE] bg-[#E8E4DF] py-24 md:py-32">
    <div className="section-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
      <FadeIn><span className="editorial-label">AGENDE UMA VISITA</span><h2 className="section-title mt-5 max-w-lg">Vamos encontrar o formato certo para a sua <em className="italic text-[#B28A67]">rotina clínica.</em></h2><p className="mt-6 max-w-md text-sm leading-7 text-[#7A7069]">Conte um pouco sobre o que procura. A equipe ELO CoLab entra em contato para combinar os próximos passos.</p><p className="mt-10 border-l border-[#B28A67] pl-4 text-xs leading-6 text-[#514B46]">Atendimento direto com pessoas, sem chatbot.</p></FadeIn>
      <FadeIn delay={.1}><div className="border border-[#D0C7BE] bg-white p-6 shadow-[0_16px_45px_rgba(81,75,70,.07)] md:p-10">
        {status === "success" ? <div role="status" aria-live="polite" className="py-8 text-center"><span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E8E4DF] text-[#B28A67]"><Check size={22} /></span><h3 className="mt-5 text-3xl">Recebemos seu pedido.</h3><p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#7A7069]">Obrigado, {form.name.split(" ")[0]}. Nossa equipe entrará em contato para combinar sua visita.</p><a href={whatsappUrl(summary)} target="_blank" rel="noreferrer" className="elo-cta mt-7 inline-flex items-center gap-3 bg-[#514B46] px-5 py-4 text-[9px] uppercase tracking-[.14em] text-[#F7F5F2] hover:bg-[#B28A67]"><MessageCircle size={15} />Enviar resumo pelo WhatsApp</a><button type="button" onClick={() => { setForm(emptyForm); setStatus("idle"); }} className="mx-auto mt-5 block text-xs text-[#7A7069] underline underline-offset-4">Enviar outro pedido</button></div>
        : <><div className="mb-7"><span className="text-[9px] uppercase tracking-[.2em] text-[#B28A67]">UM BOM COMEÇO</span><h3 className="mt-2 text-3xl">Agendar uma visita</h3><p className="mt-2 text-xs text-[#7A7069]">Campos com * são obrigatórios.</p></div>
          <form noValidate onSubmit={submit} className="space-y-5">
            <div><label htmlFor="lead-name" className="text-[10px] uppercase tracking-[.13em] text-[#514B46]">Nome completo <span aria-hidden="true">*</span></label><input id="lead-name" name="name" autoComplete="name" maxLength={150} required value={form.name} onChange={(e) => update("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className={fieldClass} placeholder="Seu nome e sobrenome" />{errors.name && <p id="name-error" role="alert" className="mt-1 text-xs text-[#B28A67]">{errors.name}</p>}</div>
            <div><label htmlFor="lead-phone" className="text-[10px] uppercase tracking-[.13em] text-[#514B46]">WhatsApp <span aria-hidden="true">*</span></label><input id="lead-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required value={form.phone} onChange={(e) => update("phone", formatPhone(e.target.value))} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : "phone-hint"} className={fieldClass} placeholder="(11) 99999-9999" />{errors.phone ? <p id="phone-error" role="alert" className="mt-1 text-xs text-[#B28A67]">{errors.phone}</p> : <p id="phone-hint" className="mt-1 text-[10px] text-[#7A7069]">Celular com 11 dígitos e DDD.</p>}</div>
            <div className="grid gap-5 sm:grid-cols-2"><div><label htmlFor="lead-specialty" className="text-[10px] uppercase tracking-[.13em] text-[#514B46]">Especialidade</label><input id="lead-specialty" name="specialty" maxLength={150} value={form.specialty} onChange={(e) => update("specialty", e.target.value)} aria-invalid={!!errors.specialty} aria-describedby={errors.specialty ? "specialty-error" : undefined} className={fieldClass} placeholder="Ex.: Implantodontia" />{errors.specialty && <p id="specialty-error" role="alert" className="mt-1 text-xs text-[#B28A67]">{errors.specialty}</p>}</div><div><label htmlFor="lead-interest" className="text-[10px] uppercase tracking-[.13em] text-[#514B46]">Interesse principal <span aria-hidden="true">*</span></label><select id="lead-interest" name="interest" required value={form.interest} onChange={(e) => update("interest", e.target.value)} aria-invalid={!!errors.interest} aria-describedby={errors.interest ? "interest-error" : undefined} className={fieldClass}><option value="">Selecione uma opção</option>{siteConfig.interestOptions.map((option) => <option key={option} value={option}>{option}</option>)}</select>{errors.interest && <p id="interest-error" role="alert" className="mt-1 text-xs text-[#B28A67]">{errors.interest}</p>}</div></div>
            {serverError && <p role="alert" aria-live="polite" className="border border-[#B28A67]/50 bg-[#E8E4DF] p-3 text-xs leading-5 text-[#514B46]">{serverError}</p>}
            <button type="submit" disabled={status === "sending"} className="elo-cta flex w-full items-center justify-center gap-3 bg-[#514B46] px-6 py-4 text-[10px] uppercase tracking-[.16em] text-[#F7F5F2] transition-colors hover:bg-[#B28A67] disabled:cursor-wait disabled:opacity-70">{status === "sending" ? <><LoaderCircle size={16} className="animate-spin" /> Enviando...</> : <>Agendar uma visita <ArrowUpRight size={15} /></>}</button>
          </form></>}
      </div></FadeIn>
    </div>
  </section>;
}
