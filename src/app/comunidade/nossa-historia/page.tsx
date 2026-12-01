import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, Lede, PageHeader, Photo, Section, SectionTitle } from "@/components/ui";
import { site } from "@/content/site";
import { capitulosAntes, capitulosDepois, fechoHistoria, introHistoria, origemDoNome, type Capitulo, type Marco } from "@/content/historia";

export const metadata: Metadata = {
  title: "Nossa história",
  description:
    "De 1998 aos dias de hoje: as reuniões nas casas, os acampamentos, a origem do nome Divina Providência, as obras sociais e o reconhecimento pela Igreja.",
  alternates: { canonical: "/comunidade/nossa-historia" },
};

/** Um marco da linha do tempo — mesmo desenho da linha do tempo de /comunidade (filete e ponto dourados). */
function MarcoItem({ m }: { m: Marco }) {
  return (
    <li className="relative pb-14 last:pb-0">
      <span className="absolute -left-[2.45rem] top-2 h-3 w-3 rounded-full border-2 border-gold bg-paper" aria-hidden="true" />
      <p className="font-display text-[2.2rem] leading-none text-gold-deep tabular">{m.year}</p>
      {m.when && <p className="mt-2 text-sm font-medium text-ink-soft">{m.when}</p>}
      <h3 className="mt-2 font-display text-[1.6rem] leading-tight">{m.title}</h3>
      <div className="mt-3 max-w-[62ch] space-y-4 leading-relaxed text-ink-soft">
        {m.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {m.carisma && (
        <div className="mt-6 max-w-[62ch]">
          <blockquote className="border-l-2 border-gold pl-6 font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)] leading-snug text-ink">
            <p>“{site.carisma}”</p>
          </blockquote>
          <p className="mt-6 text-ink-soft">
            E a inspiração que move tudo o que a comunidade faz:{" "}
            <em className="font-display text-[1.3rem] not-italic text-gold-deep">{site.motto}</em>
          </p>
        </div>
      )}
      {m.photo && (
        <figure className="mt-8 max-w-[62ch]">
          <Photo photo={m.photo.key} sizes="(min-width: 1024px) 40vw, 100vw" reveal className="aspect-[16/10] rounded-[var(--radius-lg)]" />
          <figcaption className="mt-3 text-sm text-ink-soft">{m.photo.caption}</figcaption>
        </figure>
      )}
    </li>
  );
}

/** Capítulo: título fixo à esquerda (com foto do acervo) e marcos à direita. */
function CapituloSection({ c }: { c: Capitulo }) {
  const titleId = `${c.id}-titulo`;
  return (
    <Section tone={c.tone} id={c.id} labelledBy={titleId}>
      <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
          <SectionTitle id={titleId} lead={c.lead} accent={c.accent} />
          <Lede className="mt-6">{c.lede}</Lede>
          {c.photo && (
            <figure className="mt-10">
              <Photo photo={c.photo.key} sizes="(min-width: 1024px) 32vw, 100vw" reveal className="aspect-[4/3] rounded-[var(--radius-lg)]" />
              <figcaption className="mt-3 text-sm text-ink-soft">{c.photo.caption}</figcaption>
            </figure>
          )}
        </div>
        <ol className="relative border-l border-gold/70 pl-8">
          {c.marcos.map((m) => (
            <MarcoItem key={m.year + m.title} m={m} />
          ))}
        </ol>
      </div>
    </Section>
  );
}

export default function Page() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Nossa comunidade", href: "/comunidade" }, { label: "Nossa história" }]}
        lead="Nossa"
        accent="história."
        intro={introHistoria}
        photo="seniorRoda"
      />

      {capitulosAntes.map((c) => (
        <CapituloSection key={c.id} c={c} />
      ))}

      {/* A origem do nome — momento de destaque, na faixa dourada */}
      <Section tone="night" id="o-nome" labelledBy="o-nome-titulo">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <SectionTitle id="o-nome-titulo" lead="Por que" accent="Divina Providência." tone="dark" />
            <dl className="mt-10 space-y-6 border-t border-gold-night/25 pt-8">
              {origemDoNome.significado.map((s) => (
                <div key={s.termo}>
                  <dt className="font-display text-[1.6rem] leading-none text-gold-night">{s.termo}</dt>
                  <dd className="mt-2 text-on-night-soft">{s.texto}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-on-night-soft">{origemDoNome.fecho}</p>
          </div>
          <div>
            <div className="max-w-[62ch] space-y-5 text-[1.08rem] leading-relaxed text-on-night-soft">
              {origemDoNome.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <blockquote className="mt-10 max-w-[62ch] border-l-2 border-gold-night pl-6 font-display text-[clamp(1.4rem,1.1rem+1.1vw,1.95rem)] italic leading-snug text-on-night">
              <p>{origemDoNome.sonho}</p>
            </blockquote>
          </div>
        </div>
      </Section>

      {capitulosDepois.map((c) => (
        <CapituloSection key={c.id} c={c} />
      ))}

      {/* Fecho: a missão e o significado do logotipo */}
      <Section tone="sand" id="missao" labelledBy="missao-titulo">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-20">
          <div>
            <SectionTitle id="missao-titulo" lead="Uma história de fé," accent="serviço e transformação." />
            <div className="mt-8 max-w-[62ch] space-y-5 text-[1.08rem] leading-relaxed text-ink-soft">
              {fechoHistoria.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/comunidade">Conhecer a comunidade</ButtonLink>
              <ButtonLink href="/acampamentos" variant="ghost">Participar de um acampamento</ButtonLink>
            </div>
          </div>
          <div className="rounded-[var(--radius-xl)] bg-paper p-8 md:p-10">
            <h3 className="font-display text-[1.6rem] leading-tight">O que o nosso símbolo diz</h3>
            <Image src="/brand/logo-simbolo.png" alt="Símbolo da Comunidade Divina Providência: um peixe vermelho sobre duas alianças douradas entrelaçadas" width={589} height={488} sizes="180px" className="mt-6 h-auto w-40" />
            <dl className="mt-6 space-y-5">
              {fechoHistoria.logo.map((l) => (
                <div key={l.termo}>
                  <dt className="font-display text-[1.3rem] leading-tight text-gold-deep">{l.termo}</dt>
                  <dd className="mt-1 text-ink-soft">{l.texto}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>
    </>
  );
}
