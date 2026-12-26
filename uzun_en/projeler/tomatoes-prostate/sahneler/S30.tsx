// Sahne 30 — emilim ölçüldü, kanser değil; yine de mutfakta işe yarar bilgi.
import React from "react";
import { BaslikBlok, Etiket, Ikon, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satir = [
    { bas: K(0, "absorption"), ad: "onay" as const, metin: "ABSORPTION: MEASURED", renk: RENK.yesil },
    { bas: K(0, "not cancer"), ad: "carpi" as const, metin: "CANCER: NOT MEASURED", renk: RENK.mercan },
    { bas: K(1, "health"), ad: "soru" as const, metin: "HEALTH CHANGE: UNKNOWN", renk: RENK.gri },
  ];
  const [sc, al] = pop(t, K(2, "useful kitchen fact"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [30, 20, 1850], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "from a tomato")} capa={[560, 500]} konum={[760, 250]} metin="MORE LYCOPENE" renk={RENK.mercan} boyut={30} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "not cancer")} satirlar={s.meta.baslik!.satirlar} x={1540} y={200} boyut={84} hiza="orta" />
      {satir.map((o, i) => (
        <React.Fragment key={o.metin}>
          <Ikon t={t} bas={o.bas} ad={o.ad} zemin={o.renk} x={1315} y={430 + i * 120} boyut={76} />
          <div style={{ position: "absolute", left: 1375, top: 411 + i * 120, whiteSpace: "nowrap", opacity: eout(ilerle(t, o.bas + 0.1, 0.4)),
            fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.murekkep }}>{o.metin}</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 1540, top: 800, transform: `translateX(-50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "16px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 32 }}>
        A USEFUL KITCHEN FACT
      </div>
    </>
  );
};

export default S30;
