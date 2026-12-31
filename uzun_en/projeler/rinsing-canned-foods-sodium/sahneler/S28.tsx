// Sahne 28 — Michigan karşılaştırması: 8 sebze, konserve / donuk / taze, USDA verisi; finansman notu.
import React from "react";
import { Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Zamanlı hap (merkez x,y)
const Cip: React.FC<{ t: number; bas: number; metin: string; renk: string; x: number; y: number; boyut?: number; bitis?: number }> = ({
  t, bas, metin, renk, x, y, boyut = 30, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b2 = s.cumleler[1].bas;
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])}>
        <Etiket t={t} bas={K(0, "canned")} metin="CANNED" renk={RENK.lacivert} capa={[400, 640]} konum={[380, 450]} />
        <Etiket t={t} bas={K(0, "frozen")} metin="FROZEN" renk={RENK.altin} capa={[960, 600]} konum={[900, 420]} />
        <Etiket t={t} bas={K(0, "fresh")} metin="FRESH" renk={RENK.yesil} capa={[1610, 520]} konum={[1720, 300]} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Cip t={t} bas={K(0, "eight vegetables")} metin="8 VEGETABLES" renk={RENK.yesil} x={780} y={180} bitis={b2} />
      <Cip t={t} bas={K(0, "USDA")} metin="USDA DATA" renk={RENK.altin} x={1100} y={180} bitis={b2} />
      <Cip t={t} bas={K(1, "vitamins")} metin="VITAMINS + MINERALS" renk={RENK.yesil} x={720} y={180} boyut={34} />
      <Cip t={t} bas={K(1, "each calorie")} metin="PER CALORIE" renk={RENK.altin} x={1180} y={180} boyut={34} />
      <Cip t={t} bas={K(2, "can makers")} metin="FUNDED BY THE CAN MAKERS' TRADE GROUP" renk={RENK.mercan} x={960} y={920} />
    </>
  );
};

export default S28;
