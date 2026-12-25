// Sahne 13 — altı eski çalışma ile birleştirme; günde bir porsiyon −%18.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tBir = K(0, "combined"), tAlti = K(0, "six earlier");
  const bitis = K(1, "across them") + 0.3;
  const kart = (x: number, y: number, bas: number, metin: string, dolgu: string, yazi: string) => {
    const [sc, al] = pop(t, bas, 0.45);
    return (
      <div key={metin + x + y} style={{ position: "absolute", left: x, top: y, width: 180, height: 110, opacity: al * sol(t, bitis),
        transform: `scale(${sc})`, background: dolgu, border: `3px solid ${RENK.lacivert}`, borderRadius: 12, display: "flex",
        alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: INTER, fontWeight: 800, fontSize: 24, color: yazi }}>{metin}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 50, 1820])}>
        <Etiket t={t} bas={K(1, "yogurt") - 0.05} capa={[660, 430]} konum={[900, 180]} metin="YOGURT" renk={RENK.altin} boyut={30} />
      </Kamera>
      <KaynakEtiketi t={t} metin="Chen et al. · BMC Medicine · 2014" />
      {kart(1410, 200, tBir, "THEIR RESULTS", RENK.altin, "#fff")}
      {[0, 1, 2, 3, 4, 5].map((k) => kart(1210 + (k % 3) * 200, 390 + Math.floor(k / 3) * 130, tAlti + k * 0.12, `STUDY ${k + 1}`, RENK.kagitAcik, RENK.lacivert))}
      {kart(1410, 700, K(0, "studies of yogurt"), "COMBINED", RENK.koyuYesil, "#fff")}
      <div style={{ position: "absolute", left: 1500, top: 640, transform: "translateX(-50%)", fontFamily: ANTON, fontSize: 48, color: RENK.altin,
        opacity: pop(t, K(0, "studies of yogurt"), 0.4)[1] * sol(t, bitis) }}>↓</div>
      <BaslikBlok t={t} bas={K(1, "daily serving") - 0.1} satirlar={b.satirlar} x={1490} y={190} boyut={104} hiza="orta" />
      <Not t={t} bas={K(1, "8 ounces") - 0.05} metin="about 8 ounces" x={1490} y={385} hiza="orta" genislik={500} boyut={38} />
      <VurguRozet t={t} bas={K(1, "18 percent") - 0.05} vurgu={b.vurgu!} not={b.not} x={1490} y={490} genislik={500} boyut={160} />
    </>
  );
};

export default S13;
