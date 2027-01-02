// Sahne 36: paslanmaz çelik — kaplama yok, ama nikel ve krom salabilir.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Not, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const metaller = [{ m: "NICKEL", bas: K(1, "nickel"), x: 1370 }, { m: "CHROMIUM", bas: K(1, "chromium"), x: 1670 }];
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])}>
        <Etiket t={t} bas={K(0, "no coating")} bitis={K(1, "release") - 0.3} capa={[330, 720]} konum={[1450, 860]} metin="NO COATING TO FLAKE" renk={RENK.yesil} />
        <Parcaciklar t={t} bas={K(1, "release")} kaynak={[500, 760]} hedef={[500, 520]} adet={40} aralik={0.18} kavis={-40} yayilma={420} hedefYayilma={200} renk={RENK.altinAcik} />
        <Etiket t={t} bas={K(1, "acidic food")} capa={[420, 500]} konum={[780, 120]} metin="ACIDIC FOOD" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik!.satirlar} x={1610} y={290} boyut={110} hiza="orta" />
      {metaller.map((o) => {
        const [sc, al] = pop(t, o.bas, 0.5);
        return (
          <div key={o.m} style={{ position: "absolute", left: o.x, top: 560, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
            <div style={{ background: RENK.kagitAcik, border: `4px solid ${RENK.altin}`, borderRadius: 999, padding: "14px 30px",
              fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 2, color: RENK.lacivert, whiteSpace: "nowrap" }}>{o.m}</div>
          </div>
        );
      })}
      <Not t={t} bas={K(1, "simmers for hours")} bitis={K(2, "Both") - 0.2} metin="Especially when simmered for hours" x={1520} y={670} hiza="orta" genislik={640} boyut={32} />
      <div style={{ opacity: eout(ilerle(t, K(2, "part of the steel"), 0.5)), position: "absolute", left: 1220, top: 665, width: 600, height: 6, background: RENK.altin }} />
      <Not t={t} bas={K(2, "part of the steel")} metin="Both are part of the steel itself" x={1520} y={695} hiza="orta" genislik={640} boyut={36} agirlik={800} />
    </>
  );
};

export default S36;
