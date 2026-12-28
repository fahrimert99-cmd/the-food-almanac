// Sahne 8 — yağ az, süre uzun.
import React from "react";
import { BaslikBlok, Etiket, GorselKart, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const damla = (x: number, y: number, r: number) =>
  `M ${x} ${y - r * 1.8} C ${x + r * 0.3} ${y - r} ${x + r} ${y - r * 0.5} ${x + r} ${y} A ${r} ${r} 0 0 1 ${x - r} ${y} C ${x - r} ${y - r * 0.5} ${x - r * 0.3} ${y - r} ${x} ${y - r * 1.8} Z`;

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFries = K(0, "french fries"), tAir = K(0, "air-fried"), tYag = K(0, "less oil"), tDeep = K(0, "deep-fried");
  const tSure = K(1, "much longer");
  const pY = eout(ilerle(t, tYag, 0.6)) * (1 - ilerle(t, K(1, "They") - 0.2, 0.4));
  const [sc, al] = pop(t, tDeep, 0.5);
  const soluk = 1 - ilerle(t, K(1, "They") - 0.2, 0.4);
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        {/* ekrandaki anlamsız rakamlar boş ekranla kapatılır */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="598,739 694,724 696,773 599,790" fill="#1d2b33" />
        </svg>
        <Etiket t={t} bas={tAir} capa={[470, 330]} konum={[330, 190]} metin="AIR FRYER" renk={RENK.altin} />
        <Etiket t={t} bas={tSure} capa={[960, 470]} konum={[1100, 165]} metin="LONGER COOKING" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <GorselKart t={t} bas={tFries} bitis={tYag - 0.2} gorsel="tam/12" kirp={[440, 40, 820, 325]} x={1530} y={470} w={420} h={315} aci={2} etiket="FRENCH FRIES" />
      {pY > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g opacity={pY}>
            <path d={damla(1400, 720, 34)} fill={RENK.altin} />
          </g>
          <g opacity={al * soluk} transform={`translate(1660 720) scale(${sc}) translate(-1660 -720)`}>
            <path d={damla(1660, 720, 76)} fill={RENK.altin} />
          </g>
        </svg>
      )}
      <Not t={t} bas={tAir} metin="AIR-FRIED" x={1400} y={775} hiza="orta" boyut={28} agirlik={800} bitis={K(1, "They") - 0.2} />
      <Not t={t} bas={tDeep} metin="DEEP-FRIED" x={1660} y={815} hiza="orta" boyut={28} agirlik={800} bitis={K(1, "They") - 0.2} />
      {pY > 0 && <div style={{ position: "absolute", left: 1420, width: 220, top: 860, textAlign: "center", opacity: pY, fontFamily: INTER, fontWeight: 600, fontSize: 20, letterSpacing: 2, color: RENK.gri }}>ILLUSTRATIVE</div>}
      {s.meta.baslik && (
        <>
          <BaslikBlok t={t} bas={tYag} satirlar={[s.meta.baslik.satirlar[0]]} x={1530} y={300} boyut={124} hiza="orta" />
          <BaslikBlok t={t} bas={tSure} satirlar={[s.meta.baslik.satirlar[1]]} x={1530} y={440} boyut={124} hiza="orta" renkler={[RENK.koyuYesil]} />
        </>
      )}
    </>
  );
};

export default S08;
