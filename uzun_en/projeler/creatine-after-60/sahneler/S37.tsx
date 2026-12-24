// Sahne 37 — kreatinin atık ürünü; böbrek süzmesini tahmin için ölçülür.
import React from "react";
import { ANTON, AdimAkisi, BaslikBlok, Etiket, Kamera, Not, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAtik = K(0, "waste"), tAd = K(0, "creatinine"), tDoc = K(1, "doctors");
  const Daire = (bas: number, metin: string, x: number, renk: string, boyut: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: 520, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al * sol(t, tDoc - 0.3, 0.3),
        width: 300, height: 120, borderRadius: 999, background: "#FCF8EC", border: `5px solid ${renk}`, display: "flex",
        alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: boyut, color: renk }}>{metin}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 50, 1810])}>
        <Etiket t={t} bas={K(0, "creatine")} bitis={tDoc} metin="CREATINE" capa={[440, 850]} konum={[830, 890]} renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={tAd - 0.2} satirlar={s.meta.baslik!.satirlar} x={1450} y={180} boyut={112} hiza="orta" />
      {Daire(K(0, "creatine"), "CREATINE", 1215, RENK.koyuYesil, 52)}
      {Daire(tAd, "CREATININE", 1685, RENK.altin, 50)}
      {t < tDoc - 0.1 && <Parcaciklar t={t} bas={K(0, "into")} kaynak={[1370, 520]} hedef={[1530, 520]} adet={18} yayilma={30} hedefYayilma={40} kavis={-70} renk={RENK.altin} boyut={7} />}
      <Not t={t} bas={tAtik} bitis={tDoc - 0.3} metin="a waste product" x={1450} y={630} hiza="orta" boyut={40} agirlik={800} />
      <AdimAkisi t={t} x={1450} y={520} boyut={30} numarali={false} adimlar={[
        { bas: K(1, "creatinine"), metin: "BLOOD CREATININE", renk: RENK.altin },
        { bas: K(1, "estimate"), metin: "ESTIMATE", renk: RENK.lacivert },
      ]} />
      <Not t={t} bas={tDoc} metin="Doctors measure it in your blood" x={1450} y={400} hiza="orta" genislik={800} boyut={36} agirlik={800} />
      <Not t={t} bas={K(1, "how well")} metin="HOW WELL KIDNEYS FILTER" x={1450} y={630} hiza="orta" genislik={850} boyut={44} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S37;
