// Sahne 41 — eski derleme: yıkama/ıslatma kısmen, soyma daha çok; kabuktaki lif de gider.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b1 = c[1].bas - 0.15, b2 = c[2].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(2, "Peeling")} capa={[872, 540]} konum={[1500, 600]} metin="PEELING: REMOVES MORE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "fiber")} capa={[650, 430]} konum={[300, 370]} metin="FIBER IN THE SKIN" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "nutrients")} capa={[700, 590]} konum={[300, 570]} metin="NUTRIENTS TOO" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "earlier")} bitis={b1} metin="EARLIER REVIEW" x={70} y={330} boyut={78} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "main")} bitis={b1} metin="SAME MAIN POINT" x={70} y={430} boyut={68} renk={RENK.koyuYesil} />
      {[{ m: "WASHING", f: "Washing", y: 270 }, { m: "SOAKING", f: "soaking", y: 355 }].map((o) => {
        const [sc, al] = pop(t, K(1, o.f), 0.5);
        return (
          <div key={o.m} style={{ position: "absolute", left: 80, top: o.y, opacity: al * sol(t, b2), transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
            <Hap metin={o.m} renk={RENK.altin} boyut={30} />
          </div>
        );
      })}
      <Baslik t={t} bas={K(1, "only")} bitis={b2} metin="ONLY PART" x={72} y={485} boyut={104} renk={RENK.mercan} />
      <Not t={t} bas={K(1, "residue")} bitis={b2} metin="of the residue comes off" x={80} y={555} boyut={34} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S41;
