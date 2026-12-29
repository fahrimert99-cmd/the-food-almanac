// Sahne 22 — bir kadeh ikiye: dökülen sürahi üzerinde etiketler ve alt akış.
import React from "react";
import { AdimAkisi, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOran = K(0, "more than");
  const aO = eout(ilerle(t, tOran, 0.5)) * sol(t, K(1, "This is how") - 0.1);
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 25, 1830])}>
        <Etiket t={t} bas={K(0, "six nights")} capa={[640, 800]} konum={[300, 330]} metin="AFTER 6 NIGHTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "pour themselves")} capa={[1240, 300]} konum={[1640, 620]} metin="SELF-POURED" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 90, top: 110, opacity: aO, background: RENK.kagitAcik, border: `4px solid ${RENK.mercan}`,
        borderRadius: 22, padding: "12px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.lacivert }}>
        MORE THAN AFTER PLACEBO
      </div>
      <AdimAkisi t={t} x={520} y={175} boyut={40} numarali={false} adimlar={[
        { bas: K(1, "one nightcap"), metin: "ONE NIGHTCAP", renk: RENK.altin },
        { bas: K(1, "two"), metin: "TWO", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S22;
