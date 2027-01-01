// Sahne 15 — 2005 Wisconsin çalışması: tavuk ve kıyma, üç bakteri.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])}>
        <Etiket t={t} bas={K(0, "whole chickens")} capa={[520, 420]} konum={[260, 370]} metin="WHOLE CHICKEN" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "ground beef")} capa={[820, 690]} konum={[1130, 870]} metin="GROUND BEEF" renk={RENK.mercan} />
      </Kamera>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
      <Baslik t={t} bas={K(0, "2005")} metin="2005" x={60} y={180} boyut={110} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "University")} metin="University of Wisconsin" x={64} y={250} boyut={30} agirlik={800} />
      <Not t={t} bas={K(0, "deliberately seeded")} metin="DELIBERATELY SEEDED WITH" x={1000} y={40} boyut={28} renk={RENK.altin} hiza="orta" agirlik={800} />
      <div style={{ position: "absolute", left: 1000, top: 100, transform: "translateX(-50%)", display: "flex", gap: 22 }}>
        {([[0, "Salmonella", "SALMONELLA"], [0, "E.", "E. COLI"], [1, "staph", "STAPH"]] as const).map(([n, ifade, metin]) => {
          const [sc, al] = pop(t, K(n, ifade), 0.5);
          return (
            <div key={metin} style={{ opacity: al, transform: `scale(${sc})` }}>
              <Hap metin={metin} renk={RENK.mercan} boyut={30} />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S15;
