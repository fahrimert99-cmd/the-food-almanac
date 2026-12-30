// Sahne 20 — 2025 denemesi: zamanlanmış 40 g protein, antrenmana bir şey eklemedi.
import React from "react";
import { AdimAkisi, Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, Img, staticFile, Hap, pop } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const c2 = s.cumleler[2].bas;
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        {/* plakalardaki sahte yazılar: görselin bulanık kopyasıyla silinir */}
        {[[418, 312, 72, 46], [392, 358, 28, 40], [532, 568, 34, 46], [1100, 300, 32, 38], [1103, 463, 24, 24]].map(([x, y, rx, ry], i) => (
          <Img key={i} src={staticFile("img/tam/20.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080,
            filter: "blur(9px)", clipPath: `ellipse(${rx}px ${ry}px at ${x}px ${y}px)` }} />
        ))}
        <Etiket t={t} bas={K(2, "40 gram")} capa={[1235, 640]} konum={[1610, 440]} metin="40 g PROTEIN" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <div style={{ opacity: 1 - eout(ilerle(t, 7.8, 0.4)) }}>
        <AdimAkisi t={t} x={960} y={160} numarali={false} adimlar={[
          { bas: K(1, "Thirty"), metin: "30 MEN", renk: RENK.altin },
          { bas: K(1, "untrained"), metin: "UNTRAINED · OLDER", renk: RENK.lacivert },
          { bas: K(1, "12 weeks"), metin: "12 WEEKS", renk: RENK.yesil },
        ]} />
      </div>
      <div style={{ position: "absolute", left: 960, top: 150, transform: "translate(-50%, -50%)", display: "flex", gap: 22 }}>
        {[{ bas: K(2, "before sleep"), metin: "BEFORE SLEEP" }, { bas: K(2, "after exercise"), metin: "OR AFTER EXERCISE" }].map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <div key={h.metin} style={{ transform: `scale(${sc})`, opacity: al }}>
              <Hap metin={h.metin} renk={RENK.altin} boyut={32} />
            </div>
          );
        })}
      </div>
      <VurguRozet t={t} bas={K(2, "added nothing")} vurgu="NOTHING ADDED" not="beyond the training itself" x={960} y={820}
        genislik={680} boyut={70} renk={RENK.mercan} />
    </>
  );
};

export default S20;
