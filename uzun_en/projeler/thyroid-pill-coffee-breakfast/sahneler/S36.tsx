// Sahne 36 — lif: kavanoz etiketi, 1996 raporu, buğday kepeği ve "sabit miktar" sonucu.
import React from "react";
import { Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "steady amount"), 0.5);
  const [sn, an] = pop(t, K(0, "small 1996"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [20, 10, 1870], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "fiber supplements")} bitis={K(1, "Wheat")} capa={[780, 700]} konum={[300, 870]} metin="FIBER SUPPLEMENTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "Wheat bran")} bitis={K(2, "Fiber")} capa={[1180, 310]} konum={[1440, 150]} metin="WHEAT BRAN" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "medicine")} bitis={K(2, "Fiber")} capa={[1155, 720]} konum={[1550, 880]} metin="BOUND THE MEDICINE" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 56, top: 128, transform: `scale(${sn})`, transformOrigin: "0 50%", opacity: an * sol(t, K(1, "Wheat")),
        background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "10px 26px", fontFamily: INTER,
        fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>SMALL REPORT · 1996</div>
      <VurguRozet t={t} bas={K(0, "needed less")} bitis={K(1, "Wheat")} vurgu="DOSE ↓" not="some patients" x={1650} y={130} renk={RENK.yesil} genislik={400} />
      <VurguRozet t={t} bas={K(1, "lab tests")} bitis={K(2, "Fiber")} vurgu="LAB TESTS" x={300} y={130} boyut={64} />
      <div style={{ position: "absolute", left: 960, top: 36, transform: `translate(-50%,0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "18px 44px", fontFamily: INTER, fontWeight: 800, fontSize: 38 }}>
        KEEP FIBER STEADY, NOT ZERO
      </div>
      <VurguRozet t={t} bas={K(2, "still good")} vurgu="FIBER ✓" not="still good for you" x={1700} y={130} renk={RENK.yesil} boyut={64} genislik={320} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S36;
