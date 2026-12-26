// Sahne 46 — fexofenadine ve elma suyu uyarısı.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, KaynakEtiketi, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Ortalanmış, pop ile gelen hap
const Cip: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string; boyut?: number }> = (
  { t, bas, bitis = 1e9, x, y, metin, renk, boyut = 30 }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tEtiket = c[2].bas;
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Etiket t={t} bas={K(1, "apple juice")} capa={[1590, 450]} konum={[1600, 730]} metin="APPLE JUICE" renk={RENK.mercan} />
        <Etiket t={t} bas={tEtiket + 0.0} capa={[260, 700]} konum={[250, 440]} metin="TAKE WITH WATER" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(1, "Food and Drug")} metin="U.S. Food and Drug Administration" y={130} />
      <BaslikBlok t={t} bas={K(0, "medicine")} satirlar={["ALLERGY PILL?"]} x={960} y={270} boyut={120} hiza="orta" />
      <Cip t={t} bas={K(1, "fexofenadine")} x={960} y={410} metin="FEXOFENADINE (ALLEGRA)" renk={RENK.altin} boyut={34} />
      <Not t={t} bas={K(1, "work less well")} bitis={tEtiket - 0.2} metin="apple juice may make it work less well" x={1040} y={500} hiza="orta" genislik={560} boyut={40} />
      <Not t={t} bas={K(2, "not to take")} metin="Label: not with fruit juices" x={1040} y={500} hiza="orta" genislik={560} boyut={40} />
      <Ikon t={t} bas={K(2, "fruit juices")} ad="carpi" x={1730} y={280} zemin={RENK.mercan} boyut={108} />
    </>
  );
};

export default S46;
