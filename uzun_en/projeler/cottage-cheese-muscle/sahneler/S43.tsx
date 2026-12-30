// Sahne 43 — porsiyon boyu: tek kap, yarım fincan, aile boyu.
import React from "react";
import { ANTON, BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCik = K(2, "Protein") - 0.25;
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 34, 1820])}>
        <Etiket t={t} bas={K(1, "single snack cups")} capa={[420, 700]} konum={[420, 920]} metin="SNACK CUP" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "half cup")} bitis={tCik} capa={[900, 650]} konum={[880, 920]} metin="LABEL: ½ CUP" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "check")} satirlar={["2. CHECK THE", "SERVING SIZE"]} x={70} y={170} boyut={76} />
      <VurguRozet t={t} bas={K(1, "5 to 6")} bitis={tCik} vurgu="5–6 OZ" not="often in a single cup" x={830} y={50} genislik={400} boyut={92} />
      {[{ m: "PROTEIN ↑", k: "Protein", r: RENK.yesil, x: 560 }, { m: "SODIUM ↑", k: "sodium", r: RENK.mercan, x: 880 }].map((h) => {
        const [sc, al] = pop(t, K(2, h.k), 0.5);
        return al > 0 ? (
          <div key={h.m} style={{ position: "absolute", left: h.x, top: 70, opacity: al, transform: `scale(${sc})`,
            background: h.r, color: "#fff", borderRadius: 999, padding: "16px 36px", fontFamily: ANTON, fontSize: 54, whiteSpace: "nowrap" }}>{h.m}</div>
        ) : null;
      })}
    </>
  );
};

export default S43;
