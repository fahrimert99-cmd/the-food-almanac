// Sahne 39 — Harvard izlem çalışması: ~69.000 kadın, ~42.000 erkek, ~30 yıl, 4 yılda bir diyet sorusu.
import React from "react";
import { ANTON, BaslikBlok, INTER, Kamera, KaynakEtiketi, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sayac } from "../kutuphane";

const Sayi: React.FC<{ t: number; bas: number; x: number; hedef: number; ad: string }> = ({ t, bas, x, hedef, ad }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: 450, width: 360, transform: `scale(${sc})`, opacity: al, textAlign: "center",
      background: "#FCF8EC", border: `4px solid ${RENK.koyuYesil}`, borderRadius: 26, padding: "10px 0 18px" }}>
      <div style={{ fontFamily: ANTON, fontSize: 92, lineHeight: 1.15, color: RENK.koyuYesil }}>≈{Number(sayac(t, bas, hedef, 0.8)).toLocaleString("en-US")}</div>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert }}>{ad}</div>
    </div>
  );
};

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bY = K(0, "thirty years"), b4 = K(0, "every four years");
  const x0 = 1110, w = 720;
  const pc = eout(ilerle(t, bY, 1.2));
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])} />
      <Panel a={eout(ilerle(t, 0.05, 0.5))} genislik={900} opak={0.9} />
      <BaslikBlok t={t} bas={K(0, "Harvard researchers")} satirlar={s.meta.baslik!.satirlar} x={1470} y={220} boyut={96} hiza="orta" />
      <Sayi t={t} bas={K(0, "69,000")} x={1090} hedef={69000} ad="women" />
      <Sayi t={t} bas={K(0, "42,000")} x={1490} hedef={42000} ad="men" />
      {/* yaklaşık 30 yıllık zaman çizgisi; her 4 yılda bir diyet sorusu */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={eout(ilerle(t, bY, 0.3))}>
          <line x1={x0} y1={760} x2={x0 + w * pc} y2={760} stroke={RENK.lacivert} strokeWidth={6} strokeLinecap="round" />
          <text x={x0 + w / 2} y={716} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, fill: RENK.lacivert }}>about 30 years</text>
        </g>
        {Array.from({ length: 8 }, (_, i) => {
          const [sc] = pop(t, b4 + i * 0.1, 0.4);
          return t >= b4 + i * 0.1 ? <circle key={i} cx={x0 + (w * i * 4) / 30} cy={760} r={15 * sc} fill={RENK.altin} stroke="#fff" strokeWidth={4} /> : null;
        })}
        <text x={x0 + w / 2} y={830} textAnchor="middle" opacity={eout(ilerle(t, b4, 0.4))}
          style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, fill: RENK.altin }}>diet asked every 4 years</text>
      </svg>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S39;
