// Sahne 57 — kapanış tavsiyesi: sofra görseli, altta sırayla gelen dört madde.
import React from "react";
import { Baslik, Etiket, IkonYol, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const MADDELER = [
  { ifade: "enjoy the salt", metin: "ENJOY IT", renk: RENK.yesil },
  { ifade: "use less", metin: "USE LESS", renk: RENK.yesil },
  { ifade: "getting iodine", metin: "GET IODINE", renk: RENK.yesil },
  { ifade: "talk with your doctor", metin: "ASK YOUR DOCTOR", renk: RENK.altin },
];

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [48, 27, 1824], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "the salt you like")} capa={[1320, 310]} konum={[1660, 440]} metin="YOUR SALT" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "potassium substitute")} metin="BEFORE A POTASSIUM SUBSTITUTE" x={960} y={64} boyut={60} hiza="orta" renk={RENK.lacivert} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 862, display: "flex", justifyContent: "center", gap: 24 }}>
        {MADDELER.map((m) => {
          const [sc, al] = pop(t, K(0, m.ifade), 0.5);
          return (
            <div key={m.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 14,
              whiteSpace: "nowrap", background: RENK.kagitAcik, border: `4px solid ${m.renk}`, borderRadius: 999,
              padding: "12px 30px 12px 16px", fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.murekkep,
              boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>
              <span style={{ width: 44, height: 44, borderRadius: "50%", background: m.renk, display: "flex", alignItems: "center",
                justifyContent: "center" }}><IkonYol ad="onay" boyut={28} renk="#fff" /></span>
              {m.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S57;
