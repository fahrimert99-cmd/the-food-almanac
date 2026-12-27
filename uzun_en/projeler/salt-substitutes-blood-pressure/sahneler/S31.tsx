// Sahne 31 — eski Çin beslenme çalışması: sodyumun ~3/4'ü evde eklenen tuzdan.
import React from "react";
import { ANTON, BaslikBlok, Etiket, Hap, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const R = 130;
const CEVRE = 2 * Math.PI * R;

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCalisma = K(0, "older Chinese"), tYas = K(0, "aged"), tOran = K(0, "three quarters"), tEv = K(0, "home cooking");
  const tDegis = K(1, "Change that salt"), tCogu = K(1, "most of the sodium");
  const p = einout(ilerle(t, tOran, 1.2));
  const a = eout(ilerle(t, tOran - 0.1, 0.4));
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [80, 30, 1780])}>
        <Etiket t={t} bas={tEv} bitis={tDegis - 0.2} capa={[1250, 850]} konum={[1610, 830]} metin="HOME COOKING" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={tDegis} capa={[930, 300]} konum={[570, 210]} metin="CHANGE THAT SALT" renk={RENK.altin} boyut={32} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={tCalisma} satirlar={["OLDER CHINESE", "DIET STUDY"]} x={1860} y={180} boyut={68} hiza="sag" />
      <Not t={t} bas={tYas} metin="adults aged 40–59" x={1860} y={310} hiza="sag" genislik={500} />
      {a > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: a }}>
          <circle cx={215} cy={490} r={R + 44} fill="#FCF8EC" />
          <circle cx={215} cy={490} r={R} fill="none" stroke={RENK.murekkep} strokeOpacity={0.12} strokeWidth={46} />
          <circle cx={215} cy={490} r={R} fill="none" stroke={RENK.altin} strokeWidth={46} strokeDasharray={`${CEVRE * 0.75 * p} ${CEVRE}`}
            transform="rotate(-90 215 490)" />
          <text x={215} y={520} textAnchor="middle" style={{ fontFamily: ANTON, fontSize: 88, fill: RENK.lacivert }}>≈ ¾</text>
        </svg>
      )}
      <div style={{ position: "absolute", left: 30, width: 370, top: 688, opacity: a, textAlign: "center", fontFamily: INTER,
        fontWeight: 800, fontSize: 27, lineHeight: 1.3, color: RENK.lacivert }}>OF SODIUM: SALT ADDED<br />IN HOME COOKING</div>
      {t >= tCogu && (
        <div style={{ position: "absolute", left: 40, top: 270, opacity: eout(ilerle(t, tCogu, 0.4)) }}>
          <Hap metin="MOST OF THE SODIUM" renk={RENK.koyuYesil} boyut={30} />
        </div>
      )}
    </>
  );
};

export default S31;
