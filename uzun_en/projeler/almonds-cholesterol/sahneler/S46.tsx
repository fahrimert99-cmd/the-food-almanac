// Sahne 46 — AHA: haftada beş yarım ons. Görselde üç tabak olduğundan beş porsiyon ayrıca çizilir.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, ANTON, INTER, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBes = K(0, "five half-ounce");
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [55, 40, 1810], [20, 18, 1880])}>
        <Etiket t={t} bas={K(0, "unsalted")} capa={[970, 520]} konum={[960, 900]} metin="UNSALTED NUTS" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 160, transform: "translateX(-50%)", display: "flex", gap: 26, alignItems: "center" }}>
        {[0, 1, 2, 3, 4].map((i) => {
          const [sc, al] = pop(t, tBes + i * 0.18, 0.45);
          return (
            <div key={i} style={{ width: 130, height: 130, borderRadius: "50%", background: "#FCF8EC", border: `4px solid ${RENK.altin}`,
              display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${sc})`, opacity: al,
              fontFamily: ANTON, fontSize: 54, color: RENK.koyuYesil }}>½ oz</div>
          );
        })}
        {(() => {
          const [sc, al] = pop(t, K(0, "a week"), 0.45);
          return <div style={{ transform: `scale(${sc})`, opacity: al, fontFamily: INTER, fontWeight: 800, fontSize: 38, color: RENK.lacivert, whiteSpace: "nowrap" }}>a week</div>;
        })()}
      </div>
      <Not t={t} bas={K(1, "far less than")} metin="Far less than the trials used" x={960} y={95} hiza="orta" genislik={1000} boyut={40} agirlik={800} />
      <Not t={t} bas={K(1, "don't count")} metin="Don't count on the same cholesterol effect" x={960} y={298} hiza="orta" genislik={1000} boyut={34} renk={RENK.mercan} agirlik={800} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S46;
