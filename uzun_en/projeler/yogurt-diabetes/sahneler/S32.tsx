// Sahne 32 — iddia bütün yoğurdu kapsar; bitkisel alternatifleri kapsamaz.
import React from "react";
import { Baslik, Etiket, INTER, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBitki = K(1, "plant-based");
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [40, 25, 1840], [70, 45, 1780])}>
        <Etiket t={t} bas={tBitki} capa={[1500, 480]} konum={[1500, 280]} metin="PLANT-BASED: NOT COVERED" renk={RENK.mercan} />
        <Ikon t={t} bas={K(1, "cover")} ad="carpi" x={1500} y={850} boyut={110} zemin={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "whole food")} metin="YOGURT AS A WHOLE FOOD" x={960} y={130} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      {[{ ifade: "fat", metin: "ANY FAT", x: 440 }, { ifade: "sugar", metin: "ANY SUGAR", x: 840 }].map((h) => {
        const [sc, al] = pop(t, K(1, h.ifade), 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: 830, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
            background: RENK.kagitAcik, border: `4px solid ${RENK.altin}`, borderRadius: 999, padding: "12px 36px", fontFamily: INTER,
            fontWeight: 800, fontSize: 34, letterSpacing: 2, color: RENK.murekkep, whiteSpace: "nowrap" }}>{h.metin}</div>
        );
      })}
    </>
  );
};

export default S32;
