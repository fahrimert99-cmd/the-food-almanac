// Sahne 9 — insan denemeleri: dondurularak kurutulmuş toz ve neden tercih edildiği.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tEasy = K(1, "easy to measure");
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [90, 50, 1740])}>
        <Etiket t={t} bas={K(1, "freeze-dried")} capa={[720, 560]} konum={[360, 390]} metin="FREEZE-DRIED POWDER" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "fake version")} capa={[1220, 500]} konum={[1610, 370]} metin="FAKE VERSION" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "human trials")} bitis={tEasy - 0.25} metin="HUMAN TRIALS" x={960} y={140} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 108, display: "flex", justifyContent: "center", gap: 28 }}>
        {[
          { bas: tEasy, metin: "EASY TO MEASURE", renk: RENK.yesil },
          { bas: K(1, "easy to store"), metin: "EASY TO STORE", renk: RENK.yesil },
          { bas: K(1, "easy to imitate"), metin: "EASY TO IMITATE", renk: RENK.altin },
        ].map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <div key={h.metin} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${h.renk}`,
              borderRadius: 999, padding: "12px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 1.5,
              color: RENK.murekkep, whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{h.metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S09;
