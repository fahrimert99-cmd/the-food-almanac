// Sahne 22 — kan testleri: tüplerde bileşik etiketleri, sonra plasebo ve kilo kartları.
import React from "react";
import { eout, Etiket, Ikon, ilerle, INTER, Kamera, kameraYolu, kelimeZamani, pop, RENK, SP } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; x: number; ust: string; alt: string; renk: string }> = ({ t, bas, x, ust, alt, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: 40, width: 640, opacity: al, transform: `scale(${sc})`, background: "#FCF8EC",
      border: `4px solid ${renk}`, borderRadius: 24, padding: "10px 0 12px", textAlign: "center", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: RENK.lacivert }}>{ust}</div>
      <div style={{ fontFamily: "Anton", fontSize: 50, lineHeight: 1.2, color: renk }}>{alt}</div>
    </div>
  );
};

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cik = s.cumleler[1].bas - 0.2;
  const aO = eout(ilerle(t, K(0, "rising"), 0.6));
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [30, 10, 1870], [80, 40, 1760])}>
        <Etiket t={t} bas={K(0, "omega three")} bitis={cik} capa={[478, 450]} konum={[240, 170]} metin="OMEGA 3" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "lignan")} bitis={cik} capa={[850, 390]} konum={[1230, 150]} metin="LIGNANS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "flaxseed group")} capa={[1290, 525]} konum={[1710, 850]} metin="FLAXSEED" renk={RENK.altin} />
      </Kamera>
      {/* yükselen ok: bileşikler artıyor */}
      {t < cik && (
        <div style={{ position: "absolute", left: 700, top: 100 - 60 * aO, opacity: aO, fontFamily: "Anton", fontSize: 56, color: RENK.koyuYesil,
          background: "#FCF8EC", border: `4px solid ${RENK.koyuYesil}`, borderRadius: 999, padding: "2px 30px" }}>↑ RISING</div>
      )}
      <Ikon t={t} bas={K(0, "really")} bitis={cik} ad="onay" x={1420} y={260} boyut={100} />
      <Kart t={t} bas={K(1, "no such")} x={160} ust="PLACEBO GROUP" alt="NO SUCH RISE" renk={RENK.mercan} />
      <Kart t={t} bas={K(1, "body weight")} x={880} ust="BODY WEIGHT" alt="NOT MUCH DIFFERENT" renk={RENK.lacivert} />
    </>
  );
};

export default S22;
