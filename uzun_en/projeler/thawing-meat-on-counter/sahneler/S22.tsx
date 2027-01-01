// Sahne 22 — buzdolabı: kalite için en iyisi, daha az sıvı kaybı, daha sulu et olabilir.
import React from "react";
import { Baslik, Etiket, Ikon, KaynakEtiketi, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gecis = c[1].bas - 0.15;
  const damla = K(0, "less fluid");
  const a = eout(ilerle(t, damla, 0.5)) * sol(t, gecis);
  return (
    <>
      {/* görsel sağa kaydırılır: solda yazı sütunu */}
      <Kamera gorsel="tam/22" sinirla={false} pencere={kameraYolu(t, s.sure, [-230, 0, 1920], [-200, 10, 1880])}>
        <Etiket t={t} bas={K(1, "juicier")} capa={[1150, 640]} konum={[1360, 905]} metin="MAY BE JUICIER" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Panel a={1} taraf="sol" genislik={700} opak={0.96} />
      <Baslik t={t} bas={K(0, "refrigerator")} metin="REFRIGERATOR:" x={56} y={230} boyut={76} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "best overall")} metin="BEST OVERALL" x={56} y={325} boyut={84} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "keeping")} metin="for keeping the quality of the beef" x={60} y={390} boyut={30} genislik={460} agirlik={800} />
      <div style={{ position: "absolute", left: 60, top: 540, opacity: a, display: "flex", gap: 22, alignItems: "center" }}>
        <svg width={90} height={120} viewBox="0 0 90 120">
          <path d="M45 6 C 55 38 82 55 82 80 A 37 37 0 0 1 8 80 C 8 55 35 38 45 6 Z" fill="#C4655A" />
          <path d="M45 58 L45 96 M30 82 L45 97 L60 82" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div style={{ opacity: sol(t, gecis) }}>
        <Baslik t={t} bas={damla} metin="LESS FLUID" x={170} y={572} boyut={68} renk={RENK.mercan} />
        <Baslik t={t} bas={damla + 0.2} metin="LOST" x={170} y={648} boyut={68} renk={RENK.mercan} />
      </div>
      <Ikon t={t} bas={K(1, "safer choice")} ad="onay" x={110} y={600} />
      <Baslik t={t} bas={K(1, "safer choice")} metin="SAFER CHOICE" x={180} y={600} boyut={58} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "juicier")} metin="and maybe a juicier piece on the plate" x={60} y={670} boyut={30} genislik={440} agirlik={800} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S22;
