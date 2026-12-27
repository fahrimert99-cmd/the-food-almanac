// Sahne 28 — avokado diyetindeki düşüşün yarıdan fazlası avokadosuz da görüldü.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKart = K(1, "More than half"), tYok = K(1, "no avocado at all"), tYag = K(1, "replacing saturated fat");
  const p = eout(ilerle(t, tKart - 0.1, 0.5));
  const p1 = einout(ilerle(t, tKart, 1.0)), p2 = einout(ilerle(t, K(1, "also showed up"), 1.2));
  const pN = eout(ilerle(t, tYok, 0.5));
  const W = 640;
  const satir = (ad: string, deger: string, gen: number, renk: string, y: number, op: number) => (
    <div style={{ position: "absolute", left: 36, top: y, width: W, opacity: op }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>
        <span>{ad}</span><span style={{ color: renk }}>{deger}</span>
      </div>
      <div style={{ marginTop: 10, height: 54, width: gen, borderRadius: 10, background: renk }} />
    </div>
  );
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        <Etiket t={t} bas={tYag} capa={[860, 520]} konum={[860, 140]} metin="SATURATED FAT" renk={RENK.mercan} />
        <Etiket t={t} bas={tYok + 0.3} capa={[410, 500]} konum={[360, 140]} metin="AVOCADO" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "those numbers") - 0.3} satirlar={["THE SWAP", "DID A LOT"]} x={1150} y={190} boyut={104} />
      <div style={{ position: "absolute", left: 1130, top: 420, width: W + 72, height: 340, opacity: p, borderRadius: 24,
        background: RENK.kagitAcik, boxShadow: "0 12px 30px rgba(48,40,34,0.18)" }}>
        <div style={{ position: "absolute", left: 36, top: 22, fontFamily: INTER, fontWeight: 800, fontSize: 22, letterSpacing: 3, color: RENK.altin }}>
          LDL DROP, mg/dL</div>
        {satir("With avocado", "−13.5", W * p1, RENK.yesil, 72, 1)}
        {satir("No avocado", "−8.3", W * (8.3 / 13.5) * p2, RENK.koyuYesil, 194, pN > 0 || p2 > 0 ? 1 : 0)}
        {/* yarı çizgisi */}
        <div style={{ position: "absolute", left: 36 + W / 2, top: 112, height: 196, borderLeft: `4px dashed ${RENK.lacivert}`, opacity: p2 }} />
        <div style={{ position: "absolute", left: 36 + W / 2 - 60, width: 120, top: 302, textAlign: "center", fontFamily: INTER, fontWeight: 800,
          fontSize: 22, color: RENK.lacivert, opacity: p2 }}>HALF</div>
      </div>
    </>
  );
};

export default S28;
