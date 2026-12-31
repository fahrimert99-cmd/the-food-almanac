// Sahne 24 — 2014 çalışması: 20 kişi meyan yedi, 30 kişi yemedi; günde 290–370 mg
import React from "react";
import { Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.1;
  const [sc, al] = pop(t, K(0, "two weeks"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [72, 0, 1848])}>
        {/* saat kadranındaki bozuk rakamlar temiz yüzle örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={1482} cy={394} rx={143} ry={153} fill="#F6F2E6" />
          {Array.from({ length: 12 }, (_, i) => {
            const r = (i * Math.PI) / 6;
            return <line key={i} x1={1482 + 105 * Math.sin(r)} y1={394 - 113 * Math.cos(r)} x2={1482 + 128 * Math.sin(r)}
              y2={394 - 137 * Math.cos(r)} stroke={RENK.murekkep} strokeWidth={i % 3 === 0 ? 8 : 4} />;
          })}
          <line x1={1482} y1={394} x2={1396} y2={448} stroke={RENK.murekkep} strokeWidth={8} strokeLinecap="round" />
          <line x1={1482} y1={394} x2={1482} y2={296} stroke={RENK.murekkep} strokeWidth={5} strokeLinecap="round" />
          <circle cx={1482} cy={394} r={14} fill={RENK.murekkep} />
        </svg>
        <Etiket t={t} bas={K(1, "licorice group")} capa={[560, 800]} konum={[300, 920]} metin="LICORICE GROUP" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "20 people")} bitis={gec} vurgu="20" not="ate licorice" x={560} y={240} genislik={340} boyut={130} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(0, "30")} vurgu="30" not="did not" x={1040} y={240} genislik={300} boyut={130} renk={RENK.yesil} />
      <VurguRozet t={t} bas={K(1, "290")} vurgu="290–370 mg" not="glycyrrhizin a day" x={530} y={240} genislik={620} boyut={120} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 800, top: 120, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
        <Hap metin="TWO WEEKS" renk={RENK.altin} boyut={38} />
      </div>
    </>
  );
};

export default S24;
