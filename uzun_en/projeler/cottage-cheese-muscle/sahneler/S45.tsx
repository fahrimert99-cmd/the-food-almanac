// Sahne 45 — probiyotik: "live and active cultures" ibaresi.
import React from "react";
import { ANTON, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, Etiket, Not } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "live") - 0.05, 0.55);
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [40, 30, 1850], [110, 80, 1720])}>
        <Etiket t={t} bas={K(1, "cottage cheese")} capa={[760, 680]} konum={[330, 920]} metin="COTTAGE CHEESE" renk={RENK.altin} />
      </Kamera>
      <Not t={t} bas={K(0, "probiotics")} metin="Want probiotics? Look for:" x={720} y={70} hiza="orta" genislik={700} boyut={38} agirlik={800} />
      {al > 0 && (
        <div style={{ position: "absolute", left: 720, top: 140, transform: `translateX(-50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
          background: "#FCF8EC", border: `5px solid ${RENK.yesil}`, borderRadius: 24, padding: "10px 40px 14px", fontFamily: ANTON,
          fontSize: 66, color: RENK.koyuYesil, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>“LIVE AND ACTIVE CULTURES”</div>
      )}
      <Not t={t} bas={K(1, "Not every")} metin="Not every tub has them" x={720} y={270} hiza="orta" genislik={600} boyut={36} agirlik={800} renk={RENK.mercan} />
    </>
  );
};

export default S45;
