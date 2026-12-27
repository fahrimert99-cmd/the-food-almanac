// Sahne 31 — İtalyan çalışması: 203 kişi, yarısına taze limon suyu, iki yıl.
import React from "react";
import { ANTON, BaslikBlok, Hap, Img, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, eout, ilerle, kagit, kameraYolu,
  kelimeZamani, sayac, staticFile } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bit1 = K(1, "Italian") - 0.15, t203 = K(1, "203"), tYari = K(2, "Half");
  const a203 = eout(ilerle(t, t203, 0.5));
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
        {/* ölçü kabındaki sahte kırmızı yazılar: kırmızı kanaldan sıcak tonlu kopya ile silinir */}
        <svg width={0} height={0}>
          <filter id="s31kirmizi" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="1 0 0 0 0  0.96 0 0 0 0  0.86 0 0 0 0  0 0 0 1 0" />
          </filter>
        </svg>
        <Img src={staticFile("img/tam/31.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080,
          clipPath: "polygon(1392px 462px, 1602px 450px, 1598px 652px, 1402px 664px)", filter: "url(#s31kirmizi)" }} />
        {/* sağ alttaki imza */}
        <div style={{ position: "absolute", left: 1680, top: 840, width: 120, height: 110,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 65%, ${kagit(0)} 100%)` }} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "prevent")} bitis={bit1} satirlar={["PREVENT", "STONES?"]} x={90} y={240} boyut={130} />
      <Not t={t} bas={K(1, "Italian")} metin="ITALIAN RESEARCHERS" x={96} y={150} boyut={32} renk={RENK.altin} agirlik={800} />
      <div style={{ position: "absolute", left: 90, top: 190, fontFamily: ANTON, fontSize: 170, lineHeight: 1.15, color: RENK.koyuYesil,
        opacity: a203 }}>{sayac(t, t203, 203, 0.7)}</div>
      <Not t={t} bas={K(1, "people")} metin="people with recurring" x={430} y={252} boyut={34} />
      <Not t={t} bas={K(1, "calcium oxalate")} metin="calcium oxalate stones" x={430} y={300} boyut={34} agirlik={800} />
      <Not t={t} bas={tYari} metin="HALF ADDED" x={96} y={410} boyut={28} renk={RENK.altin} agirlik={800} />
      <div style={{ position: "absolute", left: 90, top: 456, display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ opacity: eout(ilerle(t, K(2, "fresh juice"), 0.4)) }}><Hap metin="FRESH JUICE" renk={RENK.koyuYesil} /></div>
        <div style={{ opacity: eout(ilerle(t, K(2, "diet advice"), 0.4)), display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontFamily: ANTON, fontSize: 40, color: RENK.altin }}>+</span>
          <Hap metin="DIET ADVICE" renk={RENK.altin} />
        </div>
      </div>
      <Not t={t} bas={K(2, "two years")} metin="FOR TWO YEARS" x={96} y={540} boyut={38} agirlik={800} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} y={48} />}
    </>
  );
};

export default S31;
