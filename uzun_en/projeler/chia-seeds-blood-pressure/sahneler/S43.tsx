// Sahne 43 — az başla, yavaş artır.
import React from "react";
import { BaslikBlok, Etiket, Hap, INTER, Kamera, Liste, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const artir = K(0, "build up");
  const ani = K(1, "sudden jump");
  const sonA = sol(t, ani - 0.15);
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        <Etiket t={t} bas={K(0, "teaspoon")} capa={[560, 560]} konum={[280, 200]} metin="CHIA" renk={RENK.altin} />
      </Kamera>
      <div style={{ position: "absolute", left: 1260, top: 120, opacity: eout(ilerle(t, K(0, "Third"), 0.4)) }}>
        <Hap metin="STEP 3" renk={RENK.altin} />
      </div>
      <BaslikBlok t={t} bas={K(0, "start small")} satirlar={b.satirlar} x={1256} y={250} boyut={118} />
      <VurguRozet t={t} bas={K(0, "one teaspoon")} bitis={ani - 0.15} vurgu="1 TSP" not="a day, perhaps" x={1460} y={470} genislik={400} />
      {/* temsili basamaklar: sayısız */}
      <div style={{ position: "absolute", left: 1260, top: 700, width: 420, height: 200, opacity: sonA }}>
        {[60, 95, 130, 165].map((h, i) => (
          <div key={i} style={{ position: "absolute", left: i * 105, bottom: 0, width: 82, height: h * eout(ilerle(t, artir + i * 0.25, 0.5)),
            background: i ? RENK.yesil : RENK.altin, borderRadius: "10px 10px 0 0" }} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 1260, top: 912, opacity: eout(ilerle(t, K(0, "few weeks"), 0.4)) * sonA,
        fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.lacivert }}>OVER A FEW WEEKS · ILLUSTRATIVE</div>
      <div style={{ position: "absolute", left: 1260, top: 500, opacity: eout(ilerle(t, ani, 0.4)) }}>
        <Hap metin="SUDDEN FIBER JUMP" renk={RENK.mercan} boyut={30} />
      </div>
      <Liste t={t} x={1260} y={600} aralik={92} boyut={40} isaret="nokta" genislik={650} ogeler={[
        { bas: K(1, "gas"), metin: "Gas", renk: RENK.mercan },
        { bas: K(1, "bloating"), metin: "Bloating", renk: RENK.mercan },
        { bas: K(1, "constipation"), metin: "Constipation", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S43;
