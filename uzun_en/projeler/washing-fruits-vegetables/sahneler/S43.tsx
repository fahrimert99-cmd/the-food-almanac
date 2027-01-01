// Sahne 43 — %42'sinde saptanabilir kalıntı yok; meyve sebzeyi azaltmak için sebep değil.
import React from "react";
import { Etiket, Kamera, Not, RENK, SP, VurguRozet, ANTON, INTER, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b1 = c[1].bas - 0.1, tNo = K(1, "no reason");
  const [sc, al] = pop(t, tNo, 0.55);
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1860])}>
        <Etiket t={t} bas={K(1, "fruits")} capa={[580, 545]} konum={[220, 450]} metin="FRUITS" renk={RENK.mercan} boyut={34} />
        <Etiket t={t} bas={K(1, "vegetables")} capa={[1200, 340]} konum={[1660, 270]} metin="VEGETABLES" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "42")} bitis={tNo - 0.3} vurgu="~42%" not="no detectable residue" x={250} y={650} boyut={130} genislik={400}
        renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "Some groups")} metin="Some groups want stricter limits" x={1740} y={640} hiza="orta" genislik={300} boyut={34} />
      <div style={{ position: "absolute", left: 40, top: 640, width: 400, opacity: al, transform: `scale(${sc})`, textAlign: "center",
        background: "#FCF8EC", border: `4px solid ${RENK.yesil}`, borderRadius: 26, padding: "14px 10px 20px",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>NO REASON TO</div>
        <div style={{ fontFamily: ANTON, fontSize: 82, lineHeight: 1.15, color: RENK.koyuYesil }}>EAT FEWER</div>
      </div>
    </>
  );
};

export default S43;
