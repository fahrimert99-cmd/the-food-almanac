// Sahne 37 — glisemik indeks: sade yaklaşık 27, tatlandırılmış yaklaşık 41.
import React from "react";
import { BaslikBlok, CubukGrafik, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik!;
  const t27 = K(1, "27"), t41 = K(1, "41");
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [30, 20, 1800])}>
        <Etiket t={t} bas={K(0, "plain")} capa={[560, 800]} konum={[230, 620]} metin="PLAIN YOGURT" renk={RENK.yesil} bitis={c[2].bas - 0.2} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "plain has an edge")} satirlar={b.satirlar} x={1500} y={170} boyut={84} hiza="orta" />
      <CubukGrafik t={t} bas={t27 - 0.05} x={1200} y={470} w={620} h={330} maks={48} birimEtiketi="average glycemic index"
        cubuklar={[
          { etiket: "Plain", deger: 27, metin: "≈27", renk: RENK.yesil, bas: t27 - 0.05 },
          { etiket: "Sweetened", deger: 41, metin: "≈41", renk: RENK.mercan, bas: t41 - 0.05 },
        ]} />
      <Not t={t} bas={c[2].bas} metin="Lower = a gentler rise" x={1510} y={885} hiza="orta" boyut={40} agirlik={800} genislik={700} renk={RENK.koyuYesil} />
    </>
  );
};

export default S37;
