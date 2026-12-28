// Sahne 23 — 2024 Türkiye çalışması: hava fritözünde ortalama daha fazla akrilamid.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const [sm, am] = pop(t, K(1, "more acrylamide"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [40, 70, 1840], [100, 100, 1740])}>
        {/* kapaktaki sahte yazı gri yamayla örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="490,184 560,171 650,162 704,159 708,173 640,180 570,190 500,204" fill="#6f716c" style={{ filter: "blur(1.5px)" }} />
        </svg>
        {/* ortalaması yüksek olan tabak */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={500} cy={800} rx={232 * sm} ry={165 * sm} fill="none" stroke={RENK.mercan} strokeWidth={8} strokeDasharray="20 14" opacity={am} />
        </svg>
        <Etiket t={t} bas={K(1, "air-fried")} capa={[410, 750]} konum={[220, 560]} metin="AIR-FRIED" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "deep-fried")} capa={[1000, 750]} konum={[1130, 610]} metin="DEEP-FRIED" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "oven-cooked")} capa={[1480, 750]} konum={[1660, 610]} metin="OVEN-COOKED" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "2024")} metin="2024 · TURKEY" x={1570} y={160} boyut={76} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "different")} bitis={K(1, "more acrylamide") - 0.2} metin="A DIFFERENT RESULT" x={1570} y={240} boyut={54}
        renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(1, "more acrylamide")} metin="MORE ON AVERAGE" x={1570} y={240} boyut={60} renk={RENK.mercan} hiza="orta" />
    </>
  );
};

export default S23;
