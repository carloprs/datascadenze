import { useState, useRef, useEffect, useCallback } from "react";
import PdfUploader from "./PdfUploader.jsx";

const CLIENT_ID = "554538867224-ra8l8i0610715db6hfgeah5cb9nfu1pe.apps.googleusercontent.com";
const SHEET_ID  = "10Pf6M73Tx7ypZT25_vstyhDCtGc5dL0YNvNOOg3nT6U";
const SCOPES    = "https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile";

const DATI_INIZIALI = [
  {clienteId:"322056",cliente:"LA BOTTEGA SRL",fido:4000,doc:"26030564",dataDoc:"14/04/2026",scadenza:"21/04/2026",importo:457.37},
  {clienteId:"322056",cliente:"LA BOTTEGA SRL",fido:4000,doc:"26030958",dataDoc:"15/04/2026",scadenza:"22/04/2026",importo:250.70},
  {clienteId:"322056",cliente:"LA BOTTEGA SRL",fido:4000,doc:"26031342",dataDoc:"16/04/2026",scadenza:"23/04/2026",importo:279.43},
  {clienteId:"322056",cliente:"LA BOTTEGA SRL",fido:4000,doc:"26032187",dataDoc:"18/04/2026",scadenza:"25/04/2026",importo:375.17},
  {clienteId:"322056",cliente:"LA BOTTEGA SRL",fido:4000,doc:"26032708",dataDoc:"21/04/2026",scadenza:"28/04/2026",importo:242.59},
  {clienteId:"322056",cliente:"LA BOTTEGA SRL",fido:4000,doc:"26033339",dataDoc:"22/04/2026",scadenza:"29/04/2026",importo:317.03},
  {clienteId:"322056",cliente:"LA BOTTEGA SRL",fido:4000,doc:"26034117",dataDoc:"24/04/2026",scadenza:"01/05/2026",importo:616.24},
  {clienteId:"360014",cliente:"AI QUATTRO CAMINI DI PINGARO",fido:1750,doc:"26029386",dataDoc:"09/04/2026",scadenza:"30/05/2026",importo:334.63},
  {clienteId:"360014",cliente:"AI QUATTRO CAMINI DI PINGARO",fido:1750,doc:"26033343",dataDoc:"22/04/2026",scadenza:"30/05/2026",importo:44.01},
  {clienteId:"459592",cliente:"AL CAPORALINO DI BENINI M.E.",fido:1500,doc:"26026778",dataDoc:"01/04/2026",scadenza:"18/04/2026",importo:130.76},
  {clienteId:"459592",cliente:"AL CAPORALINO DI BENINI M.E.",fido:1500,doc:"26031082",dataDoc:"15/04/2026",scadenza:"02/05/2026",importo:104.02},
  {clienteId:"459592",cliente:"AL CAPORALINO DI BENINI M.E.",fido:1500,doc:"26032565",dataDoc:"20/04/2026",scadenza:"09/05/2026",importo:120.71},
  {clienteId:"597339",cliente:"CAFE' MONET DI FORMENTI GIULIANA",fido:4000,doc:"26018038",dataDoc:"05/03/2026",scadenza:"30/04/2026",importo:182.86},
  {clienteId:"597339",cliente:"CAFE' MONET DI FORMENTI GIULIANA",fido:4000,doc:"26019219",dataDoc:"09/03/2026",scadenza:"30/04/2026",importo:243.32},
  {clienteId:"597339",cliente:"CAFE' MONET DI FORMENTI GIULIANA",fido:4000,doc:"26020289",dataDoc:"12/03/2026",scadenza:"30/04/2026",importo:220.26},
  {clienteId:"597339",cliente:"CAFE' MONET DI FORMENTI GIULIANA",fido:4000,doc:"26026745",dataDoc:"01/04/2026",scadenza:"30/05/2026",importo:304.51},
  {clienteId:"597339",cliente:"CAFE' MONET DI FORMENTI GIULIANA",fido:4000,doc:"26031850",dataDoc:"17/04/2026",scadenza:"30/05/2026",importo:258.78},
  {clienteId:"153626",cliente:"CALZONI GIANCARLO & C. SNC",fido:8000,doc:"26027206",dataDoc:"02/04/2026",scadenza:"30/05/2026",importo:200.21},
  {clienteId:"153626",cliente:"CALZONI GIANCARLO & C. SNC",fido:8000,doc:"26030400",dataDoc:"13/04/2026",scadenza:"30/05/2026",importo:457.79},
  {clienteId:"153626",cliente:"CALZONI GIANCARLO & C. SNC",fido:8000,doc:"26034116",dataDoc:"24/04/2026",scadenza:"30/05/2026",importo:237.60},
  {clienteId:"655643",cliente:"CHINI ISIDORO",fido:10000,doc:"26028508",dataDoc:"25/04/2026",scadenza:"30/05/2026",importo:167.48},
  {clienteId:"1182403",cliente:"DAMA VIOLA DI SPINELLI TANIA",fido:2500,doc:"26029188",dataDoc:"09/04/2026",scadenza:"25/04/2026",importo:62.06},
  {clienteId:"1182403",cliente:"DAMA VIOLA DI SPINELLI TANIA",fido:2500,doc:"26033712",dataDoc:"23/04/2026",scadenza:"07/05/2026",importo:193.88},
  {clienteId:"656662",cliente:"DENTI & MARAZZI SRL",fido:6000,doc:"26026642",dataDoc:"01/04/2026",scadenza:"30/05/2026",importo:114.80},
  {clienteId:"656662",cliente:"DENTI & MARAZZI SRL",fido:6000,doc:"26031774",dataDoc:"17/04/2026",scadenza:"30/05/2026",importo:242.37},
  {clienteId:"338839",cliente:"DREAM BAR DI DERELLI DANIELA",fido:2500,doc:"26030569",dataDoc:"14/04/2026",scadenza:"07/05/2026",importo:89.33},
  {clienteId:"458806",cliente:"EL MAMACITA SNC",fido:7500,doc:"26026748",dataDoc:"01/04/2026",scadenza:"30/05/2026",importo:152.59},
  {clienteId:"458806",cliente:"EL MAMACITA SNC",fido:7500,doc:"26031028",dataDoc:"15/04/2026",scadenza:"30/05/2026",importo:377.47},
  {clienteId:"458806",cliente:"EL MAMACITA SNC",fido:7500,doc:"26033573",dataDoc:"22/04/2026",scadenza:"30/05/2026",importo:388.31},
  {clienteId:"618886",cliente:"EUROMARKET SAS DI LANZANOVA",fido:15000,doc:"26023379",dataDoc:"04/04/2026",scadenza:"15/05/2026",importo:387.82},
  {clienteId:"618886",cliente:"EUROMARKET SAS DI LANZANOVA",fido:15000,doc:"26028374",dataDoc:"25/04/2026",scadenza:"15/05/2026",importo:503.90},
  {clienteId:"494143",cliente:"EUROPOLLO DI GORNI VANESSA",fido:5000,doc:"26027653",dataDoc:"03/04/2026",scadenza:"30/05/2026",importo:199.79},
  {clienteId:"494143",cliente:"EUROPOLLO DI GORNI VANESSA",fido:5000,doc:"26031743",dataDoc:"17/04/2026",scadenza:"30/05/2026",importo:237.24},
  {clienteId:"697516",cliente:"FOODBALLPUB PADENGHE SRL",fido:1500,doc:"26030562",dataDoc:"14/04/2026",scadenza:"29/04/2026",importo:101.35},
  {clienteId:"697516",cliente:"FOODBALLPUB PADENGHE SRL",fido:1500,doc:"26033172",dataDoc:"22/04/2026",scadenza:"07/05/2026",importo:107.44},
  {clienteId:"542922",cliente:"FRANCESCONI RENZO",fido:2500,doc:"26018000",dataDoc:"05/03/2026",scadenza:"30/04/2026",importo:211.92},
  {clienteId:"542922",cliente:"FRANCESCONI RENZO",fido:2500,doc:"26027205",dataDoc:"02/04/2026",scadenza:"30/05/2026",importo:176.20},
  {clienteId:"606791",cliente:"FRANZINI SAS DI FRANZINI MARCO",fido:500,doc:"26026144",dataDoc:"31/03/2026",scadenza:"15/04/2026",importo:30.56},
  {clienteId:"606791",cliente:"FRANZINI SAS DI FRANZINI MARCO",fido:500,doc:"26026145",dataDoc:"31/03/2026",scadenza:"15/04/2026",importo:239.05},
  {clienteId:"314924",cliente:"GERAM DI CORNA MONICA SNC",fido:10000,doc:"26024050",dataDoc:"11/04/2026",scadenza:"30/05/2026",importo:236.54},
  {clienteId:"521950",cliente:"GINESIFRUTTA SRL",fido:0,doc:"26028077",dataDoc:"04/04/2026",scadenza:"30/05/2026",importo:95.11},
  {clienteId:"521950",cliente:"GINESIFRUTTA SRL",fido:0,doc:"26033571",dataDoc:"22/04/2026",scadenza:"30/05/2026",importo:95.11},
  {clienteId:"353756",cliente:"KOS SERVIZI (REZZATO)",fido:0,doc:"26022084",dataDoc:"31/03/2026",scadenza:"30/04/2026",importo:435.35},
  {clienteId:"595386",cliente:"LA GASTRONOMIA DI GIUDICATI",fido:2500,doc:"26027667",dataDoc:"03/04/2026",scadenza:"30/05/2026",importo:62.44},
  {clienteId:"595386",cliente:"LA GASTRONOMIA DI GIUDICATI",fido:2500,doc:"26032191",dataDoc:"18/04/2026",scadenza:"30/05/2026",importo:71.94},
  {clienteId:"593388",cliente:"LA MUCCA PAZZA SNC",fido:3500,doc:"26027866",dataDoc:"03/04/2026",scadenza:"10/04/2026",importo:657.82},
  {clienteId:"593388",cliente:"LA MUCCA PAZZA SNC",fido:3500,doc:"26031559",dataDoc:"16/04/2026",scadenza:"23/04/2026",importo:560.51},
  {clienteId:"153644",cliente:"LA NUOVA DISTRIB. ASSOCIATA SRL",fido:5000,doc:"26027299",dataDoc:"02/04/2026",scadenza:"30/05/2026",importo:226.74},
  {clienteId:"153644",cliente:"LA NUOVA DISTRIB. ASSOCIATA SRL",fido:5000,doc:"26034204",dataDoc:"24/04/2026",scadenza:"30/05/2026",importo:506.51},
  {clienteId:"531264",cliente:"LA SANTA CROCE DI CAPPA MANUEL",fido:1500,doc:"26015128",dataDoc:"07/03/2026",scadenza:"30/04/2026",importo:60.72},
  {clienteId:"531264",cliente:"LA SANTA CROCE DI CAPPA MANUEL",fido:1500,doc:"26028123",dataDoc:"25/04/2026",scadenza:"30/05/2026",importo:60.72},
  {clienteId:"676287",cliente:"LA SCOTTONA SRL",fido:7000,doc:"26023882",dataDoc:"24/03/2026",scadenza:"30/04/2026",importo:201.12},
  {clienteId:"676287",cliente:"LA SCOTTONA SRL",fido:7000,doc:"26033335",dataDoc:"22/04/2026",scadenza:"30/05/2026",importo:493.27},
  {clienteId:"482144",cliente:"LA SCUOLA BUONA SRL",fido:2500,doc:"26029317",dataDoc:"09/04/2026",scadenza:"30/05/2026",importo:47.31},
  {clienteId:"482144",cliente:"LA SCUOLA BUONA SRL",fido:2500,doc:"26034066",dataDoc:"24/04/2026",scadenza:"30/05/2026",importo:53.63},
  {clienteId:"396407",cliente:"LE RICETTE DI MAMMA GIANNA",fido:2500,doc:"26026141",dataDoc:"31/03/2026",scadenza:"18/04/2026",importo:298.41},
  {clienteId:"396407",cliente:"LE RICETTE DI MAMMA GIANNA",fido:2500,doc:"26033715",dataDoc:"23/04/2026",scadenza:"09/05/2026",importo:149.70},
  {clienteId:"549715",cliente:"MACELLERIA RIZZI MARIA ROSA",fido:6000,doc:"26017037",dataDoc:"02/03/2026",scadenza:"30/04/2026",importo:61.75},
  {clienteId:"549715",cliente:"MACELLERIA RIZZI MARIA ROSA",fido:6000,doc:"26021791",dataDoc:"17/03/2026",scadenza:"30/04/2026",importo:385.98},
  {clienteId:"549715",cliente:"MACELLERIA RIZZI MARIA ROSA",fido:6000,doc:"26030779",dataDoc:"14/04/2026",scadenza:"30/05/2026",importo:124.49},
  {clienteId:"395383",cliente:"MAMA HILS SRL",fido:1500,doc:"26023880",dataDoc:"24/03/2026",scadenza:"08/04/2026",importo:250.12},
  {clienteId:"395383",cliente:"MAMA HILS SRL",fido:1500,doc:"26033332",dataDoc:"22/04/2026",scadenza:"30/05/2026",importo:297.78},
  {clienteId:"627395",cliente:"MARFELLA ORSOLINA",fido:2500,doc:"26031026",dataDoc:"15/04/2026",scadenza:"30/04/2026",importo:444.65},
  {clienteId:"627395",cliente:"MARFELLA ORSOLINA",fido:2500,doc:"26033257",dataDoc:"22/04/2026",scadenza:"07/05/2026",importo:351.51},
  {clienteId:"373752",cliente:"MASTRA MACELLERIA BETTINI",fido:10000,doc:"26026651",dataDoc:"01/04/2026",scadenza:"15/05/2026",importo:772.99},
  {clienteId:"373752",cliente:"MASTRA MACELLERIA BETTINI",fido:10000,doc:"26033717",dataDoc:"23/04/2026",scadenza:"15/05/2026",importo:375.43},
  {clienteId:"663406",cliente:"MIC BRESCIA SRL",fido:6000,doc:"26028707",dataDoc:"08/04/2026",scadenza:"30/05/2026",importo:333.32},
  {clienteId:"663406",cliente:"MIC BRESCIA SRL",fido:6000,doc:"26032809",dataDoc:"21/04/2026",scadenza:"30/05/2026",importo:431.02},
  {clienteId:"486632",cliente:"MORATTI CARNI DI MORATTI ANTONIO",fido:2500,doc:"26027216",dataDoc:"02/04/2026",scadenza:"07/05/2026",importo:67.78},
  {clienteId:"486632",cliente:"MORATTI CARNI DI MORATTI ANTONIO",fido:2500,doc:"26028638",dataDoc:"08/04/2026",scadenza:"07/05/2026",importo:349.90},
  {clienteId:"319568",cliente:"NOELLE ROSE & MARIA ELENA SRL",fido:7000,doc:"26030364",dataDoc:"13/04/2026",scadenza:"15/05/2026",importo:99.00},
  {clienteId:"319568",cliente:"NOELLE ROSE & MARIA ELENA SRL",fido:7000,doc:"26034058",dataDoc:"24/04/2026",scadenza:"15/05/2026",importo:341.90},
  {clienteId:"618604",cliente:"OLIMPO SERVICE SRL",fido:7000,doc:"26031853",dataDoc:"17/04/2026",scadenza:"30/05/2026",importo:431.64},
  {clienteId:"620323",cliente:"PER'GOLA SNC DI FRANCESCHINI",fido:4000,doc:"26026779",dataDoc:"01/04/2026",scadenza:"07/05/2026",importo:31.04},
  {clienteId:"620323",cliente:"PER'GOLA SNC DI FRANCESCHINI",fido:4000,doc:"26033346",dataDoc:"22/04/2026",scadenza:"07/05/2026",importo:90.18},
  {clienteId:"412899",cliente:"POLLERIA TOMASONI SALUMIFICIO",fido:5000,doc:"26019416",dataDoc:"10/03/2026",scadenza:"30/04/2026",importo:78.36},
  {clienteId:"412899",cliente:"POLLERIA TOMASONI SALUMIFICIO",fido:5000,doc:"26027134",dataDoc:"02/04/2026",scadenza:"30/05/2026",importo:450.87},
  {clienteId:"412899",cliente:"POLLERIA TOMASONI SALUMIFICIO",fido:5000,doc:"26033171",dataDoc:"22/04/2026",scadenza:"30/05/2026",importo:375.24},
  {clienteId:"610124",cliente:"POTALAGASTRO DI LONATI GIANLUCA",fido:4000,doc:"26028977",dataDoc:"08/04/2026",scadenza:"30/05/2026",importo:159.86},
  {clienteId:"610124",cliente:"POTALAGASTRO DI LONATI GIANLUCA",fido:4000,doc:"26033718",dataDoc:"23/04/2026",scadenza:"30/05/2026",importo:136.02},
  {clienteId:"605156",cliente:"RISTORANTE GIARDINO SRL",fido:10000,doc:"26027872",dataDoc:"03/04/2026",scadenza:"30/05/2026",importo:91.47},
  {clienteId:"605156",cliente:"RISTORANTE GIARDINO SRL",fido:10000,doc:"26031839",dataDoc:"17/04/2026",scadenza:"30/05/2026",importo:365.98},
  {clienteId:"369410",cliente:"RISTORANTE PIZZERIA CAVOUR SRL",fido:1500,doc:"26027140",dataDoc:"02/04/2026",scadenza:"17/04/2026",importo:56.98},
  {clienteId:"369410",cliente:"RISTORANTE PIZZERIA CAVOUR SRL",fido:1500,doc:"26031744",dataDoc:"17/04/2026",scadenza:"02/05/2026",importo:64.37},
  {clienteId:"536933",cliente:"SHANGHAI SRL",fido:5000,doc:"26026648",dataDoc:"01/04/2026",scadenza:"07/05/2026",importo:179.14},
  {clienteId:"536933",cliente:"SHANGHAI SRL",fido:5000,doc:"26032710",dataDoc:"21/04/2026",scadenza:"07/05/2026",importo:652.59},
  {clienteId:"153684",cliente:"SONCINA GIOVANNI",fido:5000,doc:"26018919",dataDoc:"07/03/2026",scadenza:"30/04/2026",importo:213.97},
  {clienteId:"153684",cliente:"SONCINA GIOVANNI",fido:5000,doc:"26028086",dataDoc:"04/04/2026",scadenza:"30/05/2026",importo:249.79},
  {clienteId:"383395",cliente:"STILL VAN GOGH SRL",fido:2500,doc:"26026750",dataDoc:"01/04/2026",scadenza:"30/05/2026",importo:54.14},
  {clienteId:"383395",cliente:"STILL VAN GOGH SRL",fido:2500,doc:"26033706",dataDoc:"23/04/2026",scadenza:"30/05/2026",importo:29.52},
  {clienteId:"646676",cliente:"SUARDI RISTORAZIONE SRL",fido:2500,doc:"26026657",dataDoc:"01/04/2026",scadenza:"15/05/2026",importo:352.85},
  {clienteId:"646676",cliente:"SUARDI RISTORAZIONE SRL",fido:2500,doc:"26034062",dataDoc:"24/04/2026",scadenza:"15/05/2026",importo:96.29},
  {clienteId:"377885",cliente:"TRATTORIA BEVITORIA 1905",fido:2500,doc:"26016984",dataDoc:"02/03/2026",scadenza:"30/04/2026",importo:166.74},
  {clienteId:"377885",cliente:"TRATTORIA BEVITORIA 1905",fido:2500,doc:"26033710",dataDoc:"23/04/2026",scadenza:"30/05/2026",importo:188.71},
  {clienteId:"540627",cliente:"TRATTORIA BORGO VECCHIO",fido:2500,doc:"26026659",dataDoc:"01/04/2026",scadenza:"30/05/2026",importo:38.95},
  {clienteId:"520723",cliente:"TRATTORIA CAMPAGNOLA DI GUSSAGO",fido:5000,doc:"26017002",dataDoc:"02/03/2026",scadenza:"30/04/2026",importo:32.02},
  {clienteId:"520723",cliente:"TRATTORIA CAMPAGNOLA DI GUSSAGO",fido:5000,doc:"26033570",dataDoc:"22/04/2026",scadenza:"30/05/2026",importo:102.61},
  {clienteId:"392918",cliente:"ZIMAC SERVICE SRL",fido:2500,doc:"26023286",dataDoc:"20/03/2026",scadenza:"04/04/2026",importo:269.32},
  {clienteId:"392918",cliente:"ZIMAC SERVICE SRL",fido:2500,doc:"26027274",dataDoc:"02/04/2026",scadenza:"18/04/2026",importo:327.03},
  {clienteId:"588478",cliente:"ALFIANELLO UNO DI DAZIERI CESARE",fido:8000,doc:"26016986",dataDoc:"02/03/2026",scadenza:"30/04/2026",importo:78.05},
  {clienteId:"588478",cliente:"ALFIANELLO UNO DI DAZIERI CESARE",fido:8000,doc:"26025300",dataDoc:"27/03/2026",scadenza:"30/04/2026",importo:354.59},
  {clienteId:"588478",cliente:"ALFIANELLO UNO DI DAZIERI CESARE",fido:8000,doc:"26034115",dataDoc:"24/04/2026",scadenza:"30/05/2026",importo:261.02},
  {clienteId:"361178",cliente:"BELLA NAPOLI SNC",fido:5000,doc:"26026751",dataDoc:"01/04/2026",scadenza:"07/05/2026",importo:73.48},
  {clienteId:"361178",cliente:"BELLA NAPOLI SNC",fido:5000,doc:"26034201",dataDoc:"24/04/2026",scadenza:"07/05/2026",importo:59.85},
  {clienteId:"153768",cliente:"GUARDAMIGLIO SRL (153768)",fido:0,doc:"26058950",dataDoc:"07/03/2026",scadenza:"30/04/2026",importo:1465.33},
  {clienteId:"153768",cliente:"GUARDAMIGLIO SRL (153768)",fido:0,doc:"26094689",dataDoc:"11/04/2026",scadenza:"30/05/2026",importo:1595.45},
  {clienteId:"569727",cliente:"GUARDAMIGLIO SRL (569727)",fido:0,doc:"26059366",dataDoc:"07/03/2026",scadenza:"30/04/2026",importo:420.31},
  {clienteId:"569727",cliente:"GUARDAMIGLIO SRL (569727)",fido:0,doc:"26101693",dataDoc:"18/04/2026",scadenza:"30/05/2026",importo:438.93},
  {clienteId:"493691",cliente:"MACELLERIA PARI CLAUDIO",fido:3500,doc:"26027201",dataDoc:"02/04/2026",scadenza:"07/05/2026",importo:78.58},
  {clienteId:"493691",cliente:"MACELLERIA PARI CLAUDIO",fido:3500,doc:"26032709",dataDoc:"21/04/2026",scadenza:"07/05/2026",importo:140.81},
  {clienteId:"460462",cliente:"PODAVINI CARNI SRL",fido:15000,doc:"26014902",dataDoc:"07/03/2026",scadenza:"30/04/2026",importo:1607.09},
  {clienteId:"460462",cliente:"PODAVINI CARNI SRL",fido:15000,doc:"26027889",dataDoc:"25/04/2026",scadenza:"30/05/2026",importo:277.49},
  {clienteId:"153707",cliente:"SONCINA CLAUDIO MACELLERIA",fido:18000,doc:"26016988",dataDoc:"02/03/2026",scadenza:"30/04/2026",importo:104.91},
  {clienteId:"153707",cliente:"SONCINA CLAUDIO MACELLERIA",fido:18000,doc:"26029195",dataDoc:"09/04/2026",scadenza:"30/05/2026",importo:1348.91},
  {clienteId:"153707",cliente:"SONCINA CLAUDIO MACELLERIA",fido:18000,doc:"26034064",dataDoc:"24/04/2026",scadenza:"30/05/2026",importo:579.15},
  {clienteId:"699872",cliente:"SUMMERKANDA SRL",fido:0,doc:"26025390",dataDoc:"15/04/2026",scadenza:"30/05/2026",importo:545.99},
  {clienteId:"681899",cliente:"TRATTORIA ROTONDA",fido:5000,doc:"26017738",dataDoc:"04/03/2026",scadenza:"30/04/2026",importo:248.63},
  {clienteId:"681899",cliente:"TRATTORIA ROTONDA",fido:5000,doc:"26033340",dataDoc:"22/04/2026",scadenza:"30/05/2026",importo:314.45},
  {clienteId:"444569",cliente:"YAMASUSHI4 SRL",fido:5000,doc:"26019364",dataDoc:"10/03/2026",scadenza:"30/04/2026",importo:320.90},
  {clienteId:"444569",cliente:"YAMASUSHI4 SRL",fido:5000,doc:"26033576",dataDoc:"22/04/2026",scadenza:"30/05/2026",importo:546.49},
];

