// Sahne 15 — 31 pembe tuz ve bir sofra tuzu ölçüldü.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Liste, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[1].bas - 0.2;
  const pk = eout(ilerle(t, 0.3, 0.5));
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        <Etiket t={t} bas={K(0, "pink salts")} bitis={son} capa={[540, 660]} konum={[1180, 700]} metin="PINK SALTS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "iodized white")} bitis={son} capa={[455, 545]} konum={[260, 320]} metin="TABLE SALT" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "31")} satirlar={s.meta.baslik!.satirlar} x={1420} y={210} boyut={130} hiza="orta" />
      <Not t={t} bas={K(0, "in shops")} metin="bought in shops in Australia" x={1420} y={440} hiza="orta" genislik={700} boyut={36} />
      <Not t={t} bas={K(0, "comparison")} bitis={son} metin="+ one iodized table salt to compare" x={1420} y={500} hiza="orta" genislik={700}
        boyut={32} agirlik={800} renk={RENK.koyuYesil} />
      <Liste t={t} x={1150} y={560} aralik={104} boyut={38} isaret="nokta" genislik={680} ogeler={[
        { bas: K(1, "useful"), metin: "USEFUL MINERALS" },
        { bas: K(1, "rather not eat"), metin: "UNWANTED ONES", renk: RENK.mercan },
      ]} />
      {/* kaynak sağ altta: sol üstte mikroskop var */}
      <div style={{ position: "absolute", right: 60, top: 870, opacity: pk, display: "flex", alignItems: "center", gap: 14,
        background: RENK.lacivert, borderRadius: 999, padding: "12px 28px 12px 20px", color: "#fff", fontFamily: INTER, fontWeight: 800, fontSize: 26 }}>
        <span style={{ width: 14, height: 14, borderRadius: "50%", background: RENK.altin }} />
        {s.meta.etiket}
      </div>
    </>
  );
};

export default S15;
