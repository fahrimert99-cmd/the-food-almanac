// Sahne 50 — uyarı işaretleri, 70 mg/dL eşiği, ağır düşüş.
import React from "react";
import { Etiket, Kamera, Liste, Baslik, VurguRozet, RENK, SP, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t2 = c[1].bas, t3 = c[2].bas;
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1780])}>
        <Etiket t={t} renk={RENK.lacivert} bas={K(1, "reading")} metin="GLUCOSE METER" capa={[640, 430]} konum={[240, 210]} />
      </Kamera>
      <div style={{ opacity: sol(t, t2 - 0.2) }}>
        <Baslik t={t} bas={0.1} metin="WARNING SIGNS" x={230} y={330} boyut={60} hiza="orta" renk={RENK.koyuYesil} />
      </div>
      <Liste t={t} x={120} y={430} genislik={340} isaret="nokta" ogeler={[
        { bas: K(0, "shaky"), metin: "Shaky", renk: RENK.mercan, bitis: t2 - 0.2 },
        { bas: K(0, "dizzy"), metin: "Dizzy", renk: RENK.mercan, bitis: t2 - 0.2 },
        { bas: K(0, "confused"), metin: "Confused", renk: RENK.mercan, bitis: t2 - 0.2 },
      ]} />
      <VurguRozet t={t} bas={K(1, "70")} vurgu="<70" not="mg/dL: low for many people" x={1690} y={270} genislik={390} boyut={160} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(2, "severe low")} vurgu="SEVERE LOW" x={1690} y={590} genislik={390} boyut={62} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(2, "treatment")} vurgu="TREAT IT" not="right away" x={1690} y={730} genislik={390} boyut={70} renk={RENK.mercan} />
    </>
  );
};

export default S50;
