// Sahne 9 — WHO: etki toksine ve miktara bağlı; hızlı ya da uzun süreli.
import React from "react";
import { AltSis, Baslik, Etiket, Hap, INTER, Kamera, KaynakEtiketi, Ortu, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tAkut = K(0, "acute poisoning"), tUzun = K(0, "long-term harm");
  const tCizgi = c[1].bas;
  const pO = eout(ilerle(t, tCizgi - 0.15, 0.6));
  const tHizli = K(1, "quickly"), tMaruz = K(1, "longer exposure");
  const pKisa = eout(ilerle(t, tHizli - 0.1, 0.6));
  const pU = eout(ilerle(t, K(1, "others"), 1.3));
  const cip = (bas: number, x: number, y: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al * sol(t, tCizgi - 0.2) }}>
        <Hap metin={metin} renk={renk} boyut={30} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 45, 1760])}>
        <Etiket t={t} bas={K(0, "toxin")} bitis={tCizgi - 0.2} capa={[640, 800]} konum={[260, 450]} metin="WHICH TOXIN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "how much")} bitis={tCizgi - 0.2} capa={[1390, 670]} konum={[1660, 470]} metin="HOW MUCH" renk={RENK.altin} />
      </Kamera>
      {cip(tAkut, 370, 210, "ACUTE POISONING", RENK.mercan)}
      {cip(tUzun, 1660, 190, "LONG-TERM HARM", RENK.lacivert)}
      <KaynakEtiketi t={t} bas={K(0, "World Health Organization")} bitis={tCizgi - 0.2} metin="World Health Organization · Mycotoxins" />
      {pO > 0 && (
        <>
          <Ortu a={0.93 * pO} />
          <Baslik t={t} bas={tCizgi + 0.1} metin="WHEN EFFECTS SHOW UP" x={960} y={260} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <line x1={300} y1={600} x2={300 + 1320 * eout(ilerle(t, tCizgi + 0.2, 0.9))} y2={600} stroke={RENK.murekkep} strokeWidth={5} />
            <line x1={320} y1={600} x2={320 + 200 * pKisa} y2={600} stroke={RENK.mercan} strokeWidth={22} strokeLinecap="round" opacity={pKisa} />
            <line x1={760} y1={600} x2={760 + 840 * pU} y2={600} stroke={RENK.altin} strokeWidth={22} strokeLinecap="round" opacity={pU > 0 ? 1 : 0} />
            <text x={1620} y={680} textAnchor="end" opacity={pO} style={{ fontFamily: INTER, fontWeight: 700, fontSize: 28, fill: RENK.gri }}>time →</text>
          </svg>
          {[[tHizli, 420, "QUICKLY", RENK.mercan], [tMaruz, 1180, "LONGER EXPOSURE", RENK.altin]].map(([b, x, m, r]) => {
            const [sc, al] = pop(t, b as number, 0.5);
            return (
              <div key={m as string} style={{ position: "absolute", left: x as number, top: 500, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
                <Hap metin={m as string} renk={r as string} boyut={36} />
              </div>
            );
          })}
        </>
      )}
      <AltSis />
    </>
  );
};

export default S09;
