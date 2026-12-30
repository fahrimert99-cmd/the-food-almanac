// Sahne 28 — 74 çalışmalık derleme: ağırlık çalışmasıyla küçük kazanç.
import React from "react";
import { Baslik, BaslikBlok, Etiket, INTER, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// kapak üstündeki sahte yazıları kapak rengiyle ört
const Yama: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h,
    background: "radial-gradient(closest-side, #F6EFDC 70%, rgba(246,239,220,0) 100%)" }} />
);

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const t74 = K(1, "74");
  const aK = eout(ilerle(t, K(1, "A review"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Yama x={285} y={180} w={160} h={70} />
        <Yama x={420} y={108} w={140} h={55} />
        <Yama x={625} y={140} w={90} h={55} />
        <Yama x={505} y={128} w={170} h={66} />
        <Etiket t={t} bas={K(1, "extra protein")} capa={[850, 800]} renk={RENK.yesil} konum={[1150, 770]} metin="EXTRA PROTEIN" bitis={K(2, "In people") - 0.2} />
        <Etiket t={t} bas={K(1, "strength training")} capa={[770, 672]} renk={RENK.yesil} konum={[1060, 600]} metin="STRENGTH TRAINING" />
      </Kamera>
      <div style={{ position: "absolute", right: 60, top: 120, opacity: aK, display: "flex", alignItems: "center", gap: 14,
        background: RENK.lacivert, borderRadius: 999, padding: "12px 28px 12px 20px", color: "#fff", fontFamily: INTER, fontWeight: 800, fontSize: 22 }}>
        <span style={{ width: 14, height: 14, borderRadius: "50%", background: RENK.altin }} />{s.meta.etiket}
      </div>
      <BaslikBlok t={t} bas={K(0, "more protein")} bitis={t74 - 0.3} satirlar={["MORE PROTEIN:", "DOES IT HELP?"]} x={1420} y={330} boyut={96} hiza="orta" />
      <Baslik t={t} bas={t74} metin={b.satirlar[0]} x={1420} y={290} boyut={130} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "small gains")} metin="Small gains in lean mass," x={1420} y={390} boyut={42} hiza="orta" genislik={800} agirlik={800} />
      <Not t={t} bas={K(1, "small gains") + 0.2} metin="with strength training" x={1420} y={445} boyut={36} hiza="orta" genislik={800} />
      <Not t={t} bas={K(2, "65 and older")} metin="AGE 65 AND OLDER" x={1420} y={530} boyut={30} hiza="orta" genislik={600} agirlik={800} />
      <VurguRozet t={t} bas={K(2, "1.2")} vurgu="1.2–1.6" not="grams per kilogram" x={1600} y={575} boyut={110} genislik={500} />
    </>
  );
};

export default S28;
