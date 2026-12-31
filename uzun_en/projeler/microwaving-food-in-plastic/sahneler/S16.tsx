// Sahne 16 — FDA: standart boyut tanımı yok, araştırma boşlukları var.
import React from "react";
import { Baslik, Kamera, KaynakEtiketi, Liste, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBoyut = K(0, "sizes");
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [90, 50, 1760])}>
        {/* kâğıtlardaki sahte yazıyı boş kâğıtla kapat (kırpım koordinatı: 1/3 ölçek) */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="translate(1040 620) scale(0.33333)">
            <polygon points="215,365 515,310 860,452 520,532" fill="#F5ECD2" />
            <polygon points="900,348 1262,238 1262,345 1300,368 1400,360 1470,335 1440,440 1150,432" fill="#F5ECD2" />
            <polygon points="1436,200 1785,278 1650,375 1455,440 1436,335" fill="#F5ECD2" />
          </g>
        </svg>
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "Food and Drug")} metin="STILL OPEN" x={76} y={220} boyut={96} renk={RENK.lacivert} />
      {/* farklı boyda parçacıklar: sınır tanımı yok (şematik) */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {[9, 17, 27, 40].map((r, i) => {
          const [sc, al] = pop(t, tBoyut + i * 0.18, 0.45);
          const cx = [100, 180, 278, 400][i];
          return (
            <g key={r} opacity={al} transform={`translate(${cx} 355) scale(${sc})`}>
              <circle r={r} fill={RENK.altin} fillOpacity={0.3} stroke={RENK.altin} strokeWidth={4} strokeDasharray="8 6" />
            </g>
          );
        })}
      </svg>
      <Liste t={t} x={80} y={440} aralik={94} boyut={32} isaret="nokta" genislik={640} ogeler={[
        { bas: K(0, "not yet standard"), metin: "NO STANDARD SIZES", renk: RENK.altin },
        { bas: K(0, "significant"), metin: "SIGNIFICANT RESEARCH GAPS", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S16;
