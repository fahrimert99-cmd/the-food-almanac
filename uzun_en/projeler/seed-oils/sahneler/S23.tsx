// Sahne 23
import React from "react";
import { BaslikBlok, Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const hap = (bas: number, metin: string, renk: string, x: number, y: number, bitis = 1e9) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, opacity: al * sol(t, bitis), transform: `translate(-50%, -50%) scale(${sc})` }}>
        <Hap metin={metin} renk={renk} boyut={30} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [20, 20, 1860], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "Heart attacks")} bitis={K(2, "Cochrane")} capa={[470, 430]} konum={[700, 130]} metin="HEART" renk={RENK.mercan} />
      </Kamera>
      {hap(K(0, "Cholesterol"), "CHOLESTEROL", RENK.altin, 1500, 190, c[1].bas - 0.1)}
      <BaslikBlok t={t} bas={K(1, "Heart attacks")} satirlar={s.meta.baslik!.satirlar} x={1500} y={200} boyut={112} hiza="orta" />
      {hap(K(2, "15 trials"), "15 TRIALS", RENK.lacivert, 1320, 450)}
      {hap(K(2, "56,000"), "56,000+ ADULTS", RENK.lacivert, 1675, 450)}
      {hap(K(2, "saturated fat"), "LESS SATURATED FAT", RENK.altin, 1500, 545)}
      <VurguRozet t={t} bas={K(2, "17") - 0.1} vurgu={s.meta.baslik!.vurgu!} not="combined heart and circulation events" x={1500} y={620}
        genislik={600} boyut={150} renk={RENK.koyuYesil} />
      <KaynakEtiketi t={t} bas={K(2, "Cochrane")} metin={s.meta.etiket!} />
    </>
  );
};

export default S23;
