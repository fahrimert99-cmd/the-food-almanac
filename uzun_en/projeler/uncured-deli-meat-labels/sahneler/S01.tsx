// Sahne 1 — "uncured" paketi: sağdaki boş kâğıtta Consumer Reports sonucu.
import React from "react";
import { BaslikBlok, Baslik, Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTest = K(1, "Consumer Reports");
  const [sa, aa] = pop(t, K(1, "essentially"), 0.55);
  const [sn, an] = pop(t, K(1, "nitrite"), 0.5);
  const [sb, ab] = pop(t, K(1, "nitrate"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "deli meat")} capa={[520, 520]} konum={[300, 290]} metin="DELI MEAT" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} bas={tTest} />
      <Baslik t={t} bas={K(0, "marked")} bitis={tTest - 0.2} metin="MARKED" x={1490} y={390} boyut={60} renk={RENK.gri} hiza="orta" />
      <Baslik t={t} bas={K(0, "uncured")} bitis={tTest - 0.2} metin="“UNCURED”?" x={1490} y={530} boyut={130} renk={RENK.koyuYesil} hiza="orta" />
      <BaslikBlok t={t} bas={tTest} satirlar={["UNCURED VS", "CURED"]} x={1490} y={180} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "31")} vurgu="31" not="deli meats tested" x={1490} y={405} genislik={380} boyut={120} />
      <div style={{ position: "absolute", left: 1490, top: 700, transform: `translate(-50%, -50%) scale(${sa})`, opacity: aa }}>
        <Hap metin="SAME ON AVERAGE" renk={RENK.altin} boyut={36} />
      </div>
      <div style={{ position: "absolute", left: 1360, top: 810, transform: `translate(-50%, -50%) scale(${sn})`, opacity: an }}>
        <Hap metin="NITRITE" renk={RENK.mercan} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 1630, top: 810, transform: `translate(-50%, -50%) scale(${sb})`, opacity: ab }}>
        <Hap metin="NITRATE" renk={RENK.yesil} boyut={32} />
      </div>
    </>
  );
};

export default S01;
