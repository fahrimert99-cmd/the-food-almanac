import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Soğutucudaki paket solda; sağda 65 yaş üstü payı
const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const son = K(1, "According") - 0.3;
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1780])}>
        {/* paketteki sahte yazılı etiket: boş etiketle örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="470,520 611,483 640,514 503,547" fill="#F1ECDD" stroke="#4A4038" strokeWidth={2.5} strokeLinejoin="round" />
        </svg>
        <Etiket t={t} bas={K(0, "Listeria")} capa={[660, 560]} konum={[1020, 430]} metin="LISTERIA RISK" renk={RENK.mercan} bitis={son} />
        <Etiket t={t} bas={K(0, "cold refrigerator")} capa={[800, 760]} konum={[930, 860]} metin="CAN GROW IN THE COLD"
          renk={RENK.lacivert} />
      </Kamera>
      <Panel a={eout(ilerle(t, son, 0.6))} genislik={760} />
      <KaynakEtiketi t={t} bas={K(1, "Centers")} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(1, "more than half") - 0.3} satirlar={b.satirlar} x={1560} y={210} boyut={140} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "half")} vurgu={b.vurgu!} not={b.not} x={1560} y={490} genislik={500} boyut={150} renk={RENK.mercan} />
    </>
  );
};

export default S38;
