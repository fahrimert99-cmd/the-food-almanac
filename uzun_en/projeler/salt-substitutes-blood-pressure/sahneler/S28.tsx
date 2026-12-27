// Sahne 28 — sağlıklı böbrek fazla potasyumu atar; zayıf böbrekte birikebilir.
import React from "react";
import { Baslik, Hap, Ikon, INTER, Kamera, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, random, sol } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAnahtar = K(0, "key"), tSag = K(1, "Healthy kidneys"), tAt = K(1, "extra potassium");
  const tZayif = K(2, "Weak kidneys"), tBirik = K(2, "build up");
  const durum = (bas: number, bitis: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    const a = al * sol(t, bitis);
    return a > 0 ? (
      <div style={{ position: "absolute", left: 390, top: 160, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
        <Hap metin={metin} renk={renk} boyut={34} />
      </div>
    ) : null;
  };
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [20, 11, 1880], [70, 45, 1760])}>
        {t < tZayif && (
          <Parcaciklar t={t} bas={tAt} kaynak={[470, 520]} hedef={[730, 240]} adet={30} aralik={0.09} omur={1.3} yayilma={80}
            hedefYayilma={90} kavis={-60} renk={RENK.altin} boyut={10} tohum="k" />
        )}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {Array.from({ length: 34 }, (_, i) => {
            const [sc, al] = pop(t, tZayif + 0.3 + i * 0.065, 0.4);
            if (al <= 0) return null;
            const aci = random(`b${i}a`) * Math.PI * 2, r = 0.25 + 0.7 * Math.sqrt(random(`b${i}r`));
            return <circle key={i} cx={415 + Math.cos(aci) * 180 * r} cy={610 + Math.sin(aci) * 185 * r} r={13 * sc} fill={RENK.altin}
              stroke="#fff" strokeWidth={3} opacity={al} />;
          })}
        </svg>
      </Kamera>
      <Baslik t={t} bas={tAnahtar} bitis={tSag - 0.25} metin="THE KEY PART" x={960} y={140} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
      {durum(tSag, tZayif - 0.2, "HEALTHY KIDNEYS", RENK.yesil)}
      {durum(tZayif, 1e9, "WEAK KIDNEYS", RENK.mercan)}
      <Ikon t={t} bas={tAt} bitis={tZayif - 0.2} ad="onay" x={680} y={160} boyut={80} />
      <Ikon t={t} bas={tBirik} ad="uyari" x={660} y={160} boyut={80} zemin={RENK.mercan} />
      <Baslik t={t} bas={tAt} bitis={tZayif - 0.2} metin="CLEAR EXTRA POTASSIUM" x={1840} y={140} boyut={64} renk={RENK.lacivert} hiza="sag" />
      <Baslik t={t} bas={tBirik} metin="IT CAN BUILD UP" x={1840} y={140} boyut={72} renk={RENK.mercan} hiza="sag" />
      <div style={{ position: "absolute", right: 60, top: 918, opacity: eout(ilerle(t, tAt, 0.5)), fontFamily: INTER, fontWeight: 700,
        fontSize: 22, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE · DOTS = POTASSIUM</div>
    </>
  );
};

export default S28;
