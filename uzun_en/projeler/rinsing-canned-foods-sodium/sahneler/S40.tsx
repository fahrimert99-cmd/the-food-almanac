// Sahne 40 — 85 denemelik derleme: sodyum azaldıkça tansiyon da düşme eğiliminde (temsili ok).
import React from "react";
import { Baslik, Hap, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDus = K(1, "fall steadily");
  const p = eout(ilerle(t, tDus, 2.2));
  const a = [1230, 190], b = [400, 580];
  const ux = a[0] + (b[0] - a[0]) * p, uy = a[1] + (b[1] - a[1]) * p;
  const aci = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  const [sc, al] = pop(t, K(1, "larger effect"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        {p > 0 && (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <line x1={a[0]} y1={a[1]} x2={ux} y2={uy} stroke={RENK.mercan} strokeWidth={12} strokeLinecap="round" />
            <polygon points="30,0 -10,-24 -10,24" fill={RENK.mercan} transform={`translate(${ux} ${uy}) rotate(${aci})`} />
            <g transform={`translate(${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2}) rotate(${aci - 180})`}
              opacity={eout(ilerle(t, tDus + 1.0, 0.5))} fontFamily={INTER} fontWeight={800} textAnchor="middle">
              <text y={-62} fontSize={32} fill={RENK.lacivert}>LESS SODIUM, LOWER PRESSURE</text>
              <text y={-26} fontSize={20} letterSpacing={3} fill={RENK.gri}>ILLUSTRATIVE</text>
            </g>
          </svg>
        )}
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <Baslik t={t} bas={K(0, "small steps")} metin="SMALL STEPS ADD UP" x={56} y={170} boyut={76} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "85")} vurgu="85" not="trials, at least 4 weeks each" x={300} y={240} genislik={400} />
      <div style={{ position: "absolute", left: 1530, top: 140, opacity: al, transform: `translateX(-50%) scale(${sc})`, textAlign: "center" }}>
        <Hap metin="HIGH PRESSURE: LARGER EFFECT" renk={RENK.mercan} boyut={26} />
      </div>
    </>
  );
};

export default S40;
