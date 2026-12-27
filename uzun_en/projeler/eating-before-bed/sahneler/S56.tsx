// Sahne 56
import React from "react";
import { Kamera, kameraYolu, kelimeZamani, RENK, SP, Baslik, Hap, Ikon, pop, eout, ilerle } from "../kutuphane";

const Cip: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number }> = ({
  t, bas, x, y, metin, renk = RENK.altin, boyut = 28,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return al <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

// Defterde erken ve geç akşam yemeği sütunları; sahte yazı ve tuş simgeleri yamalı
const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])}>
        <div style={{ position: "absolute", left: 1160, top: 272, width: 90, height: 44, borderRadius: "50%",
          background: "radial-gradient(closest-side, #F8F6EC 70%, rgba(248,246,236,0))" }} />
        {[[383, 616], [438, 617], [498, 606]].map(([x, y]) => (
          <div key={x} style={{ position: "absolute", left: x - 14, top: y - 14, width: 28, height: 28, borderRadius: "50%", background: "#55555A" }} />
        ))}
      </Kamera>
      <Hap metin="STEP 5" renk={RENK.altin} boyut={30} style={{ position: "absolute", left: 56, top: 44, opacity: eout(ilerle(t, 0.05, 0.4)) }} />
      <Baslik t={t} bas={K(1, "compare")} metin="COMPARE YOUR READINGS" x={960} y={94} boyut={76} renk={RENK.lacivert} hiza="orta" />
      <Cip t={t} bas={K(1, "early")} x={800} y={440} metin="EARLY DINNERS" renk={RENK.yesil} />
      <Cip t={t} bas={K(1, "late")} x={1220} y={440} metin="LATE DINNERS" renk={RENK.mercan} />
      {[0, 1, 2].map((i) => (
        <React.Fragment key={i}>
          <Ikon t={t} bas={K(1, "early") + 0.25 + i * 0.15} ad="onay" x={700 + i * 100} y={570} boyut={68} />
          <Ikon t={t} bas={K(1, "late") + 0.25 + i * 0.15} ad="onay" x={1120 + i * 100} y={570} boyut={68} zemin={RENK.mercan} />
        </React.Fragment>
      ))}
      <Cip t={t} bas={K(1, "bring")} x={960} y={915} metin="BRING THEM TO YOUR NEXT VISIT" renk={RENK.altin} boyut={34} />
    </>
  );
};

export default S56;
