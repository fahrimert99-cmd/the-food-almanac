// Sahne 14 — kohort: 47.228 erkek, anketler, 1986–2004 zaman çizgisi (sağ boş kâğıtta).
import React from "react";
import { BaslikBlok, Etiket, Hap, INTER, KaynakEtiketi, Kamera, Not, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// takvimdeki uydurma rakamlar: kâğıt rengi küçük yamalar
const RAKAM: [number, number, string][] = [
  [152, 224, "#F2ECD4"],
  [251, 201, "#F7F2DC"],
  [348, 181, "#F7F2DC"],
  [441, 160, "#F0ECCF"],
  [527, 142, "#F4F0D7"],
  [153, 299, "#F3ECD2"],
  [253, 275, "#F5F3DE"],
  [351, 254, "#F6F1DD"],
  [442, 234, "#F2EED1"],
  [530, 214, "#F5EFD5"],
  [156, 371, "#F5EED4"],
  [256, 347, "#F6F0DA"],
  [353, 329, "#F2F1DC"],
  [445, 308, "#EBE7C4"],
  [530, 285, "#ECE8CB"],
  [60, 434, "#C9C9AF"],
  [259, 422, "#E3DCC9"],
  [353, 396, "#F0EAD2"]];

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYil = K(1, "1986"), tSon = K(1, "2004");
  const pCizgi = einout(ilerle(t, tYil, Math.max(0.6, tSon - tYil)));
  const haplar = [
    { bas: K(0, "aged"), metin: "AGED 40–75", y: 440 },
    { bas: K(0, "no known"), metin: "NO KNOWN DIVERTICULAR DISEASE", y: 540 },
  ];
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 16, 1860])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {RAKAM.map(([x, y, renk], i) => <ellipse key={i} cx={x + 1} cy={y} rx={9} ry={8} fill={renk} />)}
          <ellipse cx={257} cy={482} rx={29} ry={14} fill="#F6F3E3" transform="rotate(-20 257 482)" />
          <ellipse cx={850} cy={366} rx={11} ry={14} fill="#E6E5D8" />
        </svg>
        <Etiket t={t} bas={K(1, "questionnaires")} capa={[520, 580]} konum={[640, 890]} metin="QUESTIONNAIRES" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <BaslikBlok t={t} bas={K(0, "47,228") - 0.1} satirlar={["47,228 MEN"]} x={1540} y={270} boyut={140} hiza="orta" />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: 1540, top: h.y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
            <Hap metin={h.metin} renk={RENK.yesil} boyut={28} />
          </div>
        );
      })}
      <Not t={t} bas={K(1, "what they ate")} metin="What they ate, reported repeatedly" x={1540} y={640} hiza="orta" genislik={640} boyut={30} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: eout(ilerle(t, tYil - 0.2, 0.4)) }}>
        <line x1={1280} x2={1800} y1={790} y2={790} stroke={RENK.murekkep} strokeOpacity={0.2} strokeWidth={8} strokeLinecap="round" />
        <line x1={1280} x2={1280 + 520 * pCizgi} y1={790} y2={790} stroke={RENK.altin} strokeWidth={8} strokeLinecap="round" />
        {[[1280, "1986", tYil], [1800, "2004", tSon]].map(([x, m, b]) => (
          <g key={m as string} opacity={eout(ilerle(t, b as number, 0.3))}>
            <circle cx={x as number} cy={790} r={15} fill={RENK.altin} stroke="#fff" strokeWidth={4} />
            <text x={x as number} y={865} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 38, fill: RENK.lacivert }}>{m as string}</text>
          </g>
        ))}
      </svg>
    </>
  );
};

export default S14;
