// Sahne 34 — bir bardak meyve suyu: kalori, 31 g şeker, ~8 çay kaşığı.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kasik: React.FC<{ t: number; bas: number; x: number }> = ({ t, bas, x }) => {
  const [sc, al] = pop(t, bas, 0.4);
  return (
    <g transform={`translate(${x} 830) scale(${sc})`} opacity={al}>
      <line x1={0} y1={10} x2={0} y2={80} stroke={RENK.lacivert} strokeWidth={9} strokeLinecap="round" />
      <ellipse cx={0} cy={-6} rx={24} ry={31} fill="#D9D5CC" stroke={RENK.lacivert} strokeWidth={4} />
      <path d="M-18 -8 Q0 -46 18 -8 Q0 6 -18 -8 Z" fill="#fff" stroke={RENK.lacivert} strokeWidth={3} />
    </g>
  );
};

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b8 = K(1, "8 teaspoons");
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 0, 1860])}>
        <Etiket t={t} bas={K(0, "bottled")} capa={[360, 400]} konum={[180, 540]} renk={RENK.altin} metin="BOTTLED" bitis={K(1, "That's")} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "United States")} />}
      <Baslik t={t} bas={K(0, "one cup")} metin="1 CUP JUICE" renk={RENK.lacivert} x={1400} y={220} boyut={130} hiza="orta" />
      <Not t={t} bas={K(0, "134")} metin="about 134 calories" x={1400} y={320} hiza="orta" genislik={700} boyut={46} agirlik={800} />
      <VurguRozet t={t} bas={K(0, "31")} vurgu="31 g" not="of sugar" x={1400} y={420} genislik={460} boyut={170} renk={RENK.mercan} />
      <Not t={t} bas={b8 - 0.45} metin="almost 8 teaspoons" x={1400} y={710} hiza="orta" genislik={700} boyut={48} agirlik={800} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 8 }, (_, i) => <Kasik key={i} t={t} bas={b8 - 0.1 + i * 0.07} x={1155 + i * 70} />)}
      </svg>
    </>
  );
};

export default S34;
