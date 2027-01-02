import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sayac } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t15 = K(0, "fifteen"), t415 = K(0, "415");
  const [s4, a4] = pop(t, t415, 0.55);
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1850])}>
        {/* şişe etiketindeki bozuk yazılar kapatılır */}
        <div style={{ position: "absolute", left: 1078, top: 880, width: 36, height: 108, background: "#c4c3b7", boxShadow: "0 0 4px 2px #c4c3b7" }} />
        <div style={{ position: "absolute", left: 978, top: 944, width: 40, height: 40, background: "#dddbd0", boxShadow: "0 0 4px 2px #dddbd0" }} />
        <Etiket t={t} bas={K(1, "watermelon")} capa={[190, 800]} konum={[230, 470]} renk={RENK.lacivert} metin="WATERMELON" />
        <Etiket t={t} bas={K(2, "L-citrulline")} capa={[1045, 850]} konum={[1430, 900]} renk={RENK.lacivert} metin="L-CITRULLINE SUPPLEMENT" />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "2025")} />}
      <Baslik t={t} bas={t15} metin="15 TRIALS" x={1630} y={250} boyut={112} hiza="orta" renk={RENK.koyuYesil} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 15 }, (_, i) => {
          const a = eout(ilerle(t, t15 + 0.2 + i * 0.07, 0.3));
          const x = 1470 + (i % 5) * 68, y = 340 + Math.floor(i / 5) * 82;
          return (
            <g key={i} opacity={a}>
              <rect x={x} y={y} width={50} height={66} rx={5} fill="#FCF8EC" stroke={RENK.lacivert} strokeWidth={3} />
              {[16, 28, 40, 52].map((d) => <line key={d} x1={x + 10} x2={x + 40} y1={y + d} y2={y + d} stroke={RENK.altin} strokeWidth={3} />)}
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: 1630, top: 585, width: 420, textAlign: "center", opacity: a4,
        transform: `translate(-50%,0) scale(${s4})` }}>
        <div style={{ fontFamily: ANTON, fontSize: 120, lineHeight: 1.15, color: RENK.altin }}>{sayac(t, t415, 415, 1.0)}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>participants</div>
      </div>
      <Not t={t} bas={K(0, "middle-aged")} metin="middle-aged and older" x={1630} y={768} hiza="orta" genislik={440} boyut={32} />
    </>
  );
};

export default S12;
