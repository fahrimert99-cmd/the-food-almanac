// Sahne 41 — Kuzey Karolina çalışması: fırın / buharda / mikrodalga tatlı patates.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "growers'"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 66, 1800])}>
        <Etiket t={t} bas={K(0, "baked flesh")} capa={[330, 640]} konum={[350, 505]} metin="BAKED FLESH" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "steamed")} capa={[960, 640]} konum={[960, 505]} metin="STEAMED" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "microwaved")} capa={[1580, 640]} konum={[1560, 505]} metin="MICROWAVED" renk={RENK.lacivert} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "North Carolina")} satirlar={["NORTH CAROLINA STUDY"]} x={960} y={190} boyut={78} hiza="orta" />
      <Not t={t} bas={K(0, "popular orange")} metin="a popular orange sweet potato" x={960} y={250} hiza="orta" genislik={900} bitis={K(0, "64") - 0.5} />
      <VurguRozet t={t} bas={K(0, "64")} vurgu="64" not="middle value · baked" x={960} y={250} boyut={96} genislik={360} />
      <div style={{ position: "absolute", left: 960, top: 915, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <div style={{ whiteSpace: "nowrap", background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "14px 32px",
          fontFamily: INTER, fontWeight: 800, fontSize: 30 }}>Sweet potato growers’ group helped fund it</div>
      </div>
    </>
  );
};

export default S41;
