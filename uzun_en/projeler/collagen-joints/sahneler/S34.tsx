// Ağrı azaldı ama dört denemenin hepsinde yanlılık riski yüksek.
import React from "react";
import { BaslikBlok, Ikon, IkonYol, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Cip: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk: string; ikon: "onay" | "uyari" }> = ({
  t, bas, x, y, metin, renk, ikon,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,0) scale(${sc})`, opacity: al, display: "flex",
      alignItems: "center", gap: 14, whiteSpace: "nowrap", background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 999,
      padding: "10px 30px 10px 18px", fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert }}>
      <IkonYol ad={ikon} boyut={44} renk={renk} />{metin}
    </div>
  );
};

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t4 = K(1, "all four");
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])} />
      <Cip t={t} bas={K(0, "improve")} x={1450} y={140} metin="PAIN IMPROVED" renk={RENK.yesil} ikon="onay" />
      {[0, 1, 2, 3].map((i) => (
        <Ikon key={i} t={t} bas={t4 + i * 0.16} ad="uyari" x={1270 + i * 120} y={310} zemin={RENK.mercan} />
      ))}
      <Not t={t} bas={K(1, "trials")} metin="ALL FOUR TRIALS" x={1450} y={370} hiza="orta" boyut={30} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "high risk")} satirlar={s.meta.baslik!.satirlar} x={1450} y={500} boyut={110} hiza="orta"
        renkler={[RENK.lacivert, RENK.mercan]} />
      <div style={{ position: "absolute", left: 1150, width: 600, top: 700, textAlign: "center", fontFamily: INTER, fontWeight: 600,
        fontSize: 34, lineHeight: 1.3, color: RENK.lacivert, opacity: eout(ilerle(t, K(1, "flaws"), 0.5)) }}>
        Flaws in how trials were run could tilt the answer
      </div>
      <Cip t={t} bas={K(2, "results")} x={1450} y={830} metin="RESULTS VARIED" renk={RENK.altin} ikon="uyari" />
    </>
  );
};

export default S34;
