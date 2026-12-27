// Sahne 12 — köy mutfağı: karışım ve sıradan tuz.
import React from "react";
import { BaslikBlok, ANTON, AdimAkisi, Etiket, INTER, Kamera, Not, RENK, SP, VurguRozet, einout, eout, ilerle, kameraYolu,
  kelimeZamani, pop, sol } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t75 = K(1, "75 percent"), t25 = K(1, "25 percent"), tDiger = K(2, "The others");
  const p75 = einout(ilerle(t, t75, 0.8)), p25 = einout(ilerle(t, t25, 0.6));
  const aCubuk = eout(ilerle(t, t75 - 0.2, 0.4));
  const [sc, al] = pop(t, tDiger + 0.2, 0.55);
  const X = 1150, W = 680;
  const yazi = (renk: string): React.CSSProperties => ({ position: "absolute", top: 606, fontFamily: INTER, fontWeight: 800,
    fontSize: 27, lineHeight: 1.25, color: renk });
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1800])}>
        <Etiket t={t} bas={tDiger} capa={[930, 760]} konum={[1010, 510]} metin="SALT JAR" renk={RENK.mercan} />
      </Kamera>
      <AdimAkisi t={t} x={1470} y={170} boyut={28} numarali={false} adimlar={[
        { bas: K(0, "Whole villages"), metin: "WHOLE VILLAGES", renk: RENK.lacivert },
        { bas: K(0, "by chance"), metin: "BY CHANCE", renk: RENK.altin },
      ]} />
      <BaslikBlok t={t} bas={K(1, "a blend")} satirlar={["THE BLEND"]} x={1470} y={300} boyut={96} hiza="orta" />
      <VurguRozet t={t} bas={t75} vurgu="75/25" x={1470} y={376} genislik={420} />
      <div style={{ position: "absolute", left: X, top: 540, width: W, height: 52, opacity: aCubuk, borderRadius: 14,
        overflow: "hidden", background: "#E4DECF" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: W * 0.75 * p75, background: RENK.lacivert }} />
        <div style={{ position: "absolute", left: W * 0.75, top: 0, bottom: 0, width: W * 0.25 * p25, background: RENK.koyuYesil }} />
      </div>
      <div style={{ ...yazi(RENK.lacivert), left: X, opacity: eout(ilerle(t, K(1, "sodium chloride"), 0.4)) }}>75% sodium<br />chloride</div>
      <div style={{ ...yazi(RENK.koyuYesil), left: X + W * 0.67, opacity: eout(ilerle(t, K(1, "potassium chloride"), 0.4)) }}>25% potassium<br />chloride</div>
      <div style={{ position: "absolute", left: 1470, top: 750, transform: `translate(-50%, 0) scale(${sc})`, opacity: al * sol(t, 1e9),
        whiteSpace: "nowrap", background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 22, padding: "10px 34px",
        textAlign: "center" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: RENK.gri }}>THE OTHERS</div>
        <div style={{ fontFamily: ANTON, fontSize: 52, color: RENK.mercan }}>ORDINARY SALT</div>
      </div>
    </>
  );
};

export default S12;
