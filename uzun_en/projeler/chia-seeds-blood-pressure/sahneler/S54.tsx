// Sahne 54 — kan şekeri: ekmekte kısa süreli yumuşama; açlık şekeri/A1C net değil.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAma = K(0, "but");
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 20, 1920], [30, 50, 1850])}>
        <Etiket t={t} bas={K(0, "bread")} bitis={tAma} capa={[560, 440]} konum={[260, 230]} metin="BREAD" renk={RENK.altin} />
      </Kamera>
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "short tests")} metin="SHORT TESTS, HEALTHY PEOPLE" x={70} y={90} boyut={58} />
      {[
        { bas: K(0, "softened"), x: 50, ad: "onay" as const, zemin: RENK.yesil, metin: "Softer sugar rise from bread" },
        { bas: K(0, "not clearly"), x: 850, ad: "soru" as const, zemin: RENK.mercan, metin: "Fasting sugar or A1C over months: no clear gain" },
      ].map((o) => (
        <React.Fragment key={o.ad}>
          <div style={{ position: "absolute", left: o.x, top: 848, width: o.ad === "onay" ? 660 : 1020, height: 96, borderRadius: 999,
            opacity: eout(ilerle(t, o.bas, 0.5)), background: RENK.kagitAcik, border: `3px solid ${o.zemin}`, boxSizing: "border-box",
            display: "flex", alignItems: "center", paddingLeft: 108, whiteSpace: "nowrap", fontFamily: "Inter", fontWeight: 800, fontSize: 34,
            color: RENK.lacivert }}>{o.metin}</div>
          <Ikon t={t} bas={o.bas} ad={o.ad} x={o.x + 56} y={896} boyut={76} zemin={o.zemin} />
        </React.Fragment>
      ))}
    </>
  );
};

export default S54;
