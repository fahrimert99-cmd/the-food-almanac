// Kapanış: seramik kâse ve cam; sağdaki boş duvarda başlıklar.
import React from "react";
import { BaslikBlok, Etiket, INTER, IkonYol, Kamera, Not, Panel, RENK, eout, ilerle, kameraYolu, kelimeZamani, pop, type SP } from "../kutuphane";

const S: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cam = K(0, "glass");
  const ser = K(0, "ceramic");
  const sn = K(0, "takes seconds");
  const onlem = K(1, "reasonable precaution");
  const bilim = K(1, "while science");
  const dert = K(1, "no need to worry");
  const cikis = onlem - 0.4;
  const [sc, a] = pop(t, dert, 0.5);
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [90, 50, 1760], [130, 70, 1680])}>
        <Etiket t={t} bas={cam} bitis={cikis} capa={[1565, 640]} konum={[1650, 885]} metin="GLASS" renk={RENK.altin} />
        <Etiket t={t} bas={ser} bitis={cikis} capa={[760, 780]} konum={[430, 885]} metin="CERAMIC" renk={RENK.yesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, sn - 0.3, 0.6))} taraf="sag" genislik={700} opak={0.8} />
      <BaslikBlok t={t} bas={sn} bitis={cikis} satirlar={["TAKES", "SECONDS"]} x={1850} y={230} boyut={104} hiza="sag" />
      <BaslikBlok t={t} bas={onlem} satirlar={["REASONABLE", "PRECAUTION"]} x={1850} y={210} boyut={92} hiza="sag" />
      <Not t={t} bas={bilim} metin="while science catches up" x={1850} y={385} hiza="sag" genislik={600} boyut={34} />
      <div style={{
        position: "absolute", right: 60, top: 450, display: "flex", alignItems: "center", gap: 20, padding: "18px 22px 18px 28px",
        background: RENK.kagitAcik, border: `3px solid ${RENK.yesil}`, borderRadius: 24, boxShadow: "0 8px 22px rgba(48,40,34,0.18)",
        opacity: a, transform: `scale(${sc})`, transformOrigin: "100% 50%",
      }}>
        <div style={{ textAlign: "right", fontFamily: INTER, fontWeight: 800, fontSize: 30, lineHeight: 1.3, color: RENK.lacivert }}>
          No need to worry about<br />yesterday's lunch
        </div>
        <IkonYol ad="onay" boyut={52} renk={RENK.yesil} />
      </div>
    </>
  );
};

export default S;
