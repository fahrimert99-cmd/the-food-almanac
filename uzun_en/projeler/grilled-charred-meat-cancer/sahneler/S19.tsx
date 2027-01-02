// Sahne 19 — büyük izlem çalışması: solda kuşbakışı sofra, sağda katılımcı sayıları ve adımlar.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, kameraYolu, KaynakEtiketi, kelimeZamani, Liste, RENK, SP, eout, ilerle, pop } from "../kutuphane";

const Sayi: React.FC<{ t: number; bas: number; x: number; sayi: string; ad: string; renk: string }> = ({ t, bas, x, sayi, ad, renk }) => {
  const [sc, al] = pop(t, bas, 0.55);
  return al > 0 ? (
    <div style={{ position: "absolute", left: x, top: 360, width: 330, textAlign: "center", opacity: al, transform: `scale(${sc})`,
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "10px 0 16px" }}>
      <div style={{ fontFamily: "Anton", fontSize: 88, lineHeight: 1.1, color: renk }}>{sayi}</div>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: RENK.lacivert }}>{ad}</div>
    </div>
  ) : null;
};

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const a = eout(ilerle(t, K(1, "nurses"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])}>
        <Etiket t={t} bas={K(1, "cooked their meat")} capa={[560, 500]} konum={[560, 730]} metin="HOW WAS IT COOKED?" renk={RENK.altin} boyut={28} />
      </Kamera>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
      <Baslik t={t} bas={K(0, "large test")} bitis={K(1, "30,000") - 0.35} metin="ONE LARGE TEST" x={1510} y={210} boyut={90} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "66,000") + 0.4} metin={m.baslik!.satirlar[0]} x={1510} y={210} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 1210, width: 600, top: 278, textAlign: "center", opacity: eout(ilerle(t, K(1, "66,000") + 0.4, 0.5)),
        fontFamily: INTER, fontWeight: 600, fontSize: 34, color: RENK.lacivert }}>{m.baslik!.not}</div>
      <Sayi t={t} bas={K(1, "30,000")} x={1170} sayi="≈30,000" ad="MEN" renk={RENK.lacivert} />
      <Sayi t={t} bas={K(1, "66,000")} x={1525} sayi="66,000" ad="WOMEN" renk={RENK.altin} />
      <div style={{ position: "absolute", left: 1210, width: 600, top: 560, textAlign: "center", opacity: a,
        fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.gri }}>nurses and health professionals</div>
      <Liste t={t} x={1200} y={660} aralik={92} boyut={34} isaret="sayi" genislik={660}
        ogeler={[
          { bas: K(1, "asked how"), metin: "Asked how they cooked meat" },
          { bas: K(2, "estimated"), metin: "Estimated chemicals eaten", renk: RENK.koyuYesil },
        ]} />
    </>
  );
};

export default S19;