function parseDCA03(testo) {
  const righe = testo.split('\n').map(r => r.trim()).filter(Boolean);
  const fatture = [];
  const reRiga = /^(\d{8})\s+(\d{2}\/\d{2}\/\d{4})\s+(\d{2}\/\d{2}\/\d{4})\s+00:00:00\s+([-\d.,]+)\s+([-\d.,]+)$/;
  const reCliente = /^(\d+):(.+?)\s+([\d.]+)\s+([-\d.,]+)$/;
  const parseNum = s => parseFloat(s.replace(/\./g,'').replace(',','.')) || 0;
  let cur = null;
  for (const r of righe) {
    if (r.includes('DCA03')||r.includes('Agente ')||r.includes('Filiale ')||r.includes('Totale Agente')) continue;
    const mC = r.match(reCliente);
    if (mC) { cur = {clienteId:mC[1],cliente:mC[2].trim(),fido:parseNum(mC[3])}; continue; }
    const mF = r.match(reRiga);
    if (mF && cur) {
      const imp = parseNum(mF[4]);
      if (mF[2]===mF[3]||imp<=0) continue;
      fatture.push({clienteId:cur.clienteId,cliente:cur.cliente,fido:cur.fido,doc:mF[1],dataDoc:mF[2],scadenza:mF[3],importo:imp});
    }
  }
  return fatture;
}

