// Sahne 43 — iyi kaynaklar: sol üstte süt ürünleri sırası, görselde işaretler.
import React from "react";
import { Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kemik = K(0, "soft bones");
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])}>
        <Etiket t={t} bas={K(0, "leafy")} capa={[1400, 700]} konum={[1660, 920]} metin="LEAFY GREENS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "sardines")} capa={[880, 380]} konum={[500, 340]} metin="SARDINES OR SALMON" renk={RENK.altin} />
        <Etiket t={t} bas={kemik} bitis={K(1, "Those bones")} capa={[1050, 420]} konum={[1100, 890]} metin="SOFT BONES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "actually eat")} capa={[1050, 420]} konum={[1100, 890]} metin="BONES YOU CAN EAT" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 80, top: 130, display: "flex", gap: 22 }}>
        {[["milk", "MILK"], ["yogurt", "YOGURT"], ["fortified", "FORTIFIED SOY MILK"]].map(([ifade, ad]) => {
          const [sc, al] = pop(t, K(0, ifade), 0.5);
          return (
            <div key={ad} style={{ transform: `scale(${sc})`, opacity: al }}>
              <Hap metin={ad} renk={RENK.yesil} boyut={30} />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S43;
