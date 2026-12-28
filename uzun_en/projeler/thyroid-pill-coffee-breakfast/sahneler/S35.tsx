// Sahne 35 — yiyecekler: etiketteki besinler tek tek işaretlenir.
import React from "react";
import { Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "delay"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [30, 15, 1860], [70, 40, 1780])}>
        <Etiket t={t} bas={K(1, "soybean flour")} capa={[508, 497]} konum={[300, 290]} metin="SOYBEAN FLOUR" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "walnuts")} capa={[610, 320]} konum={[930, 170]} metin="WALNUTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "dietary fiber")} capa={[960, 500]} konum={[1100, 700]} metin="DIETARY FIBER" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "Grapefruit juice")} capa={[1390, 700]} konum={[1640, 470]} metin="GRAPEFRUIT JUICE" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 1340, top: 852, transform: `translate(-50%,0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "16px 36px", fontFamily: INTER, fontWeight: 800, fontSize: 32 }}>
        MAY DELAY + REDUCE ABSORPTION
      </div>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S35;
