// Sahne 29 — sitrat kalsiyumu bağlar; taze limon suyunda sitrik asit.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu,
  kelimeZamani, pop, sol } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCit = K(0, "citrate"), tCal = K(1, "calcium"), tKris = K(1, "crystals"), tStop = K(1, "stop");
  const tLim = K(2, "Lemon juice"), tAsit = K(2, "citric acid"), tGr = K(2, "one and a half");
  const bit = K(2, "Lemon") - 0.1;
  const birles = eout(ilerle(t, K(1, "bind"), 0.9));
  const top = (x: number, renk: string, ad: string, bas: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    const a = al * sol(t, bit);
    return a <= 0 ? null : (
      <div style={{ position: "absolute", left: x - 100, top: 330, width: 200, height: 200, borderRadius: "50%", background: renk,
        border: `5px solid ${RENK.kagitAcik}`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, transform: `scale(${sc})`, opacity: a, boxShadow: "0 8px 22px rgba(48,40,34,0.22)" }}>{ad}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1780])}>
        <Etiket t={t} bas={tKris} bitis={bit} capa={[1420, 700]} konum={[1420, 860]} metin="CRYSTALS" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={tAsit} capa={[470, 260]} konum={[1010, 440]} metin="CITRIC ACID" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(2, "fresh juice")} capa={[640, 790]} konum={[1130, 800]} metin="FRESH JUICE" renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={tCit} bitis={bit} metin="CITRATE" x={1300} y={180} boyut={130} renk={RENK.koyuYesil} hiza="orta" />
      {top(940, RENK.koyuYesil, "CITRATE", K(1, "Citrate"))}
      {top(1190 - 80 * birles, RENK.altin, "CALCIUM", tCal)}
      <div style={{ position: "absolute", left: 1400, width: 420, top: 310, textAlign: "center", fontFamily: ANTON, fontSize: 46,
        color: RENK.mercan, opacity: eout(ilerle(t, tStop, 0.5)) * sol(t, bit), lineHeight: 1.15 }}>HELPS STOP<br />GROWTH</div>
      <VurguRozet t={t} bas={tGr} vurgu="≈ 1.5 g" not="citric acid in two tablespoons" x={1350} y={130} genislik={480} />
      <Baslik t={t} bas={tLim} bitis={tGr - 0.1} metin="LEMON JUICE" x={1350} y={180} boyut={110} renk={RENK.lacivert} hiza="orta" />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S29;
