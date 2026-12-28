// Sahne 42 — hap kutusu solda; sağda "tutarlı ol" ve yedi günlük onay sırası.
import React from "react";
import { AdimAkisi, BaslikBlok, IkonYol, INTER, KaynakEtiketi, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGun = K(1, "same way");
  const [se, ae] = pop(t, K(1, "every day"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 34, 1800])}>
        {/* görselin sağ kenar çizgisini yumuşat */}
        <div style={{ position: "absolute", left: 1108, top: 0, width: 812, height: 1080,
          background: "linear-gradient(to right, rgba(250,248,237,0) 0px, rgb(250,248,237) 66px)" }} />
      </Kamera>
      {s.meta.baslik && <BaslikBlok t={t} bas={K(0, "consistent")} satirlar={s.meta.baslik.satirlar} x={1520} y={220} boyut={120} hiza="orta" />}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 7 }, (_, i) => {
          const [sc, al] = pop(t, tGun + i * 0.14, 0.4);
          const x = 1262 + i * 86;
          return al > 0 ? (
            <g key={i} opacity={al} transform={`translate(${x} 540) scale(${sc})`}>
              <circle r={36} fill={RENK.yesil} />
              <g transform="translate(-24 -24)"><IkonYol ad="onay" boyut={48} renk="#fff" /></g>
            </g>
          ) : null;
        })}
      </svg>
      <div style={{ position: "absolute", left: 1520, top: 600, transform: `translateX(-50%) scale(${se})`, opacity: ae, fontFamily: INTER,
        fontWeight: 800, fontSize: 34, letterSpacing: 3, color: RENK.lacivert, whiteSpace: "nowrap" }}>SAME WAY, EVERY DAY</div>
      <AdimAkisi t={t} x={1520} y={770} boyut={30} numarali={false} adimlar={[
        { bas: K(1, "set a dose"), metin: "DOSE", renk: RENK.altin },
        { bas: K(1, "real routine"), metin: "REAL ROUTINE", renk: RENK.yesil },
      ]} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S42;
