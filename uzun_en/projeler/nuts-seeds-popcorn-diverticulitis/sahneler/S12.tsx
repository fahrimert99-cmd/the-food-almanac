// Sahne 12 — büyüteç: kanıt azdı; mantıklı bir resim kanıt değildir.
import React from "react";
import { BaslikBlok, Hap, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tBak = K(3, "went looking");
  const [sc, al] = pop(t, K(1, "starting point"), 0.5);
  const pIsik = eout(ilerle(t, tBak, 1.2));
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 34, 1820])}>
        {pIsik > 0 && (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <circle cx={862} cy={380} r={285} fill="none" stroke={RENK.altinAcik} strokeWidth={14} pathLength={1}
              strokeDasharray={1} strokeDashoffset={1 - pIsik} strokeLinecap="round" transform="rotate(-90 862 380)" />
          </svg>
        )}
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "little evidence") - 0.1} satirlar={["LITTLE", "EVIDENCE"]} x={80} y={270} boyut={120} />
      <Not t={t} bas={K(0, "behind it")} metin="behind the old rule" x={84} y={490} boyut={34} />
      <div style={{ position: "absolute", left: 1520, top: 160, transform: `translate(-50%, 0) scale(${sc})`, opacity: al }}>
        <Hap metin="STARTING POINT" renk={RENK.altin} boyut={34} />
      </div>
      <Not t={t} bas={K(1, "research")} metin="for research" x={1520} y={240} hiza="orta" boyut={30} genislik={400} />
      <VurguRozet t={t} bas={K(2, "not proof")} vurgu="NOT PROOF" x={1520} y={305} boyut={76} renk={RENK.mercan} genislik={440} />
      <Not t={t} bas={tBak} metin="So researchers went looking" x={1520} y={462} hiza="orta" boyut={32} genislik={620} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S12;
