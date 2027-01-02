// Sahne 48 — 65 yaş üstü için gıda zehirlenmesi riski.
import React from "react";
import { BaslikBlok, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Termometre kadranındaki uydurma rakamlar temiz bir kadranla örtülür.
const Kadran = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <circle cx={596} cy={210} r={101} fill="#F6EED8" stroke="#302822" strokeWidth={2} />
    {Array.from({ length: 40 }, (_, i) => {
      const a = (i / 40) * Math.PI * 2, r = i % 5 ? 88 : 78;
      return <line key={i} x1={596 + Math.cos(a) * r} y1={210 + Math.sin(a) * r} x2={596 + Math.cos(a) * 97} y2={210 + Math.sin(a) * 97}
        stroke="#302822" strokeWidth={i % 5 ? 1.5 : 3} />;
    })}
    <line x1={596} y1={210} x2={590} y2={122} stroke="#A8322A" strokeWidth={5} strokeLinecap="round" />
    <circle cx={596} cy={210} r={13} fill="#9A9A9A" stroke="#302822" strokeWidth={3} />
  </svg>
);

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "Nearly half");
  const haplar = [
    { bas: K(0, "immune system"), metin: "IMMUNE SYSTEM", x: 1340 },
    { bas: K(0, "organs"), metin: "ORGANS", x: 1680 },
  ];
  const aNot = eout(ilerle(t, K(0, "clear harmful germs"), 0.5)) * sol(t, gec - 0.3);
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 14, 1830])}><Kadran /></Kamera>
      {/* kadranı kapatmasın diye sağa kaydırıldı */}
      {s.meta.etiket && <div style={{ position: "absolute", left: 820, top: 0, width: 800 }}><KaynakEtiketi t={t} metin={s.meta.etiket} /></div>}
      <BaslikBlok t={t} bas={K(0, "65")} satirlar={s.meta.baslik!.satirlar} x={1500} y={250} boyut={130} hiza="orta" renkler={[RENK.lacivert]} />
      <Not t={t} bas={K(0, "higher risk")} metin="higher food poisoning risk" x={1500} y={335} hiza="orta" genislik={800} boyut={44} renk={RENK.mercan} agirlik={800} />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: 520, opacity: al * sol(t, gec - 0.3),
            transform: `translate(-50%,0) scale(${sc})` }}><Hap metin={h.metin} renk={RENK.altin} boyut={30} /></div>
        );
      })}
      <div style={{ opacity: aNot }}>
        <Not t={t} bas={K(0, "clear harmful germs")} metin="don't clear germs as well as before" x={1500} y={620} hiza="orta" genislik={800} boyut={36} />
      </div>
      <VurguRozet t={t} bas={gec} vurgu="NEARLY HALF" not="end up in the hospital" x={1500} y={490} genislik={600} boyut={104} renk={RENK.mercan} />
      <Not t={t} bas={K(1, "older adults")} metin="older adults with certain confirmed foodborne infections" x={1500} y={720} hiza="orta" genislik={580} boyut={34} />
    </>
  );
};

export default S48;
