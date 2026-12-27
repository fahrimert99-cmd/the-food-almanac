// Sahne 36 — ilişki, kanıt değil; başka farklar, yalnızca kadınlar, sektör fonu.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bw = K(1, "only women");
  const bf = K(2, "A strawberry");
  const [ws, wa] = pop(t, bw, 0.5);
  const [fs, fa] = pop(t, bf, 0.55);
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 20, 1880], [50, 45, 1780])}>
        <Etiket t={t} bas={K(1, "Berry eaters")} capa={[1450, 790]} konum={[1130, 890]} metin="BERRY EATERS" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "differ")} capa={[700, 530]} konum={[860, 190]} metin="OTHER FOODS?" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "other ways")} capa={[380, 800]} konum={[320, 590]} metin="OTHER HABITS?" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "link")} satirlar={["A LINK,", "NOT PROOF"]} x={1700} y={180} boyut={82} hiza="orta" bitis={bf - 0.2} />
      <div style={{ position: "absolute", left: 1700, top: 380, transform: `translate(-50%,0) scale(${ws})`, opacity: wa * sol(t, bf - 0.2),
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "14px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 30, whiteSpace: "nowrap" }}>
        ONLY WOMEN
      </div>
      <div style={{ position: "absolute", left: 1690, top: 170, width: 370, transform: `translate(-50%,0) scale(${fs})`, opacity: fa * eout(ilerle(t, bf, 0.3)),
        background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 26, padding: "20px 18px", textAlign: "center",
        fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
        <div style={{ fontSize: 24, letterSpacing: 3, color: RENK.mercan }}>FUNDING</div>
        <div style={{ fontSize: 34, lineHeight: 1.25, marginTop: 8 }}>Helped by a strawberry industry group</div>
      </div>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S36;
