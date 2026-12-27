import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Ekran koordinatında yaylanarak gelen hap (merkez x,y)
const PopHap: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, x, y, metin, renk = RENK.yesil, boyut = 30, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

// Sahne 31 — Penn State denemesi: solda tabak, sağda başlık ve LDL rozeti.
const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={K(1, "heart-healthy")} capa={[660, 250]} konum={[900, 130]} metin="HEART-HEALTHY DIET" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "lean beef")} capa={[560, 740]} konum={[760, 920]} metin="≈ 4 OZ LEAN BEEF / DAY" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <PopHap t={t} bas={K(0, "Penn State")} x={1510} y={180} metin="PENN STATE TRIAL" renk={RENK.lacivert} />
      <PopHap t={t} bas={K(0, "36 adults")} x={1510} y={260} metin="36 ADULTS · HIGH LDL" renk={RENK.altin} />
      <BaslikBlok t={t} bas={K(1, "heart-healthy") + 0.3} satirlar={s.meta.baslik!.satirlar} x={1510} y={420} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "14") - 0.1} vurgu="≈ –14" not="LDL points, from the start" x={1510} y={640} genislik={500} boyut={120}
        renk={RENK.koyuYesil} />
    </>
  );
};

export default S31;
