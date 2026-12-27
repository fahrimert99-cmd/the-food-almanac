// Sahne 11 — köy sokağı: kimler katıldı.
import React from "react";
import { Baslik, ANTON, Etiket, INTER, Kamera, KaynakEtiketi, Liste, Not, Panel, RENK, SP, eout, ilerle, kameraYolu,
  kelimeZamani, pop, sayac, sol } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSayi = K(0, "20,995"), tUc = K(2, "three in four");
  const aP = eout(ilerle(t, 0.2, 0.6));
  const sayi = Number(sayac(t, tSayi, 20995, 0.8)).toLocaleString("en-US");
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 70, 1780])}>
        <Etiket t={t} bas={0.3} capa={[880, 640]} konum={[1010, 250]} renk={RENK.yesil} metin="RURAL CHINA" bitis={K(1, "stroke")} />
      </Kamera>
      <Panel a={aP} taraf="sol" genislik={900} />
      {t >= tSayi && <Baslik t={t} bas={tSayi} metin={sayi} x={90} y={240} boyut={150} renk={RENK.koyuYesil} />}
      <Not t={t} bas={K(0, "adults")} metin="adults took part" x={96} y={330} boyut={38} agirlik={800} />
      <Liste t={t} x={90} y={430} genislik={660} boyut={36} aralik={96} isaret="onay" ogeler={[
        { bas: K(1, "already had a stroke"), metin: "Had already had a stroke", bitis: tUc - 0.2 },
        { bas: K(1, "or was"), metin: "Or 60+ with high blood pressure", bitis: tUc - 0.2 },
      ]} />
      {/* dörtte üç: dört kişi simgesi */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {[0, 1, 2, 3].map((i) => {
          const [sc, al] = pop(t, tUc + i * 0.12, 0.5);
          const x = 150 + i * 140, y = 540, dolu = i < 3 && t >= K(2, "had a past");
          return al > 0 ? (
            <g key={i} opacity={al} transform={`translate(${x} ${y}) scale(${sc})`} fill={dolu ? RENK.koyuYesil : "#C9C3B4"}>
              <circle cy={-70} r={34} />
              <path d="M -52 80 L -52 20 Q -52 -28 0 -28 Q 52 -28 52 20 L 52 80 Z" />
            </g>
          ) : null;
        })}
      </svg>
      <div style={{ position: "absolute", left: 96, top: 660, fontFamily: ANTON, fontSize: 60, color: RENK.lacivert,
        opacity: eout(ilerle(t, tUc, 0.5)) * sol(t, 1e9) }}>ABOUT 3 IN 4</div>
      <div style={{ position: "absolute", left: 96, top: 750, fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.koyuYesil,
        opacity: eout(ilerle(t, K(2, "past stroke"), 0.4)) }}>had a past stroke</div>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S11;
