// Sahne 24 — patulin çalışması: elma ve domates; insanlarda bulantı ve kusma.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tInsan = K(2, "in people");
  const [sa, aa] = pop(t, K(2, "nausea"), 0.5);
  const [sb, ab] = pop(t, K(2, "vomiting"), 0.5);
  const hap = (sc: number, al: number): React.CSSProperties => ({
    transform: `scale(${sc})`, opacity: al, background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "8px 30px",
    fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 2, whiteSpace: "nowrap",
  });
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={K(1, "rotting")} capa={[450, 480]} konum={[230, 340]} metin="ROTTING SPOT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "apples and")} capa={[620, 700]} konum={[220, 760]} metin="APPLES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "tomatoes")} capa={[1370, 640]} konum={[1700, 760]} metin="TOMATOES" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "depends on texture")} satirlar={["TEXTURE"]} x={1080} y={140} boyut={90} hiza="orta"
        bitis={K(1, "patulin")} />
      <BaslikBlok t={t} bas={K(1, "patulin")} satirlar={["PATULIN"]} x={1080} y={140} boyut={104} hiza="orta" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 884, display: "flex", justifyContent: "center", gap: 18,
        alignItems: "center", opacity: sol(t, 1e9) }}>
        {t >= tInsan && <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>IN PEOPLE:</span>}
        <div style={hap(sa, aa)}>NAUSEA</div>
        <div style={hap(sb, ab)}>VOMITING</div>
      </div>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S24;
