import React from "react";
import { AdimAkisi, Etiket, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYay = K(2, "Mold spreads");
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1830])}>
        <Etiket t={t} bas={K(0, "seal it")} capa={[600, 480]} konum={[880, 340]} metin="SEAL IT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "spot where")} capa={[1330, 620]} konum={[1430, 390]} metin="CLEAN THE SPOT" renk={RENK.yesil} />
      </Kamera>
      <AdimAkisi t={t} x={960} y={900} boyut={32} adimlar={[
        { bas: K(0, "wrap"), metin: "BAG IT", renk: RENK.altin },
        { bas: K(1, "clean"), metin: "CLEAN", renk: RENK.yesil },
        { bas: K(1, "check"), metin: "CHECK NEARBY FOODS", renk: RENK.yesil },
      ]} />
      <div style={{ position: "absolute", left: 510, top: 34, width: 900, height: 76, borderRadius: 26, background: RENK.kagitAcik,
        border: `4px solid ${RENK.mercan}`, opacity: eout(ilerle(t, tYay, 0.5)) }} />
      <Not t={t} bas={tYay} metin="Mold spreads quickly among fruits and vegetables" x={960} y={51} hiza="orta" genislik={860} boyut={32} agirlik={800} />
    </>
  );
};

export default S43;
