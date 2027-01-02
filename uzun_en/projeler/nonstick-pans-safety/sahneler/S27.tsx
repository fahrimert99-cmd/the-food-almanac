// Sahne 27 — bırakılacak alışkanlık: boş yapışmaz tavayı ön ısıtmak.
import React from "react";
import { BaslikBlok, Etiket, Hap, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDur = K(0, "stop"), tBos = K(0, "empty"), tIc = K(1, "nothing"), tKuru = K(1, "dry pan"), tYuk = K(1, "extremely");
  const tSogan = K(1, "chopping"), tTel = K(1, "answering");
  const kor = eout(ilerle(t, tKuru, Math.max(1, tYuk - tKuru + 1.5)));
  const [sh, ah] = pop(t, tIc, 0.5);
  const [sy, ay] = pop(t, tYuk, 0.5);
  const [sp, ap] = pop(t, tTel, 0.5);
  const salla = t > tTel ? Math.sin((t - tTel) * 22) * 9 * Math.max(0, 1 - (t - tTel) / 1.6) : 0;
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 60, 1800])}>
        {/* tava tabanı ısındıkça kızarır */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <radialGradient id="kor27"><stop offset="0%" stopColor="#E8542E" stopOpacity={0.75} /><stop offset="100%" stopColor="#E8542E" stopOpacity={0} /></radialGradient>
          </defs>
          <ellipse cx={435} cy={650} rx={235} ry={58} fill="url(#kor27)" opacity={kor} />
          {/* bıçak üstündeki sahte harfleri örten yama */}
          <ellipse cx={1114} cy={848} rx={22} ry={8.5} fill="#dfdcd5" transform="rotate(-31 1114 848)" />
        </svg>
        <Etiket t={t} bas={tBos} capa={[300, 660]} konum={[330, 300]} metin="EMPTY NONSTICK PAN" renk={RENK.mercan} />
        <Etiket t={t} bas={tSogan} capa={[930, 760]} konum={[940, 400]} metin="CHOPPING AN ONION" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={tDur} satirlar={s.meta.baslik?.satirlar ?? ["NEVER HEAT", "IT EMPTY"]} x={1460} y={230} boyut={124} hiza="orta"
        renkler={[RENK.lacivert, RENK.mercan]} />
      <div style={{ position: "absolute", left: 1500, top: 500, transform: `translate(-50%, 0) scale(${sh})`, opacity: ah }}>
        <Hap metin="NOTHING TO ABSORB THE HEAT" renk={RENK.altin} boyut={30} />
      </div>
      <div style={{ position: "absolute", left: 1500, top: 610, transform: `translate(-50%, 0) scale(${sy})`, opacity: ay }}>
        <Hap metin="EXTREMELY HIGH TEMPERATURE" renk={RENK.mercan} boyut={30} />
      </div>
      <div style={{ position: "absolute", left: 1580, top: 740, transform: `translate(-50%, 0) scale(${sp})`, opacity: ap, display: "flex",
        alignItems: "center", gap: 16, whiteSpace: "nowrap" }}>
        <svg width={72} height={72} viewBox="0 0 48 48" style={{ transform: `rotate(${salla}deg)` }}>
          <rect x={13} y={3} width={22} height={42} rx={5} fill={RENK.lacivert} />
          <rect x={16} y={9} width={16} height={28} rx={2} fill={RENK.kagitAcik} />
          <circle cx={24} cy={41} r={2} fill={RENK.kagitAcik} />
        </svg>
        <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 2, color: RENK.lacivert }}>ANSWERING THE PHONE</span>
      </div>
    </>
  );
};

export default S27;
