// Sahne 7 — benzer doymuş yağ; fark sodyum (4×) ve nitratta.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const degis = c[1].bas - 0.1;
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 25, 1840])}>
        {/* görseldeki dikey ton farkı yumuşatılır */}
        <div style={{ position: "absolute", left: 1228, top: 0, width: 420, height: 1080,
          background: "linear-gradient(to right, rgba(246,244,233,1), rgba(246,244,233,0))" }} />
        <Etiket t={t} bas={K(1, "sodium")} capa={[260, 650]} konum={[260, 900]} metin="SODIUM" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(1, "processed meat")} capa={[800, 660]} konum={[960, 420]} metin="PROCESSED MEAT" renk={RENK.lacivert} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "saturated") - 0.2} bitis={degis} metin="SATURATED FAT" x={1500} y={340} boyut={94} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "similar")} bitis={degis} vurgu="SIMILAR" not="amounts in the two" x={1500} y={430} genislik={500} />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(1, "Harvard")} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(1, "analysis")} metin={s.meta.baslik?.satirlar[0] ?? "SODIUM"} x={1500} y={190} boyut={120} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "four times")} vurgu={s.meta.baslik?.vurgu ?? "4×"} not={s.meta.baslik?.not} x={1500} y={280}
        genislik={500} boyut={150} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "half")} vurgu="+50%" not="nitrate preservative (about)" x={1500} y={600} genislik={500} />
    </>
  );
};

export default S07;
