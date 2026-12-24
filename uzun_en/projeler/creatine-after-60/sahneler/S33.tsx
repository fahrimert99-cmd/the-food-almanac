// Sahne 33 — hafıza testleri: genel artış, 66–76 yaşta daha büyük görünen etki.
import React from "react";
import { ANTON, BaslikBlok, Etiket, Hap, Ikon, Kamera, KaynakEtiketi, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tImp = K(1, "improved memory"), tYas = K(2, "aged 66");
  const [sc, al] = pop(t, tYas, 0.55);
  const p = eout(ilerle(t, K(2, "considerably"), 0.9));
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 30, 1880], [30, 80, 1760])}>
        <Etiket t={t} bas={K(1, "creatine")} metin="CREATINE" capa={[380, 520]} konum={[640, 300]} renk={RENK.yesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} genislik={900} />
      <BaslikBlok t={t} bas={K(0, "memory")} satirlar={s.meta.baslik!.satirlar} x={1480} y={210} boyut={120} hiza="orta" />
      <Ikon t={t} bas={tImp} ad="onay" x={1190} y={505} boyut={80} />
      <Not t={t} bas={tImp} metin="Test scores improved overall" x={1260} y={484} boyut={34} agirlik={800} />
      <Not t={t} bas={K(1, "healthy")} metin="Trials in healthy people" x={1260} y={536} boyut={26} />
      <div style={{ position: "absolute", left: 1480, top: 700, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin="AGES 66–76" renk={RENK.altin} boyut={38} />
      </div>
      {/* temsili: sayı yok, yalnızca "daha büyük" */}
      <div style={{ position: "absolute", left: 1480, top: 790, transform: "translateX(-50%)", opacity: p, textAlign: "center" }}>
        <div style={{ fontFamily: ANTON, fontSize: 66, color: RENK.koyuYesil, whiteSpace: "nowrap", transform: `scale(${0.7 + 0.3 * p})` }}>EFFECT LOOKED LARGER</div>
      </div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "review")} />}
    </>
  );
};

export default S33;
