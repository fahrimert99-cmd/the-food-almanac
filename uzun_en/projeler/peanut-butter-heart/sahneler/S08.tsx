// Sahne 8 — yağ değişimi: doymuş → doymamış, LDL düşer; yüksek LDL riski artırır.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; y: number; renk: string; metin: string }> = ({ t, bas, y, renk, metin }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: 1300, top: y, width: 560, height: 82, boxSizing: "border-box", display: "flex",
      alignItems: "center", justifyContent: "center", transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik,
      border: `4px solid ${renk}`, borderRadius: 999, fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 1.5,
      color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSwap = K(0, "swapping"), tSat = K(0, "saturated"), tUns = K(0, "unsaturated"), tLdl = K(0, "lower LDL");
  const tKotu = K(0, "bad cholesterol"), tYuk = K(1, "high levels"), tKalp = K(1, "heart attack"), tInme = K(1, "stroke");
  const pOk = eout(ilerle(t, tUns - 0.35, 0.4));
  const [sL, aL] = pop(t, tLdl, 0.55);
  // ikinci cümlede sağ sütun LDL riskine döner
  const cik = 1 - eout(ilerle(t, s.cumleler[1].bas - 0.3, 0.4));
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={tSat} capa={[360, 290]} konum={[300, 90]} metin="BUTTER" renk={RENK.mercan} />
        <Etiket t={t} bas={tUns} capa={[800, 660]} konum={[1030, 470]} metin="PEANUT BUTTER" renk={RENK.yesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, tSwap - 0.3, 0.6))} genislik={760} opak={0.9} />
      <Baslik t={t} bas={tSwap} metin="THE FAT SWAP" x={1580} y={190} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      {cik > 0 && (
        <div style={{ opacity: cik }}>
          <Kutu t={t} bas={tSat} y={290} renk={RENK.mercan} metin="SATURATED FAT" />
          <div style={{ position: "absolute", left: 1548, top: 376, opacity: pOk, fontFamily: ANTON, fontSize: 64, color: RENK.altin }}>↓</div>
          <Kutu t={t} bas={tUns} y={466} renk={RENK.yesil} metin="UNSATURATED FAT" />
          <div style={{ position: "absolute", left: 1300, width: 560, top: 590, textAlign: "center", transform: `scale(${sL})`, opacity: aL,
            fontFamily: ANTON, fontSize: 120, color: RENK.koyuYesil }}>LDL ↓</div>
          <div style={{ position: "absolute", left: 1300, width: 560, top: 750, textAlign: "center",
            opacity: eout(ilerle(t, tKotu, 0.5)), fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert }}>“bad” cholesterol</div>
        </div>
      )}
      <Baslik t={t} bas={K(1, "number")} bitis={tYuk} metin="YOUR DOCTOR" x={1580} y={380} boyut={80} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "watches")} bitis={tYuk} metin="WATCHES LDL" x={1580} y={480} boyut={80} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tYuk} metin="HIGH LDL" x={1580} y={380} boyut={120} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={K(1, "raise the risk")} metin="raises the risk of" x={1580} y={500} boyut={38} renk={RENK.lacivert} hiza="orta" font="inter" agirlik={700} />
      <Kutu t={t} bas={tKalp} y={580} renk={RENK.mercan} metin="HEART ATTACK" />
      <Kutu t={t} bas={tInme} y={690} renk={RENK.mercan} metin="STROKE" />
    </>
  );
};

export default S08;
