// Sahne 7 — prostat: ceviz büyüklüğü (etiket) + temsili konum şeması.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, INTER, eout, ilerle, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sp, ap] = pop(t, K(0, "gland"), 0.55);
  const [sm, am] = pop(t, K(0, "bladder"), 0.55);
  const cx = 1560;
  const yazi = { fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, fill: RENK.lacivert } as const;
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])}>
        {/* boyalı alanın sert sağ kenarı yumuşatılır */}
        <div style={{ position: "absolute", left: 1080, top: 0, width: 840, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 100px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(0, "walnut")} capa={[380, 450]} konum={[430, 210]} metin="WALNUT" renk={RENK.altin} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "prostate")} metin={b.satirlar[0]} x={cx} y={180} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "about the size")} metin={b.not!} x={cx} y={258} boyut={32} hiza="orta" genislik={620} agirlik={800} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={am} transform={`translate(${cx} 455) scale(${sm})`}>
          <ellipse rx={145} ry={105} fill="#E9DDB8" stroke={RENK.lacivert} strokeWidth={5} />
          <text y={10} textAnchor="middle" style={yazi}>BLADDER</text>
        </g>
        <g opacity={ap} transform={`translate(${cx} 624) scale(${sp})`}>
          <ellipse rx={108} ry={60} fill={RENK.altin} stroke={RENK.lacivert} strokeWidth={5} />
          <text y={10} textAnchor="middle" style={{ ...yazi, fontSize: 27, fill: "#fff" }}>PROSTATE</text>
        </g>
        <text x={cx} y={724} textAnchor="middle" opacity={eout(ilerle(t, K(0, "gland"), 0.5))}
          style={{ ...yazi, fontSize: 22, fill: RENK.gri }}>ILLUSTRATIVE</text>
      </svg>
      <Not t={t} bas={K(0, "male reproductive")} metin="Part of the male reproductive system" x={cx} y={752} boyut={28} hiza="orta" genislik={620} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "most common")} vurgu="MOST COMMON" not="cancer there: in older men" x={cx} y={808} boyut={60}
        renk={RENK.mercan} genislik={520} />
    </>
  );
};

export default S07;
