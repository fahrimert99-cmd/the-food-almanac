// Sahne 22 — polifenoller: nardan yükselen bitki bileşikleri, antioksidan etki.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Not, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// temsili halka molekülleri (altıgen): [x, y, yarıçap]
const HALKALAR: [number, number, number][] = [[880, 300, 40], [975, 245, 32], [1010, 390, 28], [890, 160, 26]];
const altigen = (x: number, y: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => `${x + r * Math.cos((i * Math.PI) / 3)},${y + r * Math.sin((i * Math.PI) / 3)}`).join(" ");

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPoli = K(0, "polyphenols"), tAnti = K(1, "antioxidants");
  const [sc, al] = pop(t, tAnti, 0.55);
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [40, 30, 1780])}>
        <Parcaciklar t={t} bas={tPoli} kaynak={[620, 330]} hedef={[950, 200]} adet={40} aralik={0.22} omur={2} kavis={-60}
          renk={RENK.altin} boyut={7} tohum="s22" />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {HALKALAR.map(([x, y, r], i) => {
            const b = K(0, "plant compounds") + i * 0.18;
            const a = eout(ilerle(t, b, 0.6));
            const yy = y + (1 - a) * 80 - ilerle(t, b, 8) * 30;
            return (
              <g key={i} opacity={a}>
                <polygon points={altigen(x, yy, r)} fill={RENK.kagitAcik} stroke={RENK.koyuYesil} strokeWidth={5} strokeLinejoin="round" />
                <circle cx={x} cy={yy} r={r * 0.48} fill="none" stroke={RENK.koyuYesil} strokeWidth={3} />
              </g>
            );
          })}
        </svg>
        <Etiket t={t} bas={K(0, "Pomegranates")} capa={[300, 420]} konum={[230, 130]} metin="POMEGRANATE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={tPoli} satirlar={s.meta.baslik?.satirlar ?? []} x={1840} y={270} boyut={128} hiza="sag" renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(0, "large family")} metin="a large family of plant compounds" x={1840} y={362} hiza="sag" boyut={36} />
      <div style={{ position: "absolute", left: 1490, top: 540, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        background: RENK.kagitAcik, border: `4px solid ${RENK.altin}`, borderRadius: 26, padding: "18px 44px", textAlign: "center",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)", whiteSpace: "nowrap", fontFamily: INTER, fontWeight: 800 }}>
        <div style={{ fontSize: 48, letterSpacing: 3, color: RENK.altin }}>ANTIOXIDANTS</div>
        <div style={{ fontSize: 30, color: RENK.lacivert, marginTop: 6, opacity: eout(ilerle(t, K(1, "help limit"), 0.4)) }}>help limit a kind of</div>
        <div style={{ fontSize: 30, color: RENK.lacivert, opacity: eout(ilerle(t, K(1, "chemical damage"), 0.4)) }}>chemical damage</div>
      </div>
    </>
  );
};

export default S22;
