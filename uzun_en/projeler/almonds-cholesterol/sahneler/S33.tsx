// Sahne 33 — finansman: rolü yoktu; yine de bilmek gerekir; 2019 derlemesi ve Penn State de destekli.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; tBoard: number; x: number; y: number; ad: string }> = ({ t, bas, tBoard, x, y, ad }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const [s2, a2] = pop(t, tBoard, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 520, transform: `scale(${sc})`, opacity: al, background: "#FCF8EC",
      border: `4px solid ${RENK.lacivert}`, borderRadius: 24, padding: "16px 20px 20px", textAlign: "center",
      boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
      <div style={{ fontFamily: ANTON, fontSize: 56, color: RENK.lacivert, whiteSpace: "nowrap" }}>{ad}</div>
      <div style={{ display: "inline-block", transform: `scale(${s2})`, opacity: a2, marginTop: 8, background: RENK.altin, color: "#fff",
        borderRadius: 999, padding: "7px 22px", fontFamily: INTER, fontWeight: 800, fontSize: 25, letterSpacing: 1.5 }}>BOARD SUPPORTED</div>
    </div>
  );
};

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const c3 = c[2].bas - 0.25;
  const [sr, ar] = pop(t, K(0, "no role"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 60, 1780])}>
        <Etiket t={t} bas={0.3} bitis={c[1].bas - 0.1} capa={[480, 720]} konum={[250, 880]} metin="ALMONDS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "authors")} bitis={c[1].bas - 0.15} metin="THE AUTHORS REPORT" x={74} y={190} boyut={30} renk={RENK.altin} font="inter" aralik={4} />
      <div style={{ position: "absolute", left: 70, top: 235, transform: `scale(${sr})`, transformOrigin: "0 50%", opacity: ar * sol(t, c[1].bas - 0.15),
        fontFamily: ANTON, fontSize: 70, lineHeight: 1.15, color: RENK.lacivert }}>BOARD HAD NO ROLE<br /><span style={{ color: RENK.koyuYesil }}>IN THE ANALYSIS</span></div>
      <Baslik t={t} bas={K(1, "doesn't make")} bitis={c3} metin="FUNDING DOESN'T" x={70} y={190} boyut={70} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "wrong")} bitis={c3} metin="MAKE IT WRONG" x={70} y={272} boyut={70} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "fair to know")} bitis={c3} metin="BUT FAIR TO KNOW" x={70} y={370} boyut={62} renk={RENK.koyuYesil} />
      <Kart t={t} bas={K(2, "2019 review")} tBoard={K(2, "supported it")} x={60} y={130} ad="2019 REVIEW" />
      <Kart t={t} bas={K(2, "Penn State")} tBoard={K(2, "Penn State") + 0.3} x={1340} y={110} ad="PENN STATE TRIAL" />
    </>
  );
};

export default S33;
