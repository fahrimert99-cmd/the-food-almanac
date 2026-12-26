// Sahne 29 — ilişki, kanıt değil; düşük depo eksiklik değildir.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b1 = s.cumleler[1].bas - 0.2, b2 = s.cumleler[2].bas - 0.2;
  const [sc, al] = pop(t, K(1, "not the same"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "coffee caused")} bitis={b1} capa={[470, 580]} konum={[190, 330]} metin="COFFEE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "association")} bitis={b1} metin="ASSOCIATION" x={400} y={878} boyut={82} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "not proof")} bitis={b1} metin="NOT PROOF" x={1520} y={878} boyut={82} hiza="orta" renk={RENK.mercan} />

      <Baslik t={t} bas={K(1, "lower stores")} bitis={b2} metin="LOWER STORES" x={400} y={878} boyut={76} hiza="orta" renk={RENK.lacivert} />
      {t < b2 + 0.4 && (
        <div style={{ position: "absolute", left: 960 - 75, top: 480, width: 150, height: 150, borderRadius: "50%", background: RENK.kagitAcik,
          border: `6px solid ${RENK.mercan}`, display: "flex", alignItems: "center", justifyContent: "center",
          color: RENK.mercan, transform: `scale(${sc})`, opacity: al * Math.max(0, Math.min(1, (b2 + 0.4 - t) / 0.4)) }}>
          <svg width={90} height={90} viewBox="0 0 90 90" stroke={RENK.mercan} strokeWidth={11} strokeLinecap="round">
            <path d="M12 32 H78 M12 58 H78 M62 10 L28 80" fill="none" />
          </svg>
        </div>
      )}
      <Baslik t={t} bas={K(1, "deficiency")} bitis={b2} metin="DEFICIENCY" x={1520} y={878} boyut={76} hiza="orta" renk={RENK.mercan} />

      <Not t={t} bas={K(2, "Some older")} metin="SOME OLDER ADULTS" x={400} y={850} hiza="orta" boyut={38} agirlik={800} genislik={640} />
      <Baslik t={t} bas={K(2, "high iron")} metin="HIGH IRON STORES" x={1520} y={878} boyut={76} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S29;
