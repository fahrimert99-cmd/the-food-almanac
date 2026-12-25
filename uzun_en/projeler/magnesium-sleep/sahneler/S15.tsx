// Sahne 15
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, INTER, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Konumu x = orta, y = üst olan küçük hap
const Cip: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number }> = ({
  t, bas, x, y, metin, renk = RENK.lacivert, boyut = 32,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
      fontSize: boyut, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "the evidence")} capa={[330, 630]} konum={[240, 130]} metin="THE EVIDENCE" renk={RENK.altin} />
      </Kamera>
      <Cip t={t} bas={K(0, "all three")} x={1500} y={130} metin="ALL 3 TRIALS" renk={RENK.altin} />
      <Cip t={t} bas={K(0, "moderate")} x={1500} y={225} metin="RISK OF BIAS: MODERATE TO HIGH" renk={RENK.mercan} boyut={30} />
      <BaslikBlok t={t} bas={K(0, "low to very low") - 0.1} satirlar={["LOW TO", "VERY LOW"]} x={1500} y={420} boyut={124} hiza="orta" />
      <Not t={t} bas={K(0, "quality")} metin="quality of the evidence" x={1500} y={615} hiza="orta" genislik={600} />
      <Cip t={t} bas={K(1, "too weak")} x={1500} y={730} metin="TOO WEAK" renk={RENK.mercan} boyut={44} />
      <Not t={t} bas={K(1, "well informed")} metin="for doctors to make well informed recommendations" x={1500} y={835} hiza="orta" genislik={620} boyut={30} />
    </>
  );
};

export default S15;
