// Sahne 36 — akşam koltuğu: ileride hap olmayan bir tedavi; önce yiyecek yolu.
import React from "react";
import { Etiket, Ikon, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ikinci = s.cumleler[1].bas - 0.15;
  const [sc, al] = pop(t, K(0, "treatment"), 0.6);
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 60, 1760])}>
        {/* sol kenardaki sahte imza yazısı kâğıt rengiyle örtülür */}
        <div style={{ position: "absolute", left: 225, top: 420, width: 72, height: 560, background: "#F2EEE2",
          boxShadow: "0 0 18px 10px #F2EEE2" }} />
        <Etiket t={t} bas={K(1, "food route")} capa={[1480, 835]} konum={[1500, 700]} metin="FIRST: THE FOOD ROUTE" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 1270, top: 120, width: 560, transform: `scale(${sc})`, opacity: al * sol(t, ikinci),
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: "16px 20px 20px", textAlign: "center",
        boxShadow: "0 10px 26px rgba(48,40,34,0.2)", fontFamily: INTER, color: RENK.lacivert }}>
        <div style={{ fontWeight: 800, fontSize: 22, letterSpacing: 4, color: RENK.altin }}>LATER IN THIS VIDEO: A TREATMENT</div>
        {t >= K(0, "strongly recommend") && <div style={{ fontWeight: 800, fontSize: 36, marginTop: 8, opacity: eout(ilerle(t, K(0, "strongly recommend"), 0.5)) }}>
          STRONGLY RECOMMENDED<br />
          <span style={{ fontWeight: 600, fontSize: 28 }}>by sleep specialists</span>
        </div>}
      </div>
      <VurguRozet t={t} bas={K(0, "isn't a pill")} bitis={ikinci} vurgu="NOT A PILL" x={1550} y={350} genislik={430} boyut={74}
        renk={RENK.mercan} />
      <Ikon t={t} bas={K(1, "worth taking")} ad="onay" x={1225} y={700} boyut={92} />
    </>
  );
};

export default S36;
