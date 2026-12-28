// Sahne 29 — sonuçlar: daha sık, yumuşak, hacimli; lif ve meyvenin bütünü.
import React from "react";
import { Etiket, INTER, IkonYol, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(0, "more frequent"), metin: "MORE FREQUENT" },
    { bas: K(0, "softer"), metin: "SOFTER" },
    { bas: K(0, "bulkier"), metin: "BULKIER" },
  ];
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [90, 50, 1740])}>
        <Etiket t={t} bas={K(2, "fiber matters")} metin="FIBER" renk={RENK.yesil} capa={[780, 550]} konum={[470, 850]} />
        <Etiket t={t} bas={K(2, "other parts")} metin="OTHER PARTS TOO?" renk={RENK.altin} capa={[1010, 560]} konum={[1420, 870]} />
      </Kamera>
      <div style={{ position: "absolute", left: 0, right: 0, top: 70, display: "flex", justifyContent: "center", gap: 30 }}>
        {ogeler.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 14,
              background: RENK.kagitAcik, border: `4px solid ${RENK.yesil}`, borderRadius: 999, padding: "12px 34px 12px 24px",
              fontFamily: INTER, fontWeight: 800, fontSize: 36, letterSpacing: 1.5, color: RENK.murekkep,
              boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>
              <IkonYol ad="onay" boyut={38} renk={RENK.yesil} />
              {o.metin}
            </div>
          );
        })}
      </div>
      <Not t={t} bas={K(1, "later trials")} metin="Fits later trials in younger adults" x={960} y={172} boyut={36} hiza="orta" genislik={900} />
    </>
  );
};

export default S29;
