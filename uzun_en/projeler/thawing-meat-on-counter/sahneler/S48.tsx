// Sahne 48 — unuttuysan: donmuş hâlden pişir; yavaş pişirici hariç.
import React from "react";
import { AbsoluteFill, BaslikBlok, Etiket, Hap, Ikon, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kagit, kameraYolu,
  kelimeZamani, pop, sol } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSkip = K(1, "skip thawing");
  const [s1, a1] = pop(t, K(2, "meat and poultry"), 0.5);
  const [s2, a2] = pop(t, K(3, "slow cooker"), 0.5);
  const a = eout(ilerle(t, 0.1, 0.4));
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1840])}>
        {/* görselin sağ kenarını kâğıda yumuşat */}
        <AbsoluteFill style={{ background: `linear-gradient(to right, ${kagit(0)} 1130px, ${kagit(1)} 1215px)` }} />
        <Etiket t={t} bas={K(2, "straight from frozen")} capa={[560, 440]} konum={[330, 190]} metin="STRAIGHT FROM FROZEN" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Ikon t={t} bas={K(0, "forgot")} bitis={tSkip - 0.15} ad="soru" x={1570} y={380} boyut={180} zemin={RENK.altin} />
      <div style={{ position: "absolute", left: 1570, top: 510, transform: "translate(-50%,0)", opacity: a * eout(ilerle(t, K(0, "forgot"), 0.4)) * sol(t, tSkip - 0.15) }}>
        <Hap metin="FORGOT TO THAW?" renk={RENK.altin} boyut={32} />
      </div>
      <BaslikBlok t={t} bas={tSkip} satirlar={s.meta.baslik!.satirlar} x={1570} y={250} boyut={112} hiza="orta" />
      <div style={{ position: "absolute", left: 1570, top: 500, transform: `translate(-50%,0) scale(${s1})`, opacity: a1 }}>
        <Hap metin="SAFE: MEAT & POULTRY" renk={RENK.yesil} boyut={30} />
      </div>
      <Ikon t={t} bas={K(3, "Just don't")} ad="carpi" x={1570} y={690} boyut={110} zemin={RENK.mercan} />
      <div style={{ position: "absolute", left: 1570, top: 775, transform: `translate(-50%,0) scale(${s2})`, opacity: a2 }}>
        <Hap metin="NOT IN A SLOW COOKER" renk={RENK.mercan} boyut={30} />
      </div>
    </>
  );
};

export default S48;
