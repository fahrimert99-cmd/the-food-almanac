// Sahne 23 — özet terazi: sinyal bazı çalışmalarda var, bazılarında yok.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "Food and Drug"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [20, 20, 1880], [70, 50, 1780])}>
        <Etiket t={t} bas={K(0, "real in some")} capa={[520, 620]} konum={[300, 370]} metin="SEEN IN SOME" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "missing in")} capa={[1430, 640]} konum={[1590, 390]} metin="MISSING IN OTHERS" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "signal")} metin="A MIXED SIGNAL" x={90} y={150} boyut={100} renk={RENK.lacivert} />
      <div style={{ position: "absolute", left: 90, top: 225, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="LATER: THE FDA'S VERDICT" renk={RENK.altin} boyut={30} />
      </div>
    </>
  );
};

export default S23;
