import { Armchair, Coffee, PackageCheck, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

const inclusions = [
  { icon: PackageCheck, title: "Descartáveis completos", text: "Itens descartáveis da sala clínica incluídos na locação." },
  { icon: Coffee, title: "Recepção acolhedora", text: "Bebidas e guloseimas para receber seus pacientes com conforto." },
];
const extras = [
  { icon: ShieldCheck, title: "Ultrassom", label: "Locação opcional" },
  { icon: ShieldCheck, title: "Jato de bicarbonato", label: "Locação opcional" },
  { icon: ShieldCheck, title: "Fotopolimerizador", label: "Locação opcional" },
];
export function Experience() {
  return <section id="experience" data-nav-theme="light" className="bg-[#E8E4DF] py-24 md:py-32">
    <div className="section-shell">
      <FadeIn className="mb-12 max-w-3xl"><span className="editorial-label">ESTRUTURA COMPLETA</span><h2 className="section-title mt-4">Tudo organizado para você focar <em className="italic text-[#B28A67]">exclusivamente no paciente.</em></h2></FadeIn>
      <div className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
        <FadeIn><article className="h-full border border-[#D0C7BE] border-t-2 border-t-[#B28A67] bg-[#F7F5F2] p-7 md:p-10"><span className="text-[9px] uppercase tracking-[.2em] text-[#B28A67]">Incluso na locação</span><h3 className="mt-3 text-3xl">Uma base pronta para o seu dia.</h3><div className="mt-8 grid gap-5 sm:grid-cols-2">{inclusions.map(({ icon: Icon, title, text }) => <div key={title} className="flex gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D0C7BE] text-[#B28A67]"><Icon size={18} strokeWidth={1.5} /></span><div><h4 className="font-medium text-[#514B46]">{title}</h4><p className="mt-1 text-xs leading-5 text-[#7A7069]">{text}</p></div></div>)}</div></article></FadeIn>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <FadeIn delay={.08}><article className="h-full border border-[#D0C7BE] bg-[#F7F5F2] p-7 md:p-8"><div className="flex items-start justify-between gap-3"><div><span className="text-[9px] uppercase tracking-[.2em] text-[#7A7069]">Periféricos</span><h3 className="mt-2 text-2xl">Recursos adicionais</h3></div><span className="whitespace-nowrap bg-[#E8E4DF] px-2 py-1.5 text-[8px] uppercase tracking-[.13em] text-[#514B46]">Locação opcional</span></div><ul className="mt-5 space-y-3">{extras.map(({ icon: Icon, title }) => <li key={title} className="flex items-center gap-3 border-t border-[#D0C7BE]/70 pt-3 text-sm text-[#514B46]"><Icon size={15} strokeWidth={1.5} className="text-[#B28A67]" />{title}</li>)}</ul></article></FadeIn>
          <FadeIn delay={.16}><article className="h-full border border-[#D0C7BE] bg-[#F7F5F2] p-7 md:p-8"><div className="flex items-start justify-between gap-3"><div><span className="text-[9px] uppercase tracking-[.2em] text-[#7A7069]">Organização pessoal</span><h3 className="mt-2 text-2xl">Locker individual</h3></div><Armchair size={20} strokeWidth={1.4} className="text-[#B28A67]" /></div><p className="mt-4 text-xs leading-6 text-[#7A7069]">Armário individual com chave própria, localizado em sala monitorada — praticidade e tranquilidade para manter seus materiais seguros entre um atendimento e outro.</p><span className="mt-5 inline-block border border-[#D0C7BE] px-3 py-2 text-[8px] uppercase tracking-[.15em] text-[#514B46]">Disponível para locação</span></article></FadeIn>
        </div>
      </div>
    </div>
  </section>;
}
