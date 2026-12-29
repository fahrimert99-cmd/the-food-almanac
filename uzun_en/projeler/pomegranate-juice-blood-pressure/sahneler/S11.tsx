// Sahne 11 — 2001 İsrail çalışması: günde 50 mL, iki hafta, üst sayı ~%5 düştü.
import React from "react";
import { BaslikBlok, Baslik, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kagit, kameraYolu,
  kelimeZamani } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDoz = K(0, "small daily dose"), tHafta = K(0, "two weeks");
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])}>
        {/* ölçü kabındaki sahte rakamlar örtülür */}
        <div style={{ position: "absolute", left: 562, top: 505, width: 108, height: 182,
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, #4A1024 70%, rgba(74,16,36,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "50 milliliters")} capa={[600, 560]} konum={[980, 360]} metin="50 mL A DAY" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(0, "quarter cup")} capa={[640, 650]} konum={[1050, 790]} metin="UNDER ¼ CUP" renk={RENK.altin} />
      </Kamera>
      {/* sağ taraf düz kâğıt */}
      <div style={{ position: "absolute", left: 1190, top: 0, bottom: 0, width: 730,
        background: `linear-gradient(to right, ${kagit(0)}, ${kagit(1)} 12%)` }} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "2001")} bitis={tHafta - 0.3} metin="2001" x={1560} y={280} boyut={170} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "Israel")} bitis={tHafta - 0.3} metin="Researchers in Israel" x={1560} y={390} hiza="orta" boyut={40} genislik={640} />
      <Baslik t={t} bas={K(0, "high blood pressure")} bitis={tHafta - 0.3} metin="PATIENTS WITH" x={1560} y={550} boyut={58} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "high blood pressure") + 0.15} bitis={tHafta - 0.3} metin="HIGH BLOOD PRESSURE" x={1560} y={630} boyut={58} renk={RENK.mercan} hiza="orta" />
      <Not t={t} bas={tDoz} bitis={tHafta - 0.3} metin="a small daily dose" x={1560} y={690} hiza="orta" boyut={34} genislik={640} />
      <BaslikBlok t={t} bas={tHafta} satirlar={b.satirlar} x={1560} y={280} boyut={130} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "5 percent")} vurgu={b.vurgu!} not={b.not} x={1560} y={420} genislik={560} boyut={180} />
      <Not t={t} bas={K(1, "top number")} metin="TOP NUMBER" x={1560} y={720} hiza="orta" boyut={40} agirlik={800} genislik={600} />
    </>
  );
};

export default S11;
