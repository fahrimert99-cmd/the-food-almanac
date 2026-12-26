// Sahne 19 — 2017 yulaf çalışması: 12 kadın, ortalama yaş ~25. Sağ alttaki imza pencere dışında.
import React from "react";
import { Etiket, INTER, ANTON, KaynakEtiketi, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKadin = K(0, "12 women"), tYas = K(1, "average age");
  const [sc, al] = pop(t, tKadin - 0.1, 0.55);
  const aY = eout(ilerle(t, tYas, 0.5));
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1750], [60, 40, 1650])}>
        <Etiket t={t} bas={K(0, "porridge")} capa={[650, 600]} konum={[330, 410]} renk={RENK.altin} metin="PORRIDGE" />
        <Etiket t={t} bas={K(0, "tagged iron")} capa={[880, 640]} konum={[1180, 835]} renk={RENK.altin} metin="TAGGED IRON" />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(0, "2017")} />
      <div style={{ position: "absolute", left: 1530, top: 130, width: 560, transform: `translateX(-50%) scale(${sc})`, opacity: al,
        background: "rgba(252,248,236,0.96)", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: "16px 0 22px", textAlign: "center" }}>
        <div style={{ fontFamily: ANTON, fontSize: 92, lineHeight: 1.1, color: RENK.koyuYesil }}>12 WOMEN</div>
        <svg width={460} height={70}>
          {Array.from({ length: 12 }, (_, i) => {
            const p = eout(ilerle(t, tKadin + i * 0.07, 0.3));
            const x = 19 + i * 38.4;
            return (
              <g key={i} opacity={p} fill={RENK.koyuYesil}>
                <circle cx={x} cy={16} r={10} />
                <path d={`M ${x - 15} 62 Q ${x - 15} 30 ${x} 30 Q ${x + 15} 30 ${x + 15} 62 Z`} />
              </g>
            );
          })}
        </svg>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert, opacity: eout(ilerle(t, K(0, "healthy"), 0.4)) }}>healthy iron stores</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.altin, marginTop: 8, opacity: aY }}>AVERAGE AGE ≈ 25</div>
      </div>
    </>
  );
};

export default S19;
