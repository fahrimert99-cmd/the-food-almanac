// Sahne 40 — ölçülen kalori: ons başına ~129, standart yöntem ~170.
import React from "react";
import { BaslikBlok, CubukGrafik, Etiket, Hap, KaynakEtiketi, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const t129 = K(1, "129"), t170 = K(1, "170");
  const [sc, al] = pop(t, K(1, "18"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1810])}>
        <Etiket t={t} bas={K(1, "whole almonds")} capa={[420, 500]} konum={[330, 270]} metin="WHOLE ALMONDS" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(0, "good news")} satirlar={b.satirlar} x={1430} y={150} boyut={96} hiza="orta" />
      <div style={{ position: "absolute", left: 1430, top: 330, transform: `translate(-50%, 0) scale(${sc})`, opacity: al }}>
        <Hap metin="18 HEALTHY ADULTS" renk={RENK.altin} />
      </div>
      <CubukGrafik t={t} bas={t129} x={1040} y={520} w={780} h={310} maks={185} birimEtiketi="calories per ounce" cubuklar={[
        { etiket: "MEASURED", deger: 129, metin: "≈ 129", renk: RENK.yesil, bas: t129 - 0.05 },
        { etiket: "STANDARD METHOD", deger: 170, metin: "≈ 170", renk: "#8A8A92", bas: t170 - 0.05 },
      ]} />
      <Not t={t} bas={t170 + 0.9} metin={b.not!} x={1430} y={896} hiza="orta" boyut={28} genislik={700} />
    </>
  );
};

export default S40;
