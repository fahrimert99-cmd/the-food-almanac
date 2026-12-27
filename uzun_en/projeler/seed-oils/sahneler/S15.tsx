// Sahne 15 — uzun dönem verisi: küre + kan tüpleri; sağda sayılar ve bağlantı.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t2 = c[2].bas - 0.2;
  const [sc, al] = pop(t, K(1, "13"), 0.5);
  const [so, ao] = pop(t, K(2, "less likely") - 0.2, 0.5);
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 14, 1820])}>
        {/* raftaki sahte yazı raf ve ahşap rengiyle kapatılır */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={858} cy={892} rx={76} ry={15} fill="#C39A82" opacity={0.92} transform="rotate(-8 858 892)" style={{ filter: "blur(4px)" }} />
          <polygon points="778,857 924,836 927,868 782,890" fill="#DEDBD0" stroke="#302822" strokeWidth={2.5} strokeLinejoin="round" />
        </svg>
        <Etiket t={t} bas={K(1, "blood measurements")} bitis={t2} capa={[890, 700]} konum={[1150, 780]} metin="BLOOD MEASUREMENTS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "blood or body fat")} capa={[890, 700]} konum={[1170, 790]} metin="BLOOD OR BODY FAT" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "2019")} y={22} />}
      <Baslik t={t} bas={K(0, "real life")} bitis={c[1].bas - 0.1} metin="REAL LIFE," x={1340} y={390} boyut={130} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "many years")} bitis={c[1].bas - 0.1} metin="MANY YEARS" x={1340} y={550} boyut={130} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(1, "68,659")} bitis={t2} metin={s.meta.baslik?.satirlar[0] ?? "68,659"} x={1360} y={300} boyut={200} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(1, "people")} bitis={t2} metin={s.meta.baslik?.satirlar[1] ?? "PEOPLE"} x={1360} y={480} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <div style={{ position: "absolute", left: 1360, top: 590, transform: `translateX(-50%) scale(${sc})`, opacity: al * sol(t, t2) }}>
        <Hap metin="13 COUNTRIES" renk={RENK.altin} boyut={36} />
      </div>
      <Baslik t={t} bas={K(2, "more linoleic")} metin="MORE LINOLEIC ACID" x={1360} y={290} boyut={88} renk={RENK.lacivert} hiza="orta" />
      <div style={{ position: "absolute", left: 1360, top: 370, transform: `translateX(-50%) scale(${so})`, opacity: ao,
        fontSize: 100, lineHeight: 1, color: RENK.altin, fontWeight: 800 }}>↓</div>
      <Baslik t={t} bas={K(2, "less likely")} metin="LESS LIKELY TO DIE" x={1360} y={540} boyut={88} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(2, "heart disease")} metin="OF HEART DISEASE" x={1360} y={650} boyut={66} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S15;
