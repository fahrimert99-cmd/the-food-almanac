// Sahne 51 — boş hastane odası; sağda "yaklaşık yarısı" (10 noktadan 5'i dolar).
import React from "react";
import { Baslik, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tStudy = K(1, "surveillance"), tHalf = K(1, "about half"), tNot = K(2, "not mold");
  const haplar = [
    { bas: K(2, "Salmonella"), metin: "SALMONELLA", x: 1290, renk: RENK.mercan },
    { bas: K(2, "Listeria"), metin: "LISTERIA", x: 1640, renk: RENK.mercan },
  ];
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1840])} />
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <Baslik t={t} bas={tStudy} metin="ADULTS 65+" x={1470} y={170} boyut={64} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(1, "bacterial")} metin="lab-confirmed bacterial infections" x={1470} y={215} boyut={32} hiza="orta" genislik={700} />
      <Baslik t={t} bas={tHalf} metin="ABOUT HALF" x={1470} y={360} boyut={130} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={K(1, "hospitalized")} metin="HOSPITALIZED" x={1470} y={510} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 10 }, (_, i) => {
          const a = eout(ilerle(t, tStudy + 0.2 + i * 0.05, 0.4));
          const d = i < 5 ? eout(ilerle(t, tHalf + i * 0.12, 0.3)) : 0;
          return (
            <g key={i} opacity={a}>
              <circle cx={1182 + i * 64} cy={640} r={24} fill="#FCF8EC" stroke={RENK.lacivert} strokeWidth={4} />
              <circle cx={1182 + i * 64} cy={640} r={24 * d} fill={RENK.mercan} />
            </g>
          );
        })}
      </svg>
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: 730, transform: `translate(-50%, 0) scale(${sc})`, opacity: al }}>
            <Hap metin={h.metin} renk={h.renk} boyut={34} />
          </div>
        );
      })}
      <Baslik t={t} bas={tNot} metin="NOT MOLD" x={1470} y={880} boyut={72} renk={RENK.lacivert} hiza="orta" />
    </>
  );
};

export default S51;
