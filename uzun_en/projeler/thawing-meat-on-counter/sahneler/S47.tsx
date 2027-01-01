// Sahne 47 — iki saati geçen yiyecek dondurucuya dönmez; paket et, hastane ziyaretinden ucuz.
import React from "react";
import { Etiket, Hap, Ikon, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bit = c[1].bas - 0.2;
  const [sd, ad] = pop(t, K(0, "should not go back") , 0.5);
  const [s1, a1] = pop(t, K(1, "costs far less"), 0.5);
  const [s2, a2] = pop(t, K(1, "hospital visit"), 0.5);
  const kart = (renk: string) => ({ background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999 });
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1830])}>
        <Etiket t={t} bas={K(0, "been out")} bitis={bit} capa={[1250, 760]} konum={[840, 280]} metin="TIME OUT OF THE FRIDGE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "package")} capa={[560, 720]} konum={[480, 470]} metin="A PACKAGE OF MEAT" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "more than two hours")} bitis={bit} vurgu="2 HOURS" not="out of the refrigerator" x={1660} y={230}
        genislik={390} renk={RENK.mercan} />
      <Ikon t={t} bas={K(0, "should not go back")} bitis={bit} ad="carpi" x={1660} y={540} boyut={120} zemin={RENK.mercan} />
      <div style={{ position: "absolute", left: 1660, top: 660, transform: `translate(-50%,0) scale(${sd})`, opacity: ad * sol(t, bit) }}>
        <Hap metin="DON'T REFREEZE" renk={RENK.mercan} boyut={30} />
      </div>
      <div style={{ position: "absolute", left: 1680, top: 360, transform: `translate(-50%,0) scale(${s1})`, opacity: a1, whiteSpace: "nowrap" }}>
        <Hap metin="COSTS FAR LESS" renk={RENK.yesil} boyut={30} style={kart(RENK.yesil)} />
      </div>
      <div style={{ position: "absolute", left: 1680, top: 470, transform: `translate(-50%,0) scale(${s2})`, opacity: a2, whiteSpace: "nowrap" }}>
        <Hap metin="THAN A HOSPITAL VISIT" renk={RENK.mercan} boyut={26} style={kart(RENK.mercan)} />
      </div>
    </>
  );
};

export default S47;
