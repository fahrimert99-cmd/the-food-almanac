// Sahne 9 — tuz ve su tansiyonu yükseltir; düşük potasyum ritmi bozar.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tBas = K(0, "push blood pressure up"), tPot = K(1, "low potassium"), tRitim = K(1, "keep your heartbeat");
  const bitis = c[1].bas - 0.15;
  // nabız çizgisi: önce düzenli, sonra düzensiz atımlar
  const tE = K(1, "electrical signals");
  const p = eout(ilerle(t, tE, 2.6));
  const atim = [0, 120, 240, 335, 520];
  let d = "M 1180 700";
  atim.forEach((x, i) => {
    const b = 1200 + x, h = i < 3 ? 110 : i === 3 ? 60 : 130;
    d += ` L ${b} 700 L ${b + 16} ${700 - h} L ${b + 34} ${700 + h * 0.4} L ${b + 50} 700`;
  });
  d += " L 1840 700";
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1810])}>
        <Etiket t={t} bas={K(0, "blood pressure")} bitis={bitis} capa={[360, 640]} konum={[800, 200]} metin="BLOOD PRESSURE" renk={RENK.mercan} />
        <Etiket t={t} bas={tPot} capa={[800, 560]} konum={[800, 220]} metin="LOW POTASSIUM" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, K(0, "salt and water") - 0.3, 0.6))} taraf="sag" genislik={960} opak={0.96} />
      <Not t={t} bas={K(0, "salt and water")} bitis={bitis} metin="EXTRA SALT + WATER" x={1500} y={220} hiza="orta" boyut={34} agirlik={800} />
      <BaslikBlok t={t} bas={tBas} satirlar={["PRESSURE UP"]} x={1500} y={330} boyut={112} hiza="orta" renkler={[RENK.mercan]} />
      <BaslikBlok t={t} bas={tRitim - 0.1} satirlar={["RHYTHM OFF"]} x={1500} y={470} boyut={112} hiza="orta" renkler={[RENK.koyuYesil]} />
      {t > tE && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={d} fill="none" stroke={RENK.mercan} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" pathLength={1}
            strokeDasharray={1} strokeDashoffset={1 - p} />
        </svg>
      )}
      <div style={{ opacity: sol(t, 1e9) }}>
        <Not t={t} bas={tE + 0.2} metin="ELECTRICAL SIGNALS" x={1500} y={840} hiza="orta" boyut={30} agirlik={800} />
      </div>
    </>
  );
};

export default S09;
