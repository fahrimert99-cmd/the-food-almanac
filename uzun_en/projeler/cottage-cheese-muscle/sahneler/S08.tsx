// Sahne 8 — tuz: 725 mg, günlük 2.300 mg sınırının neredeyse üçte biri.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUcte = K(1, "almost a third");
  const aBar = eout(ilerle(t, tUcte - 0.2, 0.5));
  const pDolu = eout(ilerle(t, tUcte, 1.0));
  const [sc, al] = pop(t, K(2, "Some brands"), 0.5);
  const X = 1140, W = 700;
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "same cup")} capa={[420, 480]} konum={[300, 250]} metin="COTTAGE CHEESE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "sodium")} capa={[750, 725]} konum={[980, 890]} metin="SALT" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={0.3} metin="THE SALT" x={1490} y={170} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={0.5} metin="CATCH" x={1490} y={282} boyut={100} renk={RENK.mercan} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "725")} vurgu="725 mg" not="sodium in the same cup" x={1490} y={375} renk={RENK.mercan} genislik={460} />
      {/* günlük sınır çubuğu: 725 / 2300 */}
      <div style={{ position: "absolute", left: X, top: 640, width: W, opacity: aBar }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.lacivert }}>
          <span>DAILY SODIUM LIMIT</span>
          <span style={{ opacity: eout(ilerle(t, K(1, "2,300"), 0.4)) }}>2,300 mg</span>
        </div>
        <div style={{ marginTop: 12, height: 54, borderRadius: 14, border: `4px solid ${RENK.lacivert}`, background: RENK.kagitAcik, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${(725 / 2300) * 100 * pDolu}%`, background: RENK.mercan }} />
        </div>
        <div style={{ marginTop: 10, fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.mercan, opacity: pDolu }}>ALMOST A THIRD</div>
      </div>
      <div style={{ position: "absolute", left: 1490, top: 830, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "14px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 30 }}>
        SOME BRANDS: HIGHER STILL
      </div>
    </>
  );
};

export default S08;
