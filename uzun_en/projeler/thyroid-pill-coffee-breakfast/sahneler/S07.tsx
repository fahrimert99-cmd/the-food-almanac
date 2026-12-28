// Sahne 7 — terazi: açlık emilimi artırır, bazı besin/ilaç ve yaş azaltır.
import React from "react";
import { BaslikBlok, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol, Etiket } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const [sc, al] = pop(t, K(1, "Fasting"), 0.5);
  const sag = eout(ilerle(t, K(2, "Some foods"), 0.5));
  const kart: React.CSSProperties = { position: "absolute", borderRadius: 26, background: "#FCF8EC",
    boxShadow: "0 10px 26px rgba(48,40,34,0.18)", textAlign: "center", fontFamily: INTER, fontWeight: 800 };
  const satir = (bas: number, metin: string) => (
    <div style={{ opacity: eout(ilerle(t, bas, 0.4)), fontSize: 30, lineHeight: "54px", color: RENK.lacivert }}>{metin}</div>
  );
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [15, 8, 1890], [50, 28, 1820])}>
        <Etiket t={t} bas={K(1, "Fasting")} capa={[620, 590]} konum={[290, 690]} metin="THE PILL" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "Some foods")} capa={[1290, 520]} konum={[1660, 700]} metin="FOOD" renk={RENK.mercan} />
      </Kamera>
      <div style={{ opacity: sol(t, c[1].bas - 0.2) }}>
        <BaslikBlok t={t} bas={K(0, "details")} satirlar={["DETAILS", "MATTER"]} x={60} y={230} boyut={104} />
      </div>
      <div style={{ ...kart, left: 60, top: 190, width: 380, padding: "18px 0 22px", border: `4px solid ${RENK.yesil}`,
        transform: `scale(${sc})`, opacity: al }}>
        <div style={{ fontSize: 46, color: RENK.lacivert }}>FASTING</div>
        <div style={{ fontSize: 30, color: RENK.yesil, opacity: eout(ilerle(t, K(1, "raises"), 0.4)) }}>↑ raises absorption</div>
      </div>
      <div style={{ ...kart, left: 1470, top: 170, width: 390, padding: "16px 0 18px", border: `4px solid ${RENK.mercan}`, opacity: sag }}>
        <div style={{ fontSize: 34, color: RENK.mercan, marginBottom: 6 }}>↓ ABSORPTION</div>
        {satir(K(2, "foods"), "SOME FOODS")}
        {satir(K(2, "medicines"), "SOME MEDICINES")}
        {satir(K(2, "age"), "AGE (MAY LOWER IT)")}
      </div>
    </>
  );
};

export default S07;
