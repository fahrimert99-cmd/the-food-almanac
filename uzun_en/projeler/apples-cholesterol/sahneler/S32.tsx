// Sahne 32 — 2022 derlemesi: kitap yığını solda, sağda sırayla içerik, sonuç ve belirsizlik.
import React from "react";
import { Baslik, INTER, Kamera, Liste, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cik = c[1].bas - 0.1;
  const aK = eout(ilerle(t, 0.15, 0.5));
  const [sc, al] = pop(t, K(2, "not statistically significant"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1840])} />
      {/* kaynak sağda: solda elma var */}
      <div style={{ position: "absolute", right: 60, top: 124, opacity: aK, display: "flex", alignItems: "center", gap: 14,
        background: RENK.lacivert, borderRadius: 999, padding: "12px 28px 12px 20px", color: "#fff", fontFamily: INTER, fontWeight: 800, fontSize: 26 }}>
        <span style={{ width: 14, height: 14, borderRadius: "50%", background: RENK.altin }} />{s.meta.etiket}
      </div>
      <Baslik t={t} bas={K(0, "2022 review")} bitis={cik} metin="2022 REVIEW" x={1140} y={300} boyut={100} renk={RENK.koyuYesil} />
      <Liste t={t} x={1150} y={420} aralik={100} boyut={40} isaret="nokta" genislik={700} ogeler={[
        { bas: K(0, "whole apples"), metin: "Whole apples", bitis: cik },
        { bas: K(0, "juice"), metin: "Juice", bitis: cik, renk: RENK.altin },
        { bas: K(0, "other apple products"), metin: "Other apple products", bitis: cik, renk: RENK.koyuYesil },
      ]} />
      <Baslik t={t} bas={K(1, "16 trials")} metin="16 TRIALS" x={1440} y={300} boyut={110} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "under 3")} vurgu={s.meta.baslik?.vurgu ?? "–2.6"} not="mg/dL LDL" x={1440} y={390} boyut={150} genislik={440} />
      <div style={{ position: "absolute", left: 1440, top: 680, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 999, padding: "12px 30px", fontFamily: INTER, fontWeight: 800,
        fontSize: 30, color: RENK.mercan }}>NOT STATISTICALLY SIGNIFICANT</div>
      <Not t={t} bas={K(2, "chance could not")} metin="Chance could not be ruled out." x={1440} y={782} boyut={34} hiza="orta" genislik={700} />
    </>
  );
};

export default S32;
