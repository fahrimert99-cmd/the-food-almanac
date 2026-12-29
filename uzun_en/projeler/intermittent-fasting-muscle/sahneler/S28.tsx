// Sahne 28 — yaklaşık 5 lb kayıp: ~3 lb yağ, ~2 lb yağsız doku.
import React from "react";
import { ANTON, Baslik, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const X = 1080, W = 760;

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const aCubuk = eout(ilerle(t, K(0, "nearly five pounds"), 0.8));
  const tYag = K(1, "three pounds"), tYagsiz = K(1, "two pounds");
  const pYag = eout(ilerle(t, tYag, 0.6)), pYs = eout(ilerle(t, tYagsiz, 0.6));
  const tPay = K(2, "big share");
  const vurgula = eout(ilerle(t, tPay, 0.5));
  const yazi: React.CSSProperties = { position: "absolute", top: 0, textAlign: "center", fontFamily: ANTON, color: "#fff", lineHeight: "64px" };
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [0, 0, 1920])} />
      <Baslik t={t} bas={0.2} metin={s.meta.baslik?.satirlar[0] ?? "LEAN SHARE"} x={X + W / 2} y={190} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "nearly five pounds")} metin="NEARLY 5 LB LOST" x={X + W / 2} y={340} boyut={54} renk={RENK.koyuYesil} hiza="orta" />
      {/* 3 + 2 pay çubuğu */}
      <div style={{ position: "absolute", left: X, top: 400, width: W, height: 120, opacity: aCubuk }}>
        <div style={{ position: "absolute", inset: 0, width: W * aCubuk, border: `4px solid ${RENK.lacivert}`, borderRadius: 18, boxSizing: "border-box" }} />
        <div style={{ position: "absolute", left: 8, top: 8, height: 104, width: (W * 0.6 - 10) * pYag, background: RENK.altin, borderRadius: 12, overflow: "hidden" }}>
          <div style={{ ...yazi, width: W * 0.6 - 10, top: 20, fontSize: 50 }}>≈ 3 LB FAT</div>
        </div>
        <div style={{ position: "absolute", left: W * 0.6 + 4, top: 8, height: 104, width: (W * 0.4 - 12) * pYs, background: RENK.mercan, borderRadius: 12, overflow: "hidden",
          boxShadow: `0 0 0 ${6 * vurgula}px ${RENK.lacivert}` }}>
          <div style={{ ...yazi, width: W * 0.4 - 12, top: 20, fontSize: 46 }}>≈ 2 LB LEAN</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: X + W * 0.6, width: W * 0.4, top: 538, textAlign: "center", opacity: pYs,
        fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: RENK.mercan }}>LEAN TISSUE</div>
      <VurguRozet t={t} bas={tPay} vurgu={s.meta.baslik?.vurgu ?? "40%"} not={s.meta.baslik?.not ?? "of the weight lost"}
        x={X + W / 2} y={610} renk={RENK.mercan} genislik={440} boyut={150} />
    </>
  );
};

export default S28;
