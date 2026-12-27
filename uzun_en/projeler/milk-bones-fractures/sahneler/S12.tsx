// Sahne 12 — İsveç: mutfak solda, sağdaki boş kâğıtta başlık ve sonuç.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, INTER, eout, ilerle, sol } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tSw = K(0, "Sweden"), tN = K(0, "61,433"), tY = K(0, "20 years"), tMore = K(1, "More milk"), tFew = K(1, "fewer"),
    tGl = K(2, "daily glass"), tHi = K(2, "higher"), tHip = K(2, "hip");
  const ara = tGl - 0.3;
  const p = eout(ilerle(t, tHi, 0.9));
  const x = 1575;
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1840])}>
        <Etiket t={t} bas={tGl} capa={[825, 690]} konum={[900, 470]} metin="DAILY GLASS" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={tSw} metin={b.satirlar[0]} x={x} y={220} boyut={130} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={tN} metin="61,433 women" x={x} y={310} hiza="orta" genislik={560} boyut={46} agirlik={800} />
      <Not t={t} bas={tY} metin="about 20 years" x={x} y={372} hiza="orta" genislik={560} boyut={36} />
      <Baslik t={t} bas={tMore} bitis={ara} metin="MORE MILK" x={x} y={555} boyut={96} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tFew} bitis={ara} metin="NOT FEWER" x={x} y={665} boyut={96} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={tFew + 0.2} bitis={ara} metin="FRACTURES" x={x} y={775} boyut={96} renk={RENK.mercan} hiza="orta" />
      {t >= tGl && (
        <>
          <Not t={t} bas={tGl} metin="each daily glass" x={x} y={470} hiza="orta" genislik={560} boyut={38} agirlik={800} />
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: sol(t, 1e9) }}>
            {p > 0 && (
              <>
                <line x1={x - 130} y1={680} x2={x - 130 + 240 * p} y2={680 - 100 * p} stroke={RENK.mercan} strokeWidth={14} strokeLinecap="round" />
                <polygon points="0,-28 52,0 0,28" fill={RENK.mercan}
                  transform={`translate(${x - 130 + 240 * p} ${680 - 100 * p}) rotate(-22.6)`} />
                <line x1={x - 140} y1={710} x2={x + 150} y2={710} stroke={RENK.murekkep} strokeWidth={4} opacity={0.5} />
              </>
            )}
          </svg>
          <Baslik t={t} bas={tHi} metin="SLIGHTLY HIGHER" x={x} y={780} boyut={68} renk={RENK.mercan} hiza="orta" />
          <Not t={t} bas={tHip} metin="rate of hip fracture" x={x} y={830} hiza="orta" genislik={560} boyut={38} agirlik={800} />
        </>
      )}
    </>
  );
};

export default S12;
