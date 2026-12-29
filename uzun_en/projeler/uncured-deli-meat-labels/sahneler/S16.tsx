import React from "react";
import { Etiket, INTER, Kamera, kameraYolu, kelimeZamani, RENK, SP, ANTON, eout, ilerle, sol, IkonYol } from "../kutuphane";

// Sahne 16 — plan yalnızca taslaktı. Boş takvim sayfasına yazılar; paketteki sahte yazılar yamayla kapalı.
const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gir = (b: number, bitis = 1e9) => eout(ilerle(t, b, 0.45)) * sol(t, bitis);
  const satir = (b: number, y: number, metin: string, boyut: number, renk = RENK.lacivert, anton = false) => (
    <div style={{ position: "absolute", left: 500, width: 720, top: y, textAlign: "center", opacity: gir(b),
      transform: `translateY(${(1 - gir(b)) * 14}px)`, fontFamily: anton ? ANTON : INTER, fontWeight: anton ? 400 : 800,
      fontSize: boyut, lineHeight: 1.15, color: renk }}>{metin}</div>
  );
  return (
    <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <ellipse cx={1394} cy={825} rx={62} ry={25} transform="rotate(15 1394 825)" fill="#bd6670" />
        <path d="M1352 820 q 30 -14 62 6 M1368 836 q 24 -6 50 8" stroke="#e3b1b0" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M1345 832 q 40 22 92 14 M1360 808 q 36 -12 70 6" stroke="#7d2f3c" strokeWidth={3} fill="none" strokeLinecap="round" />
        <rect x={1083} y={890} width={96} height={34} rx={9} transform="rotate(20 1131 907)" fill="#f6efe4" />
        <rect x={1232} y={949} width={108} height={39} rx={9} transform="rotate(22 1286 968)" fill="#f6efe4" />
      </svg>
      {satir(K(0, "only a plan"), 330, "ONLY A PLAN", 92, RENK.koyuYesil, true)}
      {satir(K(0, "propose"), 452, "to propose a rule", 38)}
      {satir(K(0, "first expected"), 512, "first expected: 2021", 38, RENK.altin)}
      <div style={{ position: "absolute", left: 640, width: 440, height: 4, top: 582, background: RENK.altin, opacity: gir(K(1, "In")) }} />
      {satir(K(1, "In our search"), 604, "IN OUR SEARCH", 28, RENK.altin)}
      {satir(K(1, "no published"), 646, "NO PUBLISHED PROPOSAL", 50, RENK.mercan, true)}
      <div style={{ position: "absolute", left: 824, top: 732, opacity: gir(K(1, "proposal")) }}>
        <IkonYol ad="soru" boyut={72} renk={RENK.mercan} />
      </div>
      <Etiket t={t} bas={K(2, "check")} metin="CHECK THE SMALL PRINT" capa={[1131, 907]} konum={[1500, 185]} renk={RENK.koyuYesil} />
    </Kamera>
  );
};
export default S16;