function parseDate(s){const[d,m,y]=s.split("/");return new Date(+y,+m-1,+d);}
function oggi(){const t=new Date();t.setHours(0,0,0,0);return t;}
function daysUntil(sc){return Math.ceil((parseDate(sc)-oggi())/86400000);}
function fmtEur(n){return n.toLocaleString("it-IT",{minimumFractionDigits:2,maximumFractionDigits:2});}
function fmtDataOggi(){return oggi().toLocaleDateString("it-IT",{day:"2-digit",month:"2-digit",year:"numeric"});}
function urgCol(d){return d<0?"#ef4444":d<=3?"#f97316":d<=7?"#eab308":"#22c55e";}
function urgLab(d){return d<0?"SCAD "+Math.abs(d)+"gg fa":d===0?"OGGI":d===1?"DOMANI":d+"gg";}
function emailKey(e){return e.replace(/[.@]/g,'_');}

function buildClienti(dati,pagati){
  const map={};
  dati.forEach(r=>{
    if(r.importo<=0||pagati.has(r.doc))return;
    if(!map[r.clienteId])map[r.clienteId]={clienteId:r.clienteId,nome:r.cliente,fido:r.fido,fatture:[]};
    map[r.clienteId].fatture.push(r);
  });
  return Object.values(map).map(c=>{
    c.fatture.sort((a,b)=>parseDate(a.scadenza)-parseDate(b.scadenza));
    c.totale=c.fatture.reduce((s,f)=>s+f.importo,0);
    c.minDays=daysUntil(c.fatture[0].scadenza);
    return c;
  }).sort((a,b)=>a.minDays-b.minDays);
}

