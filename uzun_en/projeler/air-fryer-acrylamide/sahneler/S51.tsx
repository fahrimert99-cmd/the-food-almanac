// Sahne 51 — özet 2/4: akrilamid her sıcak, kızarmış, nişastalı gıdada; laboratuvar sonuçları karışık.
import React from "react";
import { Baslik, Etiket, IkonYol, INTER, Kamera, KaynakEtiketi, Liste, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "lab results") - 0.05, 0.55);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [70, 45, 1780], [20, 12, 1880])}>
        <Etiket t={t} bas={K(0, "starchy")} capa={[440, 800]} konum={[260, 700]} metin="TOAST" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "starchy") + 0.15} capa={[1500, 790]} konum={[1700, 650]} metin="CRACKERS" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin="TAKEAWAY 2 OF 4" />
      <Baslik t={t} bas={K(0, "Acrylamide")} metin="ACRYLAMIDE" x={56} y={200} boyut={92} renk={RENK.lacivert} />
      <Liste t={t} x={60} y={280} aralik={76} boyut={34} isaret="nokta" genislik={500} ogeler={[
        { bas: K(0, "hot"), metin: "HOT", renk: RENK.mercan },
        { bas: K(0, "browned"), metin: "BROWNED", renk: RENK.altin },
        { bas: K(0, "starchy"), metin: "STARCHY", renk: RENK.koyuYesil },
      ]} />
      <Baslik t={t} bas={K(1, "often make less")} metin="OFTEN LESS" x={1860} y={220} boyut={92} hiza="sag" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "than deep")} metin="THAN DEEP FRYING" x={1860} y={306} boyut={50} hiza="sag" renk={RENK.lacivert} />
      <div style={{ position: "absolute", right: 60, top: 375, opacity: al, transform: `scale(${sc})`, transformOrigin: "100% 50%",
        display: "flex", alignItems: "center", gap: 14, background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999,
        padding: "10px 30px 10px 12px", fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert,
        boxShadow: "0 8px 22px rgba(48,40,34,0.16)", whiteSpace: "nowrap" }}>
        <span style={{ width: 52, height: 52, borderRadius: "50%", background: RENK.altin, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IkonYol ad="soru" boyut={36} renk="#fff" />
        </span>
        LAB RESULTS: MIXED
      </div>
    </>
  );
};

export default S51;
