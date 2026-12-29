// Sahne 29 — ek protein yağsız dokuyu korumadı; oruç günlerinde protein 1 g/kg'ın epey altında.
import React from "react";
import { Baslik, Etiket, INTER, Ikon, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const X = 900, W = 900, CIZGI = X + W * 0.75;

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const aPanel = eout(ilerle(t, c[1].bas, 0.5));
  const pDolu = eout(ilerle(t, K(1, "protein group"), 1.0));
  const aCizgi = eout(ilerle(t, K(1, "one gram per kilogram"), 0.5));
  const aGun = eout(ilerle(t, K(1, "fasting days"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])}>
        <Etiket t={t} bas={K(0, "extra protein")} bitis={c[1].bas - 0.2} capa={[575, 420]} konum={[220, 330]} metin="EXTRA PROTEIN" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "not spare")} metin="LEAN TISSUE" x={1370} y={170} boyut={92} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "not spare") + 0.2} metin="NOT SPARED" x={1370} y={275} boyut={92} renk={RENK.mercan} hiza="orta" />
      <Ikon t={t} bas={K(0, "lean tissue")} ad="carpi" x={1085} y={220} zemin={RENK.mercan} />
      {/* şematik ölçek: ek protein grubu 1 g/kg çizgisinin epey altında */}
      <div style={{ position: "absolute", left: X, top: 350, width: W, opacity: aPanel, fontFamily: INTER, fontWeight: 800,
        fontSize: 26, letterSpacing: 2, color: RENK.lacivert }}>PROTEIN GROUP · ONE POSSIBLE WEAK SPOT</div>
      <div style={{ position: "absolute", left: X, top: 398, width: W, height: 64, borderRadius: 16, opacity: aPanel,
        border: `4px solid ${RENK.lacivert}`, background: RENK.kagitAcik, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: X + 8, top: 406, height: 48, width: W * 0.48 * pDolu, borderRadius: 10, background: RENK.yesil, opacity: aPanel }} />
      <div style={{ position: "absolute", left: CIZGI - 3, top: 384, width: 6, height: 92, background: RENK.mercan, opacity: aCizgi }} />
      <div style={{ position: "absolute", left: CIZGI - 200, width: 400, top: 480, textAlign: "center", opacity: aCizgi,
        fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.mercan }}>1 g PER KG</div>
      <div style={{ position: "absolute", left: X, top: 480, opacity: aGun, fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.koyuYesil }}>ON FASTING DAYS</div>
      <div style={{ position: "absolute", left: 1720, top: 488, opacity: aPanel, fontFamily: INTER, fontWeight: 700, fontSize: 18,
        letterSpacing: 2, color: RENK.gri }}>ILLUSTRATIVE</div>
    </>
  );
};

export default S29;
