// Sahne 50: bilmediklerimiz; FDA rakamı kesin çizgi değil
import React from "react";
import { ANTON, BaslikBlok, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tQ = K(0, "what"), tN = K(1, "no trial"), tAge = K(1, "sixties"), tF = K(2, "the FDA figure"),
    tC = K(2, "a caution"), tL = K(2, "not a precise line");
  const bit = tF - 0.25;
  const a = (bas: number, b = 1e9) => eout(ilerle(t, bas, 0.5)) * sol(t, b);
  const yazi: React.CSSProperties = { position: "absolute", left: 250, width: 600, textAlign: "center", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert };
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        {/* çizimdeki sahte imzayı örten yama */}
        <div style={{ position: "absolute", left: 1454, top: 742, width: 42, height: 26, borderRadius: "50%",
          background: "radial-gradient(closest-side, rgb(193,190,177) 72%, rgba(193,190,177,0))" }} />
      </Kamera>
      {/* yazılar boş sol sayfada */}
      <BaslikBlok t={t} bas={tQ} bitis={bit} satirlar={["WHAT DON'T", "WE KNOW?"]} x={545} y={320} boyut={92} hiza="orta" />
      <div style={{ ...yazi, top: 500, fontSize: 40, opacity: a(tN, bit) }}>No trial has pinned down<br />a safe amount</div>
      <div style={{ ...yazi, top: 650, opacity: a(tAge, bit) }}>
        <span style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 76, color: RENK.mercan }}>60s AND BEYOND</span>
      </div>
      <BaslikBlok t={t} bas={tF} satirlar={["THE FDA", "FIGURE"]} x={545} y={310} boyut={92} hiza="orta" />
      <div style={{ ...yazi, top: 470, fontSize: 48, opacity: a(tC) }}>A CAUTION</div>
      {/* keskin sınır yerine yumuşak geçiş */}
      <div style={{ position: "absolute", left: 300, top: 580, width: 500, height: 56, borderRadius: 999, opacity: a(tL),
        background: `linear-gradient(to right, ${RENK.yesil}, ${RENK.altin} 50%, ${RENK.mercan})` }} />
      <div style={{ ...yazi, left: 300, width: 500, top: 648, display: "flex", justifyContent: "space-between", fontSize: 28, opacity: a(tL) }}>
        <span>SAFE</span><span>UNSAFE</span>
      </div>
      <div style={{ ...yazi, top: 718, fontSize: 36, opacity: a(tL + 0.4) }}>Not a precise line</div>
    </>
  );
};

export default S50;
