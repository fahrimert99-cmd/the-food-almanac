// Sahne 56 — son öğüt: her gün aynı şekilde; dozu kendi başına değiştirme ya da bırakma.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const n = K(0, "never");
  const a = eout(ilerle(t, n, 0.5));
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [130, 85, 1640], [180, 112, 1540])}>
        <Etiket t={t} bas={K(0, "take it")} capa={[700, 730]} konum={[860, 545]} metin="DAILY ROUTINE" renk={RENK.yesil} boyut={30} />
      </Kamera>
      {/* açık pencere bölgesine yumuşak zemin */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 960, height: 640, opacity: eout(ilerle(t, K(0, "same way") - 0.2, 0.5)),
        background: `radial-gradient(ellipse 100% 100% at 0% 0%, ${kagit(0.95)} 45%, ${kagit(0)} 80%)` }} />
      <BaslikBlok t={t} bas={K(0, "same way")} adim={K(0, "every day") - K(0, "same way")} satirlar={["SAME WAY", "EVERY DAY"]}
        x={80} y={170} boyut={108} />
      <div style={{ position: "absolute", left: 56, top: 358, width: 570, height: 240, borderRadius: 26, opacity: a,
        background: kagit(0.95), boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }} />
      <Not t={t} bas={n} metin="NEVER ON YOUR OWN" x={84} y={376} boyut={36} agirlik={800} renk={RENK.mercan} />
      <div style={{ opacity: a }}>
        <Liste t={t} x={84} y={444} aralik={72} boyut={38} isaret="carpi" genislik={540} ogeler={[
          { bas: K(0, "change"), metin: "CHANGE YOUR DOSE", renk: RENK.mercan },
          { bas: K(0, "stop"), metin: "STOP YOUR DOSE", renk: RENK.mercan },
        ]} />
      </div>
    </>
  );
};

export default S56;
