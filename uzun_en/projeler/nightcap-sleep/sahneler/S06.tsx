// Sahne 6: doz vücut ağırlığına bağlı: 180 pound için yaklaşık 3 kadeh.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tKilo = K(1, "180 pounds"), tUc = K(1, "three"), tYudum = K(2, "tiny sip");
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])}>
        <Etiket t={t} bas={K(0, "body weight")} capa={[570, 205]} konum={[960, 120]} metin="BODY WEIGHT" renk={RENK.altin} />
      </Kamera>
      <Not t={t} bas={tKilo} metin="For a 180 pound man" x={1500} y={190} hiza="orta" genislik={640} boyut={44} agirlik={800} />
      <Baslik t={t} bas={K(1, "roughly")} metin="ABOUT" x={1500} y={310} boyut={84} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tUc} metin="3 DRINKS" x={1500} y={430} boyut={140} renk={RENK.koyuYesil} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {[0, 1, 2].map((k) => {
          const [sc, al] = pop(t, tUc + 0.15 + k * 0.18, 0.5);
          return (
            <g key={k} opacity={al} transform={`translate(${1320 + k * 180} 610) scale(${sc})`}>
              <path d="M -52 -8 L 52 -8 L 43 66 L -43 66 Z" fill="#C57A2C" />
              <path d="M -60 -70 L 60 -70 L 45 72 L -45 72 Z" fill="none" stroke={RENK.murekkep} strokeWidth={7} strokeLinejoin="round" />
            </g>
          );
        })}
      </svg>
      <Not t={t} bas={tUc + 0.3} metin="American standard drinks" x={1500} y={705} hiza="orta" genislik={640} boyut={30} />
      <VurguRozet t={t} bas={tYudum - 0.1} vurgu="NOT A TINY SIP" x={1500} y={780} boyut={70} genislik={560} renk={RENK.mercan} />
    </>
  );
};

export default S06;
