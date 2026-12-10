const DESKTOP_PATH =
  "M1250 290C1225.0 292.0 1141.7 296.7 1100 302C1058.3 307.3 1028.3 313.7 1000 322C971.7 330.3 952.5 340.3 930 352C907.5 363.7 884.2 377.3 865 392C845.8 406.7 828.3 425.0 815 440C801.7 455.0 791.2 469.5 785 482C778.8 494.5 776.3 505.7 778 515C779.7 524.3 787.7 533.8 795 538C802.3 542.2 814.2 543.3 822 540C829.8 536.7 838.7 528.0 842 518C845.3 508.0 846.5 492.2 842 480C837.5 467.8 827.0 455.3 815 445C803.0 434.7 789.2 425.7 770 418C750.8 410.3 728.3 401.0 700 399C671.7 397.0 636.7 400.5 600 406C563.3 411.5 513.3 423.0 480 432C446.7 441.0 421.7 450.0 400 460C378.3 470.0 364.5 479.5 350 492C335.5 504.5 321.3 520.3 313 535C304.7 549.7 299.2 565.0 300 580C300.8 595.0 301.3 611.7 318 625C334.7 638.3 371.3 649.2 400 660C428.7 670.8 470.8 679.2 490 690C509.2 700.8 508.3 710.8 515 725C521.7 739.2 525.8 757.5 530 775C534.2 792.5 536.3 813.8 540 830C543.7 846.2 546.7 859.5 552 872C557.3 884.5 563.2 895.0 572 905C580.8 915.0 591.2 923.7 605 932C618.8 940.3 630.8 949.8 655 955C679.2 960.2 717.5 960.8 750 963C782.5 965.2 823.3 966.0 850 968C876.7 970.0 891.7 970.5 910 975C928.3 979.5 945.8 986.2 960 995C974.2 1003.8 985.8 1015.8 995 1028C1004.2 1040.2 1010.5 1055.2 1015 1068C1019.5 1080.8 1022.0 1092.2 1022 1105C1022.0 1117.8 1019.0 1132.2 1015 1145C1011.0 1157.8 1006.8 1169.8 998 1182C989.2 1194.2 975.0 1208.0 962 1218C949.0 1228.0 938.7 1235.3 920 1242C901.3 1248.7 873.3 1252.5 850 1258C826.7 1263.5 805.0 1268.8 780 1275C755.0 1281.2 725.8 1290.5 700 1295C674.2 1299.5 648.3 1302.5 625 1302C601.7 1301.5 580.8 1297.7 560 1292C539.2 1286.3 520.0 1276.2 500 1268C480.0 1259.8 457.5 1248.3 440 1243C422.5 1237.7 408.0 1234.8 395 1236C382.0 1237.2 371.5 1243.0 362 1250C352.5 1257.0 344.0 1267.2 338 1278C332.0 1288.8 327.2 1303.0 326 1315C324.8 1327.0 327.3 1339.2 331 1350C334.7 1360.8 333.2 1368.0 348 1380C362.8 1392.0 395.5 1411.5 420 1422C444.5 1432.5 470.8 1437.5 495 1443C519.2 1448.5 540.8 1449.5 565 1455C589.2 1460.5 617.5 1467.5 640 1476C662.5 1484.5 684.2 1494.5 700 1506C715.8 1517.5 727.0 1531.0 735 1545C743.0 1559.0 746.8 1575.8 748 1590C749.2 1604.2 746.3 1618.7 742 1630C737.7 1641.3 731.5 1650.3 722 1658C712.5 1665.7 702.0 1671.3 685 1676C668.0 1680.7 644.2 1683.7 620 1686C595.8 1688.3 571.7 1690.7 540 1690C508.3 1689.3 470.0 1686.7 430 1682C390.0 1677.3 346.7 1670.2 300 1662C253.3 1653.8 200.0 1642.2 150 1633C100.0 1623.8 33.3 1612.7 0 1607C-33.3 1601.3 -41.7 1600.3 -50 1599";

export const STEPS = [
  {
    id: "share-requirement",
    title: ["Share Your", "Requirement"],
    text: "Tell Us Your Product Type, Preferred Formulation, Quantity, Packaging And Target Market.",
  },
  {
    id: "discussion-sampling",
    title: ["Product", "Discussion &", "Sampling"],
    text: "Review Product Options, Discuss Customisation And Evaluate Samples As Applicable To Your Brief.",
  },
  {
    id: "confirm-formula",
    title: ["Confirm Formula", "& Packaging"],
    text: "Review Product Options, Discuss Customisation And Evaluate Samples As Applicable To Your Brief.",
  },
  {
    id: "production-planning",
    title: ["Production", "Planning"],
    text: "Confirm Commercial Terms, Materials, Order Requirements And The Production Schedule.",
  },
  {
    id: "quality-packing",
    title: ["Quality Checks", "& Packing"],
    text: "Complete The Applicable Manufacturing Checks And Pack The Approved Product According To Its Specifications.",
  },
  {
    id: "dispatch",
    title: ["Dispatch", "Coordination"],
    text: "Coordinate The Final Order, Balance Commercial Requirements And Dispatch Arrangements.",
  },
];

// Coordinates follow the 1210 x 2000 reference artboard.
export const DESKTOP_LAYOUT = {
  w: 1210,
  h: 2000,
  pinned: true,
  path: DESKTOP_PATH,
  stroke: 22,
  head: { y: 84, title: 27, sub: 20 },
  label: 21,
  cardText: 13.5,
  cta: { y: 1876 },
  steps: [
    { icon: [925, 335, 66], label: [752, 284], card: [877, 391, 205, 90] },
    { icon: [330, 515, 84], label: [148, 465], card: [305, 595, 205, 90] },
    { icon: [593, 903, 68], label: [330, 876], card: [648, 937, 205, 90] },
    { icon: [1018, 1100, 78], label: [840, 1060], card: [926, 1181, 205, 90] },
    { icon: [345, 1272, 82], label: [127, 1204], card: [289, 1377, 205, 90] },
    { icon: [745, 1610, 80], label: [554, 1577], card: [642, 1679, 205, 90] },
  ],
};

const M_TOP = 170;
const M_GAP = 360;
const mobileStep = (i) => {
  const right = i % 2 === 0;
  const y = M_TOP + i * M_GAP;
  return {
    icon: [right ? 296 : 94, y, 72],
    label: [right ? 24 : 150, y - 34],
    card: [62, y + 64, 266, 104],
  };
};
const mobileSteps = STEPS.map((_, i) => mobileStep(i));

const buildMobilePath = () => {
  const pts = mobileSteps.map((s) => [s.icon[0], s.icon[1]]);
  let d = `M420 ${pts[0][1] - 90}C340 ${pts[0][1] - 90} ${pts[0][0]} ${pts[0][1] - 70} ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    d += `C${x1} ${y1 + 190} ${x2} ${y2 - 190} ${x2} ${y2}`;
  }
  const [lx, ly] = pts[pts.length - 1];
  d += `C${lx} ${ly + 150} 120 ${ly + 190} -30 ${ly + 200}`;
  return d;
};

export const MOBILE_LAYOUT = {
  w: 390,
  h: M_TOP + (STEPS.length - 1) * M_GAP + 300,
  pinned: false,
  path: buildMobilePath(),
  stroke: 14,
  head: { y: 40, title: 22, sub: 15 },
  label: 19,
  cardText: 14,
  cta: { y: M_TOP + (STEPS.length - 1) * M_GAP + 205 },
  steps: mobileSteps,
};
