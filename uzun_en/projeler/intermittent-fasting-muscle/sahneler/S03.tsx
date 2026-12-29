// Sahne 3 — videonun vaadi: kası korumak ve kimlerin doktorsuz aç kalmaması gerektiği.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 0, 1840])}>
        {/* dambıl ucundaki sahte harfler: aynı tonda düz metal kapak */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(517 686) rotate(-20)">
            <ellipse rx={52} ry={87} fill="#A9A8A2" stroke="#3a3632" strokeWidth={3} />
            <ellipse rx={38} ry={66} fill="none" stroke="#5d5a55" strokeWidth={2} opacity={0.7} />
            <ellipse rx={14} ry={22} fill="#4a4641" />
            <path d="M -30 -38 Q -40 0 -28 40" fill="none" stroke="#E4E2DA" strokeWidth={6} strokeLinecap="round" />
          </g>
        </svg>
        <Etiket t={t} bas={K(0, "muscle")} capa={[400, 420]} konum={[230, 290]} metin="MUSCLE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "doctor")} capa={[1550, 850]} konum={[1740, 520]} metin="DOCTOR" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "guard")} metin="GUARD YOUR MUSCLE" x={70} y={135} boyut={74} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "who shouldn't")} metin="WHO SHOULDN'T FAST?" x={1850} y={145} boyut={70} hiza="sag" renk={RENK.mercan} />
    </>
  );
};

export default S03;