async function shGet(token,range){
  const r=await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${encodeURIComponent(range)}`,{headers:{Authorization:"Bearer "+token}});
  if(!r.ok)return[];
  return (await r.json()).values||[];
}
async function shSet(token,range,values){
  await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${encodeURIComponent(range)}?valueInputOption=RAW`,{
    method:'PUT',headers:{Authorization:"Bearer "+token,'Content-Type':'application/json'},
    body:JSON.stringify({range,majorDimension:'ROWS',values})
  });
}
async function shClear(token,range){
  await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${encodeURIComponent(range)}:clear`,{
    method:'POST',headers:{Authorization:"Bearer "+token,'Content-Type':'application/json'}
  });
}

const C={bg:"#0c0e14",card:"#13151f",bor:"#1e2235",gr:"#22c55e",rd:"#ef4444",or:"#f97316",bl:"#3b82f6",pu:"#a855f7",tx:"#e2ddd6",mt:"#6b7280"};
const mono="'IBM Plex Mono',monospace";

export default function App(){
  const [utente,setUtente]=useState(null);
  const [authErr,setAuthErr]=useState(false);
  const [dati,setDati]=useState(DATI_INIZIALI);
  const [dataCar,setDataCar]=useState("27/04/2026");
  const [rubrica,setRubrica]=useState({});
  const [notifiche,setNot]=useState({});
  const [pagati,setPagati]=useState(new Set());
  const [dbSt,setDbSt]=useState("idle");
  const [screen,setScreen]=useState("login");
  const [selId,setSelId]=useState(null);
  const [filtro,setFiltro]=useState("tutte");
  const [search,setSearch]=useState("");
  const [msg,setMsg]=useState("");
  const [copied,setCopied]=useState(false);
  const [editId,setEditId]=useState(null);
  const [editTel,setEditTel]=useState("");
  const [editNome,setEditNome]=useState("");
  const [testoPdf,setTestoPdf]=useState("");
  const [carSt,setCarSt]=useState("idle");
  const [carInfo,setCarInfo]=useState("");
  const fileRef=useRef();

  const clienti=buildClienti(dati,pagati);
  const tod=oggi();

  const followUp=clienti.filter(c=>{
    const n=notifiche[c.clienteId];
    if(!n)return false;
    return Math.ceil((tod-parseDate(n.data))/86400000)>=3&&c.fatture.some(f=>n.docs.includes(f.doc));
  });

  const filtered=clienti.filter(c=>{
    if(search&&!c.nome.toLowerCase().includes(search.toLowerCase()))return false;
    if(filtro==="scadute")return c.minDays<0;
    if(filtro==="imm")return c.minDays>=0&&c.minDays<=7;
    if(filtro==="dacont")return!notifiche[c.clienteId];
    if(filtro==="fu")return followUp.some(f=>f.clienteId===c.clienteId);
    return true;
  });

  const sel=clienti.find(c=>c.clienteId===selId)||null;

  useEffect(()=>{
    const s=document.createElement('script');
    s.src='https://accounts.google.com/gsi/client';
    s.async=true;
    document.head.appendChild(s);
    return()=>document.head.removeChild(s);
  },[]);

  function avviaLogin(){
    setAuthErr(false);
    if(!window.google){setAuthErr(true);return;}
    const client=window.google.accounts.oauth2.initTokenClient({
      client_id:CLIENT_ID,scope:SCOPES,
      callback:async(resp)=>{
        if(resp.error){setAuthErr(true);return;}
        try{
          const p=await fetch('https://www.googleapis.com/oauth2/v3/userinfo',{headers:{Authorization:"Bearer "+resp.access_token}}).then(r=>r.json());
          const u={email:p.email,name:p.name,picture:p.picture,token:resp.access_token};
          setUtente(u);setScreen("lista");
          caricaDb(u);
        }catch{setAuthErr(true);}
      }
    });
    client.requestAccessToken();
  }

  const caricaDb=useCallback(async(u)=>{
    if(!u)return;
    setDbSt("loading");
    const key=emailKey(u.email);
    try{
      const rub=await shGet(u.token,'rubrica!A:D');
      const nr={};
      rub.forEach(r=>{if(r[0]===key&&r[1])nr[r[1]]={tel:r[2]||"",nome:r[3]||""};});
      setRubrica(nr);

      const not=await shGet(u.token,'notifiche!A:D');
      const nn={};
      not.forEach(r=>{if(r[0]===key&&r[1])try{nn[r[1]]={data:r[2]||"",docs:JSON.parse(r[3]||"[]")};}catch{}});
      setNot(nn);

      const pag=await shGet(u.token,'pagati!A:B');
      const np=new Set();
      pag.forEach(r=>{if(r[0]===key&&r[1])np.add(r[1]);});
      setPagati(np);

      setDbSt("ok");
    }catch{setDbSt("err");}
  },[]);

  async function salvaRub(newRub){
    if(!utente)return;
    setDbSt("saving");
    try{
      const key=emailKey(utente.email);
      const all=await shGet(utente.token,'rubrica!A:D');
      const altri=all.filter(r=>r[0]!==key);
      const mie=Object.entries(newRub).map(([id,v])=>[key,id,v.tel||"",v.nome||""]);
      await shClear(utente.token,'rubrica!A:D');
      const tutto=[...altri,...mie];
      if(tutto.length>0)await shSet(utente.token,'rubrica!A1',tutto);
      setDbSt("ok");
    }catch{setDbSt("err");}
  }

  async function salvaNot(newNot){
    if(!utente)return;
    setDbSt("saving");
    try{
      const key=emailKey(utente.email);
      const all=await shGet(utente.token,'notifiche!A:D');
      const altri=all.filter(r=>r[0]!==key);
      const mie=Object.entries(newNot).map(([id,v])=>[key,id,v.data,JSON.stringify(v.docs)]);
      await shClear(utente.token,'notifiche!A:D');
      const tutto=[...altri,...mie];
      if(tutto.length>0)await shSet(utente.token,'notifiche!A1',tutto);
      setDbSt("ok");
    }catch{setDbSt("err");}
  }

  async function salvaPag(doc){
    if(!utente)return;
    try{
      const all=await shGet(utente.token,'pagati!A:B');
      await shSet(utente.token,`pagati!A${all.length+1}`,[[emailKey(utente.email),doc]]);
    }catch{}
  }

  function generaMsg(c){
    const rb=rubrica[c.clienteId];
    const nome=rb?.nome||c.nome;
    let t="Gentile "+nome+",\nsono Carlo Prestini - DAT@ Services (ag. 342399).\n\nLe ricordo le seguenti fatture:\n\n";
    c.fatture.forEach(f=>{
      const d=daysUntil(f.scadenza);
      const icon=d<0?"⚠️":d<=3?"🔴":d<=7?"🟡":"📅";
      const stato=d<0?"SCADUTA il "+f.scadenza:d===0?"SCADE OGGI":"Scade il "+f.scadenza;
      t+=icon+" Fatt. "+f.doc+" - € "+fmtEur(f.importo)+" - "+stato+"\n";
    });
    t+="\n*TOTALE: € "+fmtEur(c.totale)+"*\n\nGrazie. Buona giornata!";
    setMsg(t);
  }

  function apriWA(c){
    const rb=rubrica[c.clienteId];
    const tel=(rb?.tel||"").replace(/\D/g,"");
    const url=tel?"https://wa.me/39"+tel+"?text="+encodeURIComponent(msg):"https://wa.me/?text="+encodeURIComponent(msg);
    window.open(url,"_blank");
    handleCont(c);
  }

  function handleCont(c){
    const nn={...notifiche,[c.clienteId]:{data:fmtDataOggi(),docs:c.fatture.map(f=>f.doc)}};
    setNot(nn);salvaNot(nn);
  }

  function handlePaga(doc){
    const s=new Set(pagati);s.add(doc);setPagati(s);salvaPag(doc);
  }

  function handleSalvaRub(id){
    const nr={...rubrica,[id]:{tel:editTel.trim(),nome:editNome.trim()}};
    setRubrica(nr);salvaRub(nr);setEditId(null);
  }

  function parsaTesto(){
    if(!testoPdf.trim())return;
    const nuove=parseDCA03(testoPdf);
    if(nuove.length===0){setCarSt("err");setCarInfo("Nessuna fattura riconosciuta.");return;}
    setDati(nuove);setPagati(new Set());
    setDataCar(new Date().toLocaleDateString("it-IT"));
    setCarSt("ok");setCarInfo("Importate "+nuove.length+" righe fattura.");setTestoPdf("");
  }

  function gestisciFile(file){
    if(!file||!file.name.toLowerCase().endsWith('.pdf')){setCarSt("err");setCarInfo("Seleziona un PDF valido.");return;}
    setCarSt("loading");setCarInfo("Lettura...");
    const reader=new FileReader();
    reader.onload=async(e)=>{
      try{
        const lib=window['pdfjs-dist/build/pdf'];
        if(!lib)throw new Error("Usa il metodo testo");
        const pdf=await lib.getDocument({data:e.target.result}).promise;
        let testo="";
        for(let p=1;p<=pdf.numPages;p++){
          const pg=await pdf.getPage(p);
          const ct=await pg.getTextContent();
          const righe={};
          ct.items.forEach(i=>{const y=Math.round(i.transform[5]);if(!righe[y])righe[y]=[];righe[y].push({x:i.transform[4],str:i.str});});
          Object.keys(righe).sort((a,b)=>b-a).forEach(y=>{testo+=righe[y].sort((a,b)=>a.x-b.x).map(i=>i.str).join(" ")+"\n";});
        }
        const nuove=parseDCA03(testo);
        if(nuove.length===0){setCarSt("err");setCarInfo("Nessuna fattura nel PDF.");return;}
        setDati(nuove);setPagati(new Set());setDataCar(new Date().toLocaleDateString("it-IT"));
        setCarSt("ok");setCarInfo("Caricate "+nuove.length+" righe.");
      }catch(err){setCarSt("err");setCarInfo("Errore: "+err.message);}
    };
    reader.readAsArrayBuffer(file);
  }

  const Btn=({onClick,bg,col,bor,children,full,style={}})=>(
    <button onClick={onClick} style={{background:bg,color:col,border:"1px solid "+(bor||bg),padding:"11px 14px",
      cursor:"pointer",fontFamily:mono,fontSize:13,fontWeight:600,
      width:full?"100%":"auto",textAlign:"center",WebkitTapHighlightColor:"transparent",...style}}>
      {children}
    </button>
  );

  const Inp=({value,onChange,placeholder,style={},multi})=>(
    multi
      ?<textarea value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
          style={{background:C.bg,border:"1px solid "+C.bor,color:C.tx,padding:"9px 10px",
            fontFamily:mono,fontSize:12,width:"100%",boxSizing:"border-box",resize:"vertical",minHeight:120,...style}}/>
      :<input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
          style={{background:C.bg,border:"1px solid "+C.bor,color:C.tx,padding:"11px 10px",
            fontFamily:mono,fontSize:13,width:"100%",boxSizing:"border-box",...style}}/>
  );

  const Nav=()=>(
    <div style={{position:"fixed",bottom:0,left:0,right:0,background:C.card,borderTop:"1px solid "+C.bor,
      display:"flex",zIndex:200,paddingBottom:"env(safe-area-inset-bottom,0px)"}}>
      {[["lista","📋","Scadenze"],["carica","📂","Carica PDF"],["rubrica","📱","Rubrica"]].map(([s,ic,lb])=>(
        <button key={s} onClick={()=>{setScreen(s);setMsg("");}}
          style={{flex:1,background:"none",border:"none",color:screen===s?C.gr:C.mt,
            padding:"10px 0 6px",cursor:"pointer",fontFamily:mono,fontSize:10,
            display:"flex",flexDirection:"column",alignItems:"center",gap:2,
            borderTop:screen===s?"2px solid "+C.gr:"2px solid transparent"}}>
          <span style={{fontSize:20}}>{ic}</span><span>{lb}</span>
        </button>
      ))}
    </div>
  );

  const Hdr=({title,back})=>(
    <div style={{background:C.card,borderBottom:"2px solid #1a3a2a",padding:"12px 14px 10px",
      position:"sticky",top:0,zIndex:100,display:"flex",alignItems:"center",gap:10}}>
      {back&&<button onClick={back} style={{background:"none",border:"none",color:C.gr,fontSize:24,cursor:"pointer",padding:0,lineHeight:1,fontFamily:mono}}>‹</button>}
      <div style={{flex:1}}>
        <div style={{color:C.gr,fontWeight:700,fontSize:14,letterSpacing:1}}>◈ DAT@ SERVICES</div>
        <div style={{color:C.mt,fontSize:10}}>{title}</div>
      </div>
      {utente&&!back&&(
        <div style={{display:"flex",alignItems:"center",gap:6}}>
          {dbSt==="saving"&&<span style={{color:C.pu,fontSize:10}}>💾</span>}
          {dbSt==="ok"&&<span style={{color:C.gr,fontSize:10}}>✓</span>}
          {utente.picture&&<img src={utente.picture} alt="" style={{width:28,height:28,borderRadius:"50%",border:"1px solid "+C.gr}}/>}
        </div>
      )}
    </div>
  );

  const wrap={minHeight:"100vh",background:C.bg,color:C.tx,fontFamily:mono,fontSize:13,paddingBottom:80};

  // LOGIN
  if(screen==="login") return(
    <div style={{minHeight:"100vh",background:C.bg,color:C.tx,fontFamily:mono,
      display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24}}>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&display=swap" rel="stylesheet"/>
      <div style={{textAlign:"center",marginBottom:40}}>
        <div style={{color:C.gr,fontWeight:700,fontSize:32,letterSpacing:3,marginBottom:6}}>◈ DAT@</div>
        <div style={{color:C.gr,fontWeight:700,fontSize:18,letterSpacing:2,marginBottom:4}}>SERVICES</div>
        <div style={{color:C.mt,fontSize:11,letterSpacing:1}}>GESTIONE SCADENZE · AG. 342399</div>
      </div>
      <div style={{background:C.card,border:"1px solid "+C.bor,padding:28,width:"100%",maxWidth:360,textAlign:"center"}}>
        <div style={{color:C.tx,fontWeight:700,fontSize:14,marginBottom:8}}>Accedi con Google</div>
        <div style={{color:C.mt,fontSize:11,marginBottom:24,lineHeight:1.6}}>
          La tua rubrica, le notifiche e le fatture pagate vengono salvate automaticamente e sono sempre disponibili su tutti i dispositivi.
        </div>
        {authErr&&<div style={{background:"#1a0808",border:"1px solid "+C.rd,padding:"8px 12px",color:C.rd,fontSize:11,marginBottom:14}}>
          Errore accesso. Riprova.
        </div>}
        <button onClick={avviaLogin} style={{
          background:"#fff",color:"#1f1f1f",border:"1px solid #dadce0",
          padding:"12px 16px",cursor:"pointer",fontFamily:mono,fontSize:13,fontWeight:600,
          width:"100%",display:"flex",alignItems:"center",justifyContent:"center",gap:10}}>
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continua con Google
        </button>
        <div style={{color:C.mt,fontSize:10,marginTop:14,lineHeight:1.5}}>
          Ogni agente vede solo i propri dati.<br/>Gratis. Nessuna condivisione.
        </div>
      </div>
    </div>
  );

  // LISTA
  if(screen==="lista") return(
    <div style={wrap}>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&display=swap" rel="stylesheet"/>
      <Hdr title={(utente?.name||"")+" · al "+dataCar}/>
      {dbSt==="loading"&&<div style={{background:"#0a1428",borderBottom:"1px solid "+C.bl,padding:"6px 14px",color:C.bl,fontSize:11}}>⏳ Caricamento dal database...</div>}
      <div style={{background:"#0f1119",padding:"8px 14px",display:"flex",gap:14,flexWrap:"wrap",borderBottom:"1px solid "+C.bor}}>
        {[["CLIENTI",clienti.length,C.tx],["SCADUTE",clienti.filter(c=>c.minDays<0).length,C.rd],
          ["<=7gg",clienti.filter(c=>c.minDays>=0&&c.minDays<=7).length,C.or],
          ["FOLLOW-UP",followUp.length,C.pu],
          ["TOT €",fmtEur(clienti.reduce((s,c)=>s+c.totale,0)),C.gr]
        ].map(([l,v,col])=>(
          <div key={l}><div style={{color:C.mt,fontSize:9,letterSpacing:1}}>{l}</div><div style={{color:col,fontWeight:700,fontSize:13}}>{v}</div></div>
        ))}
      </div>
      {followUp.length>0&&(
        <div style={{background:"#180808",borderBottom:"2px solid "+C.rd,padding:"8px 14px"}}>
          <div style={{color:C.rd,fontWeight:700,fontSize:12,marginBottom:4}}>⚠️ {followUp.length} da RISOLLECITARE</div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            {followUp.map(c=>(
              <button key={c.clienteId} onClick={()=>{setSelId(c.clienteId);setMsg("");setScreen("dettaglio");}}
                style={{background:"#2a0808",border:"1px solid "+C.rd,color:C.rd,padding:"4px 8px",cursor:"pointer",fontFamily:mono,fontSize:11}}>
                {c.nome.substring(0,22)}
              </button>
            ))}
          </div>
        </div>
      )}
      <div style={{padding:"10px 12px",background:C.card,borderBottom:"1px solid "+C.bor,position:"sticky",top:"66px",zIndex:90}}>
        <Inp value={search} onChange={setSearch} placeholder="🔍 Cerca cliente..." style={{marginBottom:8}}/>
        <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
          {[["tutte","Tutti"],["scadute","⚠️ Scad."],["imm","🔔 <=7gg"],["dacont","📬 Da cont."],["fu","🔁 Follow-up"]].map(([m,l])=>(
            <button key={m} onClick={()=>setFiltro(m)} style={{padding:"6px 10px",fontSize:11,cursor:"pointer",fontFamily:mono,
              background:filtro===m?"#1a3a2a":C.bg,color:filtro===m?C.gr:C.mt,border:"1px solid "+(filtro===m?C.gr:C.bor),WebkitTapHighlightColor:"transparent"}}>
              {l}
            </button>
          ))}
        </div>
      </div>
      {filtered.map(c=>{
        const col=urgCol(c.minDays),nota=notifiche[c.clienteId],isFU=followUp.some(f=>f.clienteId===c.clienteId);
        return(
          <div key={c.clienteId} onClick={()=>{setSelId(c.clienteId);setMsg("");setScreen("dettaglio");}}
            style={{padding:"14px",borderBottom:"1px solid #0f1118",borderLeft:"4px solid "+col,
              cursor:"pointer",background:isFU?"#180808":"transparent",WebkitTapHighlightColor:"transparent"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
              <div style={{color:C.tx,fontWeight:700,fontSize:14,flex:1,marginRight:8,lineHeight:1.3}}>{c.nome}</div>
              <div style={{color:col,fontWeight:700,fontSize:13,whiteSpace:"nowrap"}}>{urgLab(c.minDays)}</div>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{color:C.mt,fontSize:11}}>
                {c.fatture.length} fatt. {rubrica[c.clienteId]?.tel?<span style={{color:C.gr}}>📱</span>:<span style={{color:"#374151"}}>📵</span>}
                {nota&&<span style={{color:C.pu,marginLeft:6}}>✉ {nota.data}</span>}
                {isFU&&<span style={{color:C.rd,fontWeight:700,marginLeft:4}}>⚠️</span>}
              </div>
              <div style={{color:C.tx,fontWeight:700,fontSize:15}}>€ {fmtEur(c.totale)}</div>
            </div>
          </div>
        );
      })}
      <Nav/>
    </div>
  );

  // DETTAGLIO
  if(screen==="dettaglio"&&sel){
    const rb=rubrica[sel.clienteId],hasTel=!!(rb?.tel);
    const nota=notifiche[sel.clienteId],isFU=followUp.some(f=>f.clienteId===sel.clienteId);
    return(
      <div style={wrap}>
        <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&display=swap" rel="stylesheet"/>
        <Hdr title={sel.nome} back={()=>{setScreen("lista");setMsg("");}}/>
        <div style={{padding:14}}>
          <div style={{background:C.card,border:"1px solid "+C.bor,padding:14,marginBottom:14}}>
            <div style={{color:C.gr,fontWeight:700,fontSize:15,marginBottom:4}}>{sel.nome}</div>
            <div style={{color:C.mt,fontSize:12,marginBottom:6}}>Cod. {sel.clienteId} · Fido € {sel.fido.toLocaleString("it-IT")}</div>
            <div style={{fontSize:13,marginBottom:6}}>
              {hasTel?<span style={{color:C.gr}}>📱 {rb.tel}</span>
                :<span style={{color:C.or}}>📵 Nessun numero — <span style={{textDecoration:"underline",cursor:"pointer"}} onClick={()=>setScreen("rubrica")}>aggiungi in Rubrica</span></span>}
            </div>
            {nota&&<div style={{padding:"6px 8px",background:"#120a20",border:"1px solid "+C.pu,fontSize:11,color:C.pu,marginBottom:6}}>
              ✉ Contattato il {nota.data} per {nota.docs.length} fatture{isFU&&<span style={{color:C.rd,fontWeight:700}}> — ⚠️ NON PAGATO</span>}
            </div>}
            <div style={{color:C.gr,fontWeight:700,fontSize:20,marginTop:6}}>Totale: € {fmtEur(sel.totale)}</div>
          </div>
          <div style={{color:C.mt,fontSize:11,letterSpacing:1,marginBottom:8}}>FATTURE APERTE</div>
          {sel.fatture.map(f=>{
            const d=daysUntil(f.scadenza),col=urgCol(d);
            return(
              <div key={f.doc} style={{background:C.card,border:"1px solid "+C.bor,borderLeft:"4px solid "+col,padding:"12px",marginBottom:8}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <span style={{color:C.bl,fontSize:13,fontWeight:600}}>{f.doc}</span>
                  <span style={{color:col,fontWeight:700,fontSize:13}}>{urgLab(d)}</span>
                </div>
                <div style={{color:C.mt,fontSize:11,marginBottom:6}}>Emessa: {f.dataDoc} · Scade: <span style={{color:col,fontWeight:600}}>{f.scadenza}</span></div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span style={{color:C.tx,fontWeight:700,fontSize:16}}>€ {fmtEur(f.importo)}</span>
                  <button onClick={()=>handlePaga(f.doc)} style={{background:"#0a1a0a",border:"1px solid "+C.gr,color:C.gr,padding:"8px 12px",cursor:"pointer",fontFamily:mono,fontSize:12,fontWeight:600}}>✓ PAGATA</button>
                </div>
              </div>
            );
          })}
          <div style={{display:"flex",flexDirection:"column",gap:10,margin:"16px 0"}}>
            <Btn onClick={()=>generaMsg(sel)} bg="#0a2a1a" col={C.gr} bor={C.gr} full>📝 GENERA MESSAGGIO WHATSAPP</Btn>
            <Btn onClick={()=>handleCont(sel)} bg="#1a0a2a" col={C.pu} bor={C.pu} full>✉ SEGNA CONTATTATO</Btn>
          </div>
          {msg&&(
            <div style={{background:"#050f0a",border:"1px solid "+C.gr,padding:14,marginBottom:16}}>
              <div style={{color:C.gr,fontWeight:700,fontSize:13,marginBottom:8}}>💬 MESSAGGIO PRONTO</div>
              {!hasTel&&<div style={{background:"#1a0e00",border:"1px solid "+C.or,padding:"8px",color:C.or,fontSize:11,marginBottom:10}}>⚠️ Numero mancante</div>}
              <pre style={{whiteSpace:"pre-wrap",color:"#bbf7d0",fontSize:12,lineHeight:1.7,margin:"0 0 14px",fontFamily:mono}}>{msg}</pre>
              <div style={{display:"flex",flexDirection:"column",gap:10}}>
                <Btn onClick={()=>apriWA(sel)} bg="#128C7E" col="#fff" bor="#075E54" full>📱 {hasTel?"APRI WHATSAPP ("+rb.tel+")":"APRI WHATSAPP"}</Btn>
                <Btn onClick={()=>navigator.clipboard.writeText(msg).then(()=>{setCopied(true);setTimeout(()=>setCopied(false),2000);})} bg={C.bg} col={C.bl} bor={C.bl} full>
                  {copied?"✅ COPIATO!":"📋 COPIA TESTO"}
                </Btn>
              </div>
            </div>
          )}
          <Btn onClick={()=>{setScreen("lista");setMsg("");}} bg={C.card} col={C.mt} bor={C.bor} full>‹ TORNA ALLA LISTA</Btn>
        </div>
        <Nav/>
      </div>
    );
  }

  // CARICA PDF
  if(screen==="carica") return(
    <div style={wrap}>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&display=swap" rel="stylesheet"/>
      <Hdr title={"Dati al "+dataCar}/>
      <div style={{padding:16}}>
        <div style={{color:C.gr,fontWeight:700,fontSize:15,marginBottom:4}}>📂 AGGIORNA SCADENZE</div>
        <div style={{color:C.mt,fontSize:11,marginBottom:16,lineHeight:1.6}}>Carica il nuovo PDF DCA03. I dati precedenti vengono sostituiti.</div>
        <div style={{background:C.card,border:"1px solid "+C.bor,padding:16,marginBottom:12}}>
          <div style={{color:C.tx,fontWeight:700,fontSize:13,marginBottom:4}}>METODO 1 — Carica PDF direttamente</div>
          <div style={{color:C.mt,fontSize:11,marginBottom:10,lineHeight:1.6}}>
            Seleziona il file PDF dal telefono. Viene letto automaticamente.
          </div>
          <PdfUploader
            onTestoEstratto={(testo) => setTestoPdf(testo)}
            onImporta={parsaTesto}
          />
        </div>
        <div style={{background:C.card,border:"1px solid "+C.bor,padding:16,marginBottom:12}}>
          <div style={{color:C.tx,fontWeight:700,fontSize:13,marginBottom:4}}>METODO 2 — Incolla testo (consigliato)</div>
          <div style={{color:C.mt,fontSize:11,marginBottom:10,lineHeight:1.6}}>Apri PDF → Seleziona tutto → Copia → Incolla qui</div>
          <Inp value={testoPdf} onChange={setTestoPdf} placeholder="Incolla qui il testo del PDF DCA03..." multi style={{marginBottom:10}}/>
          <Btn onClick={parsaTesto} bg="#0a1a2a" col={C.bl} bor={C.bl} full>⚡ IMPORTA</Btn>
        </div>
        {carSt!=="idle"&&(
          <div style={{padding:"12px 14px",marginBottom:12,fontSize:12,lineHeight:1.6,
            background:carSt==="ok"?"#0a2a1a":carSt==="err"?"#2a0808":"#0a1428",
            border:"1px solid "+(carSt==="ok"?C.gr:carSt==="err"?C.rd:C.bl),
            color:carSt==="ok"?C.gr:carSt==="err"?C.rd:C.bl}}>
            {carInfo}
            {carSt==="ok"&&<div style={{marginTop:10}}><Btn onClick={()=>{setScreen("lista");setCarSt("idle");}} bg="#0a2a1a" col={C.gr} bor={C.gr} full>📋 VAI ALLE SCADENZE</Btn></div>}
          </div>
        )}
        <div style={{background:"#0a0c14",border:"1px solid "+C.bor,padding:12,fontSize:11,color:C.mt}}>
          <div style={{color:C.tx,fontWeight:600,marginBottom:4}}>STATO:</div>
          <div>👤 <span style={{color:C.gr}}>{utente?.email}</span></div>
          <div>📅 Dati al: <span style={{color:C.gr}}>{dataCar}</span></div>
          <div>👥 Clienti: <span style={{color:C.tx}}>{clienti.length}</span></div>
          <div>💰 Totale: <span style={{color:C.gr}}>€ {fmtEur(clienti.reduce((s,c)=>s+c.totale,0))}</span></div>
        </div>
      </div>
      <Nav/>
    </div>
  );

  // RUBRICA
  if(screen==="rubrica") return(
    <div style={wrap}>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&display=swap" rel="stylesheet"/>
      <Hdr title="Rubrica · salvata su Google Sheets"/>
      <div style={{padding:14}}>
        <div style={{color:C.gr,fontWeight:700,fontSize:14,marginBottom:4}}>📱 RUBRICA</div>
        <div style={{color:C.mt,fontSize:11,marginBottom:14,lineHeight:1.5}}>
          I numeri vengono salvati su Google Sheets e sono disponibili su tutti i tuoi dispositivi.
        </div>
        {clienti.map(c=>{
          const rb=rubrica[c.clienteId],isEdit=editId===c.clienteId,col=urgCol(c.minDays);
          return(
            <div key={c.clienteId} style={{background:C.card,border:"1px solid "+(isEdit?C.gr:C.bor),borderLeft:"4px solid "+col,padding:"12px",marginBottom:8}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
                <div style={{flex:1,marginRight:8}}>
                  <div style={{color:C.tx,fontWeight:600,fontSize:13,lineHeight:1.3}}>{c.nome}</div>
                  <div style={{color:C.mt,fontSize:10,marginTop:2}}>{c.clienteId} · <span style={{color:col}}>{urgLab(c.minDays)}</span> · € {fmtEur(c.totale)}</div>
                </div>
                {!isEdit&&<button onClick={()=>{setEditId(c.clienteId);setEditTel(rb?.tel||"");setEditNome(rb?.nome||"");}}
                  style={{background:C.bg,border:"1px solid "+C.bl,color:C.bl,padding:"8px 12px",cursor:"pointer",fontFamily:mono,fontSize:12,fontWeight:600}}>
                  {rb?.tel?"✏️":"➕"}
                </button>}
              </div>
              {!isEdit&&(rb?.tel
                ?<div style={{color:C.gr,fontSize:13}}>📱 {rb.tel}{rb.nome&&rb.nome!==c.nome&&<span style={{color:C.mt,fontSize:11}}> ({rb.nome})</span>}</div>
                :<div style={{color:"#374151",fontSize:12}}>📵 Nessun numero</div>
              )}
              {isEdit&&(
                <div style={{marginTop:8}}>
                  <div style={{color:C.mt,fontSize:10,marginBottom:4}}>NUMERO (es. 3471234567)</div>
                  <Inp value={editTel} onChange={setEditTel} placeholder="3471234567" style={{marginBottom:10,border:"1px solid "+C.gr,fontSize:15,letterSpacing:1}}/>
                  <div style={{color:C.mt,fontSize:10,marginBottom:4}}>NOME PER IL SALUTO (opzionale)</div>
                  <Inp value={editNome} onChange={setEditNome} placeholder={c.nome} style={{marginBottom:12}}/>
                  <div style={{display:"flex",gap:8}}>
                    <Btn onClick={()=>handleSalvaRub(c.clienteId)} bg="#0a2a1a" col={C.gr} bor={C.gr} style={{flex:1}}>💾 SALVA</Btn>
                    <Btn onClick={()=>setEditId(null)} bg={C.bg} col={C.mt} bor={C.bor} style={{padding:"11px 18px"}}>✕</Btn>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <Nav/>
    </div>
  );

  return null;
}
