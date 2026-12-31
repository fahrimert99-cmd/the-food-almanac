// Sahne 50 — güvenlik notu: kimler önce sormalı; fasulyede potasyum.
import React from "react";
import { Baslik, Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const KIMLER = [
  { ifade: "kidney disease", metin: "KIDNEY DISEASE", x: 560, y: 250 },
  { ifade: "ACE inhibitor", metin: "ACE INHIBITOR", x: 1060, y: 250 },
  { ifade: "ARB", metin: "ARB", x: 1430, y: 250 },
  { ifade: "potassium sparing", metin: "POTASSIUM-SPARING WATER PILL", x: 960, y: 350 },
];

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSor = K(0, "ask your doctor");
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
        <Etiket t={t} bas={K(0, "doctor") + 0.2} capa={[945, 780]} konum={[640, 515]} metin="DOCTOR OR PHARMACIST" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "contain potassium")} capa={[1390, 650]} konum={[1500, 480]} metin="BEANS: POTASSIUM" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={0.15} bitis={tSor - 0.1} metin="A SAFETY NOTE" x={960} y={140} boyut={84} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tSor} metin="ASK BEFORE USING THEM" x={960} y={140} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
      {KIMLER.map((k) => {
        const [sc, al] = pop(t, K(0, k.ifade), 0.45);
        const a = al * sol(t, K(1, "Beans") - 0.2);
        return (
          <div key={k.metin} style={{ position: "absolute", left: k.x, top: k.y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
            <Hap metin={k.metin} renk={RENK.mercan} boyut={30} />
          </div>
        );
      })}
      <Baslik t={t} bas={K(1, "limit it") - 0.6} metin="TOLD TO LIMIT IT? ASK." x={960} y={270} boyut={52} renk={RENK.mercan} hiza="orta" />
    </>
  );
};

export default S50;
