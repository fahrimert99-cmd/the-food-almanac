// Sahne 31 — üç yıkama: musluk suyu, çamaşır suyu çözeltisi, ~%1 karbonatlı su.
import React from "react";
import { BaslikBlok, Img, Kamera, Not, RENK, SP, VurguRozet, INTER, kameraYolu, kelimeZamani, pop, staticFile } from "../kutuphane";

const Ad: React.FC<{ t: number; bas: number; metin: string; x: number; renk: string }> = ({ t, bas, metin, x, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: 820, transform: `translateX(-50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
      fontSize: 30, letterSpacing: 1.5, color: RENK.lacivert }}>{metin}</div>
  );
};

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKarsi = K(0, "compared"), tSu = K(0, "plain tap water"), tCamasir = K(0, "bleach solution");
  const tPaket = K(0, "packing houses"), tSoda = K(0, "about 1 percent");
  const tSure = K(1, "2 minutes"), tSektor = K(1, "industry");
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1860])}>
        {/* ikinci kâsenin kopyası: üçüncü yıkama */}
        <div style={{ position: "absolute", left: 1220, top: 320, width: 600, height: 500, overflow: "hidden" }}>
          <Img src={staticFile("img/tam/31.jpg")} style={{ position: "absolute", left: -665, top: -320, width: 1920, height: 1080 }} />
        </div>
        <Ad t={t} bas={tSu} metin="PLAIN TAP WATER" x={385} renk={RENK.lacivert} />
        <Ad t={t} bas={tCamasir} metin="BLEACH SOLUTION" x={928} renk={RENK.mercan} />
        <Ad t={t} bas={tSoda} metin="~1% BAKING SODA" x={1483} renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={tKarsi} satirlar={s.meta.baslik?.satirlar ?? ["THREE WASHES"]} x={960} y={170} boyut={120} hiza="orta" />
      <Not t={t} bas={tPaket} metin="like those used in packing houses" x={925} y={900} hiza="orta" genislik={700} boyut={28} bitis={tSure - 0.1} />
      <VurguRozet t={t} bas={tSure} vurgu="2 MIN" x={925} y={250} genislik={300} boyut={80} renk={RENK.mercan} />
      <Not t={t} bas={tSektor} metin="what industry typically does" x={925} y={900} hiza="orta" genislik={700} boyut={30} agirlik={800} />
    </>
  );
};

export default S31;
