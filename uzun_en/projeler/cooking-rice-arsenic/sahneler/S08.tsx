// Sahne 8 — kökler: arsenik, silisyumla aynı kanaldan girer.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, random } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tArs = K(1, "arsenic"), tKanal = K(1, "same channels"), tSil = K(1, "silicon"), tSap = K(1, "strengthens");
  const tPirinc = K(2, "Rice is"), tKolay = K(2, "easy ride");
  const aD = eout(ilerle(t, tKanal, 0.6));
  const aS = eout(ilerle(t, tSil, 0.5));
  const [sk, ak] = pop(t, tKolay, 0.55);
  // şematik: parçacıklar tek kapıdan yukarı geçer
  const parca = (tur: "s" | "a", i: number, bas: number) => {
    const hiz = t >= tPirinc ? 1.9 : 2.6;
    const u = ((t - bas) / hiz + i / 4 + (tur === "a" ? 0.125 : 0)) % 1;
    if (t < bas) return null;
    const x0 = 1480 + (tur === "s" ? -170 : 170) + (random(`${tur}${i}`) - 0.5) * 120;
    const y = 800 - 370 * u;
    const q = Math.min(1, Math.max(0, (800 - y) / 180));
    const x = x0 + (1480 - x0) * (y > 620 ? q : 1);
    const a = Math.min(1, u * 6, (1 - u) * 6);
    return tur === "s"
      ? <rect key={tur + i} x={x - 13} y={y - 13} width={26} height={26} rx={5} fill="#4F7FA8" stroke={RENK.murekkep} strokeWidth={3} opacity={a} />
      : <circle key={tur + i} cx={x} cy={y} r={15} fill={RENK.altinAcik} stroke={RENK.murekkep} strokeWidth={3} opacity={a} />;
  };
  const anahtar = (x: number, ad: string, a: number, daire: boolean) => (
    <g opacity={a}>
      {daire ? <circle cx={x} cy={842} r={13} fill={RENK.altinAcik} stroke={RENK.murekkep} strokeWidth={3} />
        : <rect x={x - 12} y={830} width={24} height={24} rx={5} fill="#4F7FA8" stroke={RENK.murekkep} strokeWidth={3} />}
      <text x={x + 26} y={851} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, fill: RENK.lacivert, letterSpacing: 2 }}>{ad}</text>
    </g>
  );
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "roots")} bitis={tArs - 0.3} capa={[640, 800]} konum={[1200, 800]} metin="RICE ROOTS" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={tArs} bitis={tSap - 0.3} capa={[820, 850]} konum={[1150, 955]} metin="ARSENIC" renk={RENK.altin} />
        <Etiket t={t} bas={tSap} capa={[650, 500]} konum={[1100, 350]} metin="STRONGER STEMS" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "study")} />}
      <BaslikBlok t={t} bas={tKanal} satirlar={s.meta.baslik!.satirlar} x={1480} y={170} boyut={92} hiza="orta" />
      {aD > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g opacity={aD}>
            {/* kök zarı: ortasında tek geçit */}
            <rect x={1220} y={590} width={215} height={56} rx={18} fill="#C9B08A" stroke={RENK.murekkep} strokeWidth={4} />
            <rect x={1525} y={590} width={215} height={56} rx={18} fill="#C9B08A" stroke={RENK.murekkep} strokeWidth={4} />
            <rect x={1425} y={570} width={20} height={96} rx={10} fill={RENK.koyuYesil} />
            <rect x={1515} y={570} width={20} height={96} rx={10} fill={RENK.koyuYesil} />
            <text x={1240} y={560} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, fill: RENK.gri, letterSpacing: 3 }}>ROOT</text>
            <text x={1740} y={560} textAnchor="end" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, fill: RENK.gri, letterSpacing: 3 }}>ILLUSTRATIVE</text>
          </g>
          {[0, 1, 2, 3].map((i) => parca("a", i, tKanal))}
          {[0, 1, 2, 3].map((i) => parca("s", i, tSil))}
          {anahtar(1260, "SILICON", aS, false)}
          {anahtar(1550, "ARSENIC", aD, true)}
        </svg>
      )}
      <div style={{ position: "absolute", left: 1480, top: 915, transform: `translate(-50%, -50%) scale(${sk})`, opacity: ak,
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "8px 28px", fontFamily: INTER, fontWeight: 800,
        fontSize: 30, letterSpacing: 2, whiteSpace: "nowrap" }}>AN EASY RIDE</div>
    </>
  );
};

export default S08;
