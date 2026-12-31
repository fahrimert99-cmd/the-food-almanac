// Sahne 4 — açık konserve ve tuz; solda kanal adı ve "neden tuz?".
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, MARKA, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      {/* görsel sağa kaydırılır; soldaki boşluk panelle örtülür */}
      <Kamera gorsel="tam/04" sinirla={false} pencere={kameraYolu(t, s.sure, [-260, 0, 1920], [-220, 0, 1850])}>
        {/* kapaktaki sahte yazı: metal rengi yama */}
        <div style={{ position: "absolute", left: 646 - 100, top: 372 - 20, width: 200, height: 40, borderRadius: "50%",
          transform: "rotate(-35.5deg)", background: "linear-gradient(to bottom, #a9aaa3, #c4c4bb)",
          boxShadow: "0 0 8px 6px rgba(178,179,171,0.95)" }} />
        <Etiket t={t} bas={K(1, "salt")} capa={[1370, 570]} konum={[1420, 270]} metin="SALT" renk={RENK.altin} />
      </Kamera>
      <Panel a={1} taraf="sol" genislik={760} opak={0.97} />
      <Baslik t={t} bas={K(0, "This is")} metin="THIS IS" x={76} y={250} boyut={30} renk={RENK.altin} font="inter" aralik={8} />
      <Baslik t={t} bas={K(0, "The Food")} metin={MARKA.ad.toUpperCase()} x={72} y={330} boyut={68} renk={RENK.lacivert} />
      <div style={{ position: "absolute", left: 76, top: 400, height: 6, width: 220 * eout(ilerle(t, K(0, "Almanac"), 0.6)), background: RENK.altin }} />
      <BaslikBlok t={t} bas={K(1, "why")} satirlar={["WHY SALT", "AT ALL?"]} x={72} y={540} boyut={120} />
    </>
  );
};

export default S04;
