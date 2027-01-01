// Sahne 13 — beslenme anketi: boş kâğıt üzerinde anket maddeleri.
import React from "react";
import { Etiket, IkonYol, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, Baslik } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const maddeler = [
    { bas: K(0, "ate"), metin: "WHAT YOU EAT" },
    { bas: K(0, "drank"), metin: "WHAT YOU DRINK" },
    { bas: K(0, "cola"), metin: "COLA" },
    { bas: K(0, "carbonated"), metin: "OTHER FIZZY DRINKS" },
  ];
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [20, 20, 1880], [60, 50, 1780])}>
        <Etiket t={t} bas={K(0, "cola")} capa={[1230, 300]} konum={[1660, 250]} metin="COLA" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "questionnaire")} metin="FOOD QUESTIONNAIRE" x={70} y={180} boyut={78} renk={RENK.lacivert} />
      {maddeler.map((m, i) => {
        const p = eout(ilerle(t, m.bas, 0.45));
        return (
          <div key={m.metin} style={{ position: "absolute", left: 450, top: 530 + i * 80, opacity: p, transform: `translateX(${(1 - p) * -24}px)`,
            display: "flex", alignItems: "center", gap: 16, background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 14,
            padding: "8px 24px 8px 14px", fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert, whiteSpace: "nowrap" }}>
            <IkonYol ad="onay" boyut={36} renk={RENK.yesil} />{m.metin}
          </div>
        );
      })}
    </>
  );
};

export default S13;
