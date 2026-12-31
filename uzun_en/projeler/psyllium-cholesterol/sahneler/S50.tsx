// Sahne 50 — ilaçlarla arayı aç (yaklaşık 2 saat).
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// küçültülmüş görselin kenarını gizlemek için kâğıt rengi yumuşak çerçeve (görsel koordinatı)
const KENAR = (
  <>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, background: "#FBFAFB", mixBlendMode: "multiply" }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, boxShadow: `inset 0 0 60px 40px ${RENK.kagit}` }} />
  </>
);

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/50" sinirla={false} pencere={kameraYolu(t, s.sure, [70, -150, 2340], [90, -130, 2240])}>
        {KENAR}
        <Etiket t={t} bas={K(1, "gel")} capa={[1350, 640]} konum={[1330, 130]} metin="PSYLLIUM GEL" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "medicines")} capa={[400, 650]} konum={[560, 60]} metin="MEDICINES" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(1, "leave a gap")} metin={m.baslik!.satirlar[0]} x={1590} y={290} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(2, "two hours") - 0.05} vurgu={m.baslik!.vurgu!} not="common advice" x={1590} y={390} genislik={440} />
      <Not t={t} bas={K(2, "some medicines")} metin="Some medicines need longer" x={1590} y={650} hiza="orta" genislik={480} boyut={36} />
      <Not t={t} bas={K(2, "ask your")} metin="Ask your pharmacist" x={1590} y={780} hiza="orta" genislik={480} boyut={40} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S50;
