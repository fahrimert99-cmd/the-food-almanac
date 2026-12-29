// Sahne 27 — kemik denemesi: 131 kadın, 5 g kolajen ya da plasebo, bir yıl, çift kör.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t3 = c[2].bas - 0.2, t4 = c[3].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [120, 58, 1680], [150, 75, 1620])}>
        {/* takvimdeki sahte yazı ve rakamlar kâğıtla örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <linearGradient id="takvim" gradientUnits="userSpaceOnUse" x1={1360} y1={0} x2={1750} y2={0}>
              <stop offset="0" stopColor="#D8D1C1" />
              <stop offset="0.4" stopColor="#DBD4C4" />
              <stop offset="1" stopColor="#D0C9B9" />
            </linearGradient>
          </defs>
          <polygon points="1362,57 1752,57 1752,82 1362,108" fill="url(#takvim)" />
          <rect x={1375} y={140} width={19} height={96} fill="#DAD4C4" />
        </svg>
        <Etiket t={t} bas={K(2, "collagen")} capa={[800, 770]} konum={[430, 800]} metin="COLLAGEN OR PLACEBO" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "131")} bitis={t3} vurgu="131" not="women past menopause" x={330} y={170} genislik={440} />
      <Not t={t} bas={K(0, "low bone")} bitis={t3} metin="LOW BONE DENSITY" x={330} y={430} hiza="orta" genislik={440} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "64")} bitis={t3} vurgu="64" not="average age" x={330} y={500} genislik={320} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(2, "5 grams")} vurgu="5 g" not="daily for a year" x={330} y={170} genislik={420} />
      <VurguRozet t={t} bas={t4 + 0.2} vurgu="BLIND" not="neither women nor researchers knew" x={330} y={430} genislik={480} boyut={84} renk={RENK.koyuYesil} />
    </>
  );
};

export default S27;
