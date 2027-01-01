// Sahne 6 — sıcaklık ölçeği ve 20 dakikada ikiye katlanma.
import React from "react";
import { ANTON, Baslik, INTER, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop,
} from "../kutuphane";

const X = 1100, UST = 200, ALT = 880;
const Y40 = 680, Y140 = 330;

const Bakteri: React.FC<{ t: number; bas: number; x: number; y: number; aci: number }> = ({ t, bas, x, y, aci }) => {
  const [sc, al] = pop(t, bas, 0.45);
  return (
    <div style={{ position: "absolute", left: x - 31, top: y - 14, width: 62, height: 28, borderRadius: 14, background: RENK.mercan,
      border: `3px solid ${RENK.murekkep}`, opacity: al, transform: `rotate(${aci}deg) scale(${sc})` }} />
  );
};

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const tBolge = K(0, "danger zone"), t40 = K(0, "40"), t140 = K(0, "140");
  const pT = eout(ilerle(t, tBolge, 0.7));
  const pB = eout(ilerle(t, t40, Math.max(0.6, t140 - t40 + 0.4)));
  const tBak = K(1, "some bacteria"), tIki = K(1, "double"), t20 = K(1, "20");
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 34, 1830])} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={pT}>
          <rect x={X - 26} y={UST} width={52} height={ALT - UST} rx={26} fill="#FCF8EC" stroke={RENK.murekkep} strokeWidth={4} />
          <rect x={X - 18} y={Y40 - (Y40 - Y140) * pB} width={36} height={(Y40 - Y140) * pB} fill={RENK.mercan} />
        </g>
        {[[Y40, t40, "40°F"], [Y140, t140, "140°F"]].map(([y, bas, ad]) => (
          <g key={ad} opacity={eout(ilerle(t, bas as number, 0.4))}>
            <line x1={X - 40} x2={X + 44} y1={y as number} y2={y as number} stroke={RENK.murekkep} strokeWidth={5} />
            <text x={X + 60} y={(y as number) + 20} style={{ fontFamily: ANTON, fontSize: 56, fill: RENK.lacivert }}>{ad}</text>
          </g>
        ))}
      </svg>
      <Baslik t={t} bas={tBolge} metin={m.baslik!.satirlar[0]} x={1580} y={210} boyut={90} hiza="orta" renk={RENK.mercan} />
      <VurguRozet t={t} bas={t140 + 0.3} vurgu={m.baslik!.vurgu!} not="Fahrenheit" x={1580} y={290} genislik={460} boyut={90} />
      <Bakteri t={t} bas={tBak} x={1390} y={640} aci={-15} />
      <Bakteri t={t} bas={tIki} x={1520} y={640} aci={20} />
      <Bakteri t={t} bas={tIki + 0.45} x={1660} y={610} aci={-30} />
      <Bakteri t={t} bas={tIki + 0.55} x={1660} y={690} aci={15} />
      <Not t={t} bas={tIki} metin="some bacteria can double" x={1580} y={750} hiza="orta" boyut={34} agirlik={800} genislik={600} />
      <Baslik t={t} bas={t20} metin="IN AS LITTLE AS 20 MIN" x={1580} y={850} boyut={58} hiza="orta" renk={RENK.koyuYesil} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
    </>
  );
};

export default S06;
