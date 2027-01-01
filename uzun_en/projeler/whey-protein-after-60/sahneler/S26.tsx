// Sahne 26 — iki ana ölçütte fark yok; ürün bir karışımdı.
import React from "react";
import { ANTON, Etiket, INTER, Ikon, Kamera, Ortu, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop,
  Baslik } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tKarisim = K(1, "a blend");
  const pOrtu = eout(ilerle(t, 0.1, 0.6)) * (1 - eout(ilerle(t, c[1].bas - 0.2, 0.6)));
  const kartlar = [
    { bas: K(0, "grip strength"), ad: "GRIP STRENGTH", x: 520 },
    { bas: K(0, "a short"), ad: "PHYSICAL PERFORMANCE", x: 1400 },
  ];
  const tFark = K(0, "no difference");
  const cikis = 1 - eout(ilerle(t, c[1].bas - 0.2, 0.5));
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [80, 44, 1760])}>
        <Etiket renk={RENK.koyuYesil} t={t} bas={tKarisim} metin="A BLEND" capa={[1180, 420]} konum={[620, 250]} />
        <Etiket renk={RENK.koyuYesil} t={t} bas={tKarisim + 0.25} metin="ADDED EXTRAS" capa={[1400, 830]} konum={[1660, 560]} />
        <Etiket renk={RENK.koyuYesil} t={t} bas={K(1, "plain whey")} metin="NOT PLAIN WHEY" capa={[940, 1150 - 270]} konum={[430, 940 - 40]} />
      </Kamera>
      <Ortu a={0.9 * pOrtu} />
      <div style={{ opacity: cikis }}>
        <Baslik renk={RENK.lacivert} t={t} bas={K(0, "two main")} metin="TWO MAIN MEASURES" x={960} y={200} boyut={78} hiza="orta" />
        {kartlar.map((k) => {
          const [sc, al] = pop(t, k.bas, 0.5);
          const [sf, af] = pop(t, tFark, 0.5);
          return (
            <div key={k.ad} style={{ position: "absolute", left: k.x - 380, top: 340, width: 760, height: 470, opacity: al,
              transform: `scale(${sc})`, background: RENK.kagitAcik, border: `4px solid ${RENK.lacivert}`, borderRadius: 30,
              textAlign: "center", boxShadow: "0 12px 30px rgba(48,40,34,0.18)" }}>
              <div style={{ marginTop: 56, fontFamily: INTER, fontWeight: 800, fontSize: 40, letterSpacing: 2, color: RENK.lacivert }}>{k.ad}</div>
              <div style={{ marginTop: 40, fontFamily: ANTON, fontSize: 130, color: RENK.gri, opacity: af, transform: `scale(${sf})` }}>≈</div>
              <div style={{ fontFamily: ANTON, fontSize: 52, color: RENK.mercan, opacity: af }}>NO DIFFERENCE</div>
            </div>
          );
        })}
      </div>
      <Ikon t={t} bas={K(1, "can't credit")} ad="soru" x={330} y={230} boyut={130} zemin={RENK.altin} />
    </>
  );
};

export default S26;
