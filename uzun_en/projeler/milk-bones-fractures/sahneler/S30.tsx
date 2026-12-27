// Sahne 30 — bitki benzetmesi: kuru olan canlanır, sulanmış olana fazlası yaprak eklemez.
import React from "react";
import { Etiket, INTER, Kamera, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "Nutrients"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "plant")} bitis={K(1, "rescues") - 0.2} capa={[660, 380]} konum={[290, 200]} metin="A PLANT" renk={RENK.altin} />
        <Parcaciklar t={t} bas={K(1, "rescues")} kaynak={[1270, 120]} hedef={[1285, 650]} adet={24} aralik={0.08} omur={1.1} kavis={0}
          yayilma={200} hedefYayilma={70} renk="#4F93C9" boyut={7} tohum="kuru" />
        <Etiket t={t} bas={K(1, "dry one")} capa={[1400, 460]} konum={[1690, 250]} metin="DRY: RESCUED" renk={RENK.altin} />
        <Parcaciklar t={t} bas={K(1, "pouring more")} kaynak={[680, 40]} hedef={[690, 630]} adet={30} aralik={0.09} omur={1.1} kavis={0}
          yayilma={260} hedefYayilma={90} renk="#4F93C9" boyut={7} tohum="yas" />
        <Etiket t={t} bas={K(1, "well watered")} capa={[480, 390]} konum={[290, 220]} metin="WELL WATERED" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "does not keep")} capa={[520, 540]} konum={[300, 600]} metin="NO EXTRA LEAVES" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 70, transform: `translate(-50%,0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "16px 40px", fontFamily: INTER, fontWeight: 800, fontSize: 34,
        boxShadow: "0 8px 22px rgba(48,40,34,0.25)" }}>
        NUTRIENTS CAN BEHAVE SIMILARLY
      </div>
    </>
  );
};

export default S30;
