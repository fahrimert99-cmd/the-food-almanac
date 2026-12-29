// Sahne 32 — uyarı: ilişki, neden-sonuç değil; karıştırıcılar ve süt şirketi bağlantısı.
import React from "react";
import { BaslikBlok, Etiket, INTER, Ikon, Kamera, Liste, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(3, "Some of") - 0.15;
  const [sD, aD] = pop(t, K(3, "authors"), 0.55);
  const pD = eout(ilerle(t, K(3, "dairy company"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1800])}>
        <Etiket t={t} bas={K(2, "exercise")} capa={[800, 800]} konum={[1100, 850]} metin="EXERCISE" renk={RENK.yesil} bitis={son} />
        <Etiket t={t} bas={K(2, "diet")} capa={[900, 540]} konum={[1100, 260]} metin="DIET" renk={RENK.yesil} bitis={son} />
      </Kamera>
      <Ikon t={t} bas={K(0, "careful")} bitis={K(1, "link") - 0.1} ad="uyari" x={1520} y={400} boyut={170} zemin={RENK.altin} />
      <BaslikBlok t={t} bas={K(1, "link")} satirlar={["LINK, NOT", "PROOF"]} x={1520} y={220} boyut={112} hiza="orta" />
      <Not t={t} bas={K(1, "cause and effect")} bitis={K(2, "Cheese eaters") - 0.1} metin="not cause and effect" x={1520} y={430} boyut={40} hiza="orta" />
      <Not t={t} bas={K(2, "may differ")} bitis={son} metin="Cheese eaters may differ in:" x={1310} y={455} boyut={36} agirlik={800} />
      <Liste t={t} x={1310} y={535} aralik={96} boyut={40} genislik={560} isaret="nokta" ogeler={[
        { bas: K(2, "income"), metin: "Income", bitis: son },
        { bas: K(2, "exercise"), metin: "Exercise", bitis: son },
        { bas: K(2, "rest of their diet"), metin: "Rest of the diet", bitis: son },
      ]} />
      <div style={{ position: "absolute", left: 1520, top: 640, width: 600, transform: `translate(-50%,-50%) scale(${sD})`, opacity: aD,
        background: RENK.kagitAcik, border: `4px solid ${RENK.mercan}`, borderRadius: 28, padding: "34px 30px", textAlign: "center",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
        <div style={{ fontSize: 38 }}>Some authors also worked</div>
        <div style={{ fontSize: 48, color: RENK.mercan, opacity: pD, marginTop: 8 }}>for a dairy company</div>
      </div>
    </>
  );
};

export default S32;
