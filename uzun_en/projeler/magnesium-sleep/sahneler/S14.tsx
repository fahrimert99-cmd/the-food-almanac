// Sahne 14
import React from "react";
import { BaslikBlok, Etiket, Kamera, VurguRozet, INTER, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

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

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [30, 20, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "sleep time")} capa={[748, 440]} konum={[960, 220]} metin="SLEEP TIME" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={0.2} satirlar={["TOTAL SLEEP"]} x={1520} y={230} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "16")} vurgu="+16 MIN" x={1520} y={340} genislik={440} boyut={120} />
      <Cip t={t} bas={K(0, "not statistically")} x={1520} y={580} metin="NOT STATISTICALLY SIGNIFICANT" renk={RENK.mercan} boyut={28} />
      <Cip t={t} bas={K(0, "chance")} x={1520} y={690} metin="COULD EASILY BE CHANCE" boyut={30} />
    </>
  );
};

export default S14;
