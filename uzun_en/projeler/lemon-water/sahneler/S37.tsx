// Sahne 37 — diş minesi: sert dış kat, asit yumuşatır, geri gelmez.
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAsit = K(1, "Acidic"), tAsin = K(1, "soften"), tKayip = K(1, "lost enamel");
  const pMine = eout(ilerle(t, K(0, "hard outer coat"), 1.2));
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1800])}>
        {/* dış katı çizen altın kontur */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M322 480 C292 420 258 370 260 320 C262 245 300 212 362 208 C410 206 440 222 468 222 C500 218 520 200 555 201 C590 204 610 212 645 208 C720 205 764 255 766 330 C766 400 735 440 722 488"
            fill="none" stroke={RENK.altin} strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray="1 1"
            strokeDashoffset={1 - pMine} opacity={pMine > 0 ? 0.85 : 0} />
        </svg>
        <Etiket t={t} bas={K(0, "hard outer coat")} capa={[268, 345]} konum={[150, 255]} metin="ENAMEL" renk={RENK.altin} />
        <Etiket t={t} bas={tAsit} capa={[1060, 560]} konum={[1150, 370]} metin="ACIDIC FOODS" renk={RENK.mercan} />
        <Etiket t={t} bas={tAsin} capa={[700, 240]} konum={[920, 190]} metin="SOFTEN + WEAR" renk={RENK.mercan} />
        <Parcaciklar t={t} bas={tAsit + 0.3} kaynak={[900, 520]} hedef={[680, 300]} adet={30} aralik={0.16} yayilma={60}
          hedefYayilma={110} kavis={-90} renk={RENK.mercan} boyut={5} tohum="s37" />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(1, "American Dental")} />
      <Baslik t={t} bas={tKayip} metin="ENAMEL" x={1850} y={470} boyut={112} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "not grow back")} metin="DOESN'T REGROW" x={1850} y={600} boyut={82} hiza="sag" renk={RENK.koyuYesil} />
    </>
  );
};

export default S37;
