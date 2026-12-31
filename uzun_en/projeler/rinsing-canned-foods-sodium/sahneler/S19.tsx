// Sahne 19 — özet: durulamaya değer ama sıfırlamaz; sırada etiket seçimi.
import React from "react";
import { ANTON, Baslik, Ikon, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, a] = pop(t, K(1, "label choice"), 0.6);
  const [sn, an] = pop(t, K(1, "next part"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 45, 1780])}>
        {/* boş kutunun üstüne soru işaretli etiket */}
        <div style={{ position: "absolute", left: 1182, top: 370, width: 340, height: 250, opacity: a, transform: `scale(${sc})`,
          background: "#FCF8EC", border: `5px dashed ${RENK.altin}`, borderRadius: 18, textAlign: "center", color: RENK.lacivert }}>
          <div style={{ fontFamily: ANTON, fontSize: 130, lineHeight: "170px", color: RENK.altin }}>?</div>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 3 }}>THE LABEL</div>
        </div>
      </Kamera>
      <Baslik t={t} bas={K(0, "worth")} metin="WORTH DOING" x={530} y={140} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(0, "worth") + 0.25} ad="onay" x={185} y={140} boyut={84} />
      <Baslik t={t} bas={K(0, "not a reset")} metin="NOT A RESET BUTTON" renk={RENK.lacivert} x={1350} y={140} boyut={72} hiza="orta" />
      <div style={{ position: "absolute", left: 960, top: 880, transform: `translate(-50%, -50%) scale(${sn})`, opacity: an, background: RENK.lacivert,
        color: "#fff", borderRadius: 999, padding: "10px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 6, whiteSpace: "nowrap" }}>NEXT PART</div>
    </>
  );
};

export default S19;
