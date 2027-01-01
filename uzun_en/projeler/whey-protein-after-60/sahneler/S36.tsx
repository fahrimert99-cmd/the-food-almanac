// Sahne 36 — eklenen şeker: bazı tozlarda ölçek başına 23 g.
import React from "react";
import { AbsoluteFill, Baslik, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={K(1, "very little")} capa={[1000, 560]} konum={[820, 240]} metin="SOME HAVE LITTLE" renk={RENK.yesil} boyut={30} />
        <Etiket t={t} bas={K(1, "carry")} capa={[500, 320]} konum={[240, 200]} metin="OTHERS: A LOT" renk={RENK.mercan} boyut={30} />
      </Kamera>
      {/* görselin sağdaki keskin kenarını kâğıtla yumuşat */}
      <AbsoluteFill style={{ background: `linear-gradient(to right, ${kagit(0)} 1060px, ${kagit(1)} 1240px)` }} />
      <Baslik t={t} bas={K(0, "added")} metin={b.satirlar[0]} x={1550} y={270} boyut={92} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "23")} vurgu={b.vurgu!} not={b.not} x={1550} y={370} genislik={500} boyut={150} renk={RENK.mercan} />
      <Not t={t} bas={K(1, "up to")} metin="Up to, per scoop" x={1550} y={660} hiza="orta" genislik={500} boyut={30} />
      <Not t={t} bas={K(2, "blood sugar")} metin="Watching blood sugar? Check this" x={1550} y={760} hiza="orta" genislik={660} boyut={30}
        renk={RENK.koyuYesil} agirlik={800} />
      <KaynakEtiketi t={t} metin="Harvard Health" bas={K(1, "Harvard")} />
    </>
  );
};

export default S36;
