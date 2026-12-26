// Sahne 37 — 2018 pilot: +84 dk, ama yalnızca 8 kişi; anketler çoğunlukla farksız.
import React from "react";
import { BaslikBlok, Hap, Ikon, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// zamanlı hap (x,y = merkez)
const ZHap: React.FC<{ t: number; bas: number; bitis?: number; metin: string; x: number; y: number }> = ({ t, bas, bitis = 1e9, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a > 0 ? (
    <div style={{ position: "absolute", left: x, top: y, opacity: a, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  ) : null;
};

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tSon = c[2].bas - 0.2;
  const aK = eout(ilerle(t, K(2, "no clear difference"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 16, 1820])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={K(0, "pilot")} bitis={c[1].bas - 0.2} metin="2018 PILOT STUDY" x={1540} y={250} hiza="orta" genislik={700} boyut={36} agirlik={800} />
      <ZHap t={t} bas={K(0, "adults over 50")} bitis={c[1].bas - 0.2} metin="ADULTS OVER 50" x={1540} y={350} />
      <VurguRozet t={t} bas={K(0, "84")} bitis={c[1].bas - 0.2} vurgu="+84 MIN" not="more sleep, measured in a lab" x={1540} y={430}
        genislik={520} />
      <BaslikBlok t={t} bas={K(1, "Only")} bitis={tSon} satirlar={s.meta.baslik!.satirlar} x={1540} y={290} boyut={116} hiza="orta" />
      {Array.from({ length: 8 }, (_, i) => {
        const [sc, al] = pop(t, K(1, "eight") + i * 0.07, 0.4);
        return <div key={i} style={{ position: "absolute", left: 1540 - 222 + i * 58, top: 530, width: 38, height: 38, borderRadius: "50%",
          background: RENK.lacivert, transform: `scale(${sc})`, opacity: al * sol(t, tSon) }} />;
      })}
      <Ikon t={t} bas={K(1, "great caution")} bitis={tSon} ad="uyari" x={1540} y={660} zemin={RENK.altin} />
      <Not t={t} bas={K(1, "great caution") + 0.15} bitis={tSon} metin="TREAT WITH CAUTION" x={1540} y={730} hiza="orta" genislik={700} boyut={36} agirlik={800} />
      <Ikon t={t} bas={K(2, "sleep questionnaires")} ad="soru" x={1540} y={300} boyut={120} zemin={RENK.lacivert} />
      <Not t={t} bas={K(2, "Most")} metin="MOST SLEEP QUESTIONNAIRES" x={1540} y={400} hiza="orta" genislik={700} boyut={38} agirlik={800} />
      <div style={{ position: "absolute", left: 1540, top: 540, transform: `translate(-50%, ${(1 - aK) * 14}px)`, opacity: aK,
        background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 26, padding: "18px 34px", whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 40, color: RENK.koyuYesil }}>NO CLEAR DIFFERENCE</div>
    </>
  );
};

export default S37;
