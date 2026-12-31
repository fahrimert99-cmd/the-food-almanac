// Sahne 46 — adım 3: musluk altında en az on saniye durula.
import React from "react";
import { ANTON, BaslikBlok, Hap, INTER, Kamera, Not, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sayac } from "../kutuphane";

// kelimeyle gelen ortalanmış hap (x,y = merkez)
const HapP: React.FC<{ t: number; bas: number; x: number; y: number; metin: string }> = ({ t, bas, x, y, metin }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return al <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  );
};

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOn = K(1, "ten seconds"), tSu = K(1, "rinse");
  const [sc, al] = pop(t, tOn - 0.05, 0.5);
  const p = ilerle(t, tOn, 1.6);
  const R = 118;
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [30, 17, 1860], [100, 56, 1720])}>
        <Parcaciklar t={t} bas={tSu} kaynak={[950, -10]} hedef={[950, 330]} adet={80} aralik={0.07} omur={0.7}
          yayilma={50} kavis={0} hedefYayilma={90} renk="#6FA3BD" tohum="musluk" boyut={8} />
      </Kamera>
      <HapP t={t} bas={0.05} x={250} y={200} metin="STEP 3" />
      <BaslikBlok t={t} bas={tSu} satirlar={["RINSE", "UNDER", "THE TAP"]} x={66} y={330} boyut={96} />
      {al > 0 && (
        <div style={{ position: "absolute", left: 1705 - 150, top: 390 - 150, width: 300, height: 300, opacity: al, transform: `scale(${sc})` }}>
          <svg width={300} height={300}>
            <circle cx={150} cy={150} r={R + 18} fill="#FCF8EC" />
            <circle cx={150} cy={150} r={R} fill="none" stroke={RENK.lacivert} strokeOpacity={0.15} strokeWidth={18} />
            <circle cx={150} cy={150} r={R} fill="none" stroke={RENK.altin} strokeWidth={18} pathLength={1} strokeDasharray={1}
              strokeDashoffset={1 - p} transform="rotate(-90 150 150)" />
          </svg>
          <div style={{ position: "absolute", left: 0, right: 0, top: 62, textAlign: "center", fontFamily: ANTON, fontSize: 110,
            lineHeight: "130px", color: RENK.lacivert }}>{sayac(t, tOn, 10, 1.6)}</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 190, textAlign: "center", fontFamily: INTER, fontWeight: 800,
            fontSize: 26, color: RENK.lacivert }}>SECONDS</div>
        </div>
      )}
      <Not t={t} bas={tOn + 0.2} metin="at least" x={1705} y={180} hiza="orta" genislik={300} agirlik={800} />
      <Not t={t} bas={K(2, "little effort")} metin="Very little effort" x={1705} y={610} hiza="orta" genislik={400} boyut={38} agirlik={800} />
      <Not t={t} bas={K(2, "may remove")} metin="may remove a bit more" x={1705} y={680} hiza="orta" genislik={330} boyut={38}
        renk={RENK.koyuYesil} agirlik={800} />
    </>
  );
};

export default S46;
