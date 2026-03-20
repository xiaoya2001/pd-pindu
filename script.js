// 拼豆标准色板 (简化版常用色)
const BEAD_PALETTE = [
    { name: "黑色", r: 0, g: 0, b: 0 },
    { name: "白色", r: 255, g: 255, b: 255 },
    { name: "灰色", r: 128, g: 128, b: 128 },
    { name: "红色", r: 255, g: 0, b: 0 },
    { name: "粉色", r: 255, g: 192, b: 203 },
    { name: "橙色", r: 255, g: 165, b: 0 },
    { name: "黄色", r: 255, g: 255, b: 0 },
    { name: "绿色", r: 0, g: 128, b: 0 },
    { name: "浅绿", r: 144, g: 238, b: 144 },
    { name: "蓝色", r: 0, g: 0, b: 255 },
    { name: "浅蓝", r: 173, g: 216, b: 230 },
    { name: "紫色", r: 128, g: 0, b: 128 },
    { name: "棕色", r: 165, g: 42, b: 42 },
    { name: "肤色", r: 255, g: 224, b: 189 },
    { name: "深蓝", r: 0, g: 0, b: 139 },
    { name: "深绿", r: 0, g: 100, b: 0 },
    { name: "金色", r: 255, g: 215, b: 0 },
    { name: "银色", r: 192, g: 192, b: 192 }
];

const COLOR_CODE_DATA = [
    {r:250,g:245,b:205,MARD:"A1",COCO:"E2","漫漫":"E2","盼盼":"65","咪小窝":"77",ID:"1"},
    {r:252,g:254,b:214,MARD:"A2",COCO:"E1","漫漫":"B1","盼盼":"2","咪小窝":"2",ID:"2"},
    {r:252,g:255,b:146,MARD:"A3",COCO:"E5","漫漫":"B2","盼盼":"28","咪小窝":"28",ID:"3"},
    {r:247,g:236,b:92,MARD:"A4",COCO:"E7","漫漫":"B3","盼盼":"3","咪小窝":"3",ID:"4"},
    {r:255,g:228,b:75,MARD:"A5",COCO:"D3","漫漫":"B4","盼盼":"74","咪小窝":"79",ID:"5"},
    {r:253,g:169,b:81,MARD:"A6",COCO:"D5","漫漫":"B5","盼盼":"29","咪小窝":"29",ID:"6"},
    {r:250,g:140,b:79,MARD:"A7",COCO:"D8","漫漫":"B6","盼盼":"4","咪小窝":"4",ID:"7"},
    {r:249,g:224,b:69,MARD:"A8",COCO:"E8","漫漫":"B10","盼盼":"88","咪小窝":"98",ID:"8"},
    {r:249,g:156,b:95,MARD:"A9",COCO:"D6","漫漫":"B11","盼盼":"90","咪小窝":"97",ID:"9"},
    {r:244,g:126,b:54,MARD:"A10",COCO:"D7","漫漫":"B12","盼盼":"89","咪小窝":"96",ID:"10"},
    {r:254,g:219,b:153,MARD:"A11",COCO:"D1","漫漫":"E11","盼盼":"100","咪小窝":"109",ID:"11"},
    {r:253,g:162,b:118,MARD:"A12",COCO:"K9","漫漫":"A18","盼盼":"99","咪小窝":"110",ID:"12"},
    {r:254,g:198,b:103,MARD:"A13",COCO:"D4","漫漫":"B13","盼盼":"131","咪小窝":"116",ID:"13"},
    {r:248,g:88,b:66,MARD:"A14",COCO:"C5","漫漫":"B14","盼盼":"138","咪小窝":"135",ID:"14"},
    {r:251,g:246,b:94,MARD:"A15",COCO:"E4","漫漫":"B15","盼盼":"150","咪小窝":"150",ID:"15"},
    {r:254,g:255,b:151,MARD:"A16",COCO:"E3","漫漫":"IC4","盼盼":"216","咪小窝":"216",ID:"16"},
    {r:253,g:225,b:115,MARD:"A17",COCO:"E6","漫漫":"IC9","盼盼":"213","咪小窝":"213",ID:"17"},
    {r:252,g:191,b:128,MARD:"A18",COCO:"D2","漫漫":"IC14","盼盼":"223","咪小窝":"208",ID:"18"},
    {r:253,g:126,b:119,MARD:"A19",COCO:"K10","漫漫":"IC15","盼盼":"218","咪小窝":"218",ID:"19"},
    {r:249,g:214,b:110,MARD:"A20",COCO:"E9","漫漫":"Q6","盼盼":"242","咪小窝":"242",ID:"20"},
    {r:250,g:227,b:147,MARD:"A21",COCO:"E10","漫漫":"R7","盼盼":"276","咪小窝":"261",ID:"21"},
    {r:237,g:248,b:120,MARD:"A22",COCO:"Ell","漫漫":"R6","盼盼":"270","咪小窝":"255",ID:"22"},
    {r:225,g:201,b:189,MARD:"A23",COCO:"E12","漫漫":"R8","盼盼":"274","咪小窝":"259",ID:"23"},
    {r:243,g:246,b:169,MARD:"A24",COCO:"E13","漫漫":"G3","盼盼":"288","咪小窝":"273",ID:"24"},
    {r:255,g:215,b:133,MARD:"A25",COCO:"E14","漫漫":"G4","盼盼":"289","咪小窝":"274",ID:"25"},
    {r:254,g:200,b:50,MARD:"A26",COCO:"E15","漫漫":"G5","盼盼":"290","咪小窝":"275",ID:"26"},
    {r:223,g:241,b:57,MARD:"B1",COCO:"F5","漫漫":"C1","盼盼":"48","咪小窝":"48",ID:"27"},
    {r:100,g:243,b:67,MARD:"B2",COCO:"F8","漫漫":"C2","盼盼":"33","咪小窝":"33",ID:"28"},
    {r:159,g:246,b:133,MARD:"B3",COCO:"F4","漫漫":"C7","盼盼":"26","咪小窝":"26",ID:"29"},
    {r:95,g:223,b:52,MARD:"B4",COCO:"F9","漫漫":"C3","盼盼":"66","咪小窝":"78",ID:"30"},
    {r:57,g:225,b:88,MARD:"B5",COCO:"F10","漫漫":"C4","盼盼":"39","咪小窝":"39",ID:"31"},
    {r:100,g:224,b:164,MARD:"B6",COCO:"G4","漫漫":"C9","盼盼":"11","咪小窝":"11",ID:"32"},
    {r:63,g:174,b:124,MARD:"B7",COCO:"G5","漫漫":"C10","盼盼":"44","咪小窝":"44",ID:"33"},
    {r:29,g:158,b:84,MARD:"B8",COCO:"F11","漫漫":"C5","盼盼":"10","咪小窝":"10",ID:"34"},
    {r:42,g:80,b:55,MARD:"B9",COCO:"F16","漫漫":"C6","盼盼":"79","咪小窝":"84",ID:"35"},
    {r:154,g:209,b:186,MARD:"B10",COCO:"G3","漫漫":"C11","盼盼":"96","咪小窝":"100",ID:"36"},
    {r:98,g:112,b:50,MARD:"B11",COCO:"F14","漫漫":"C12","盼盼":"97","咪小窝":"99",ID:"37"},
    {r:26,g:110,b:61,MARD:"B12",COCO:"F12","漫漫":"C13","盼盼":"106","咪小窝":"111",ID:"38"},
    {r:200,g:232,b:125,MARD:"B13",COCO:"F2","漫漫":"C14","盼盼":"128","咪小窝":"119",ID:"39"},
    {r:172,g:232,b:76,MARD:"B14",COCO:"F6","漫漫":"C15","盼盼":"129","咪小窝":"117",ID:"40"},
    {r:48,g:83,b:53,MARD:"B15",COCO:"F15","漫漫":"C16","盼盼":"130","咪小窝":"122",ID:"41"},
    {r:192,g:237,b:156,MARD:"B16",COCO:"F3","漫漫":"C17","盼盼":"141","咪小窝":"133",ID:"42"},
    {r:158,g:179,b:62,MARD:"B17",COCO:"F13","漫漫":"C18","盼盼":"142","咪小窝":"141",ID:"43"},
    {r:230,g:237,b:79,MARD:"B18",COCO:"F7","漫漫":"C19","盼盼":"147","咪小窝":"147",ID:"44"},
    {r:38,g:183,b:142,MARD:"B19",COCO:"G6","漫漫":"DH15","盼盼":"191","咪小窝":"174",ID:"45"},
    {r:202,g:237,b:207,MARD:"B20",COCO:"G2","漫漫":"DH10","盼盼":"192","咪小窝":"175",ID:"46"},
    {r:23,g:98,b:104,MARD:"B21",COCO:"G7","漫漫":"DH2","盼盼":"207","咪小窝":"194",ID:"47"},
    {r:10,g:66,b:65,MARD:"B22",COCO:"G8","漫漫":"DH7","盼盼":"206","咪小窝":"193",ID:"48"},
    {r:52,g:59,b:26,MARD:"B23",COCO:"F17","漫漫":"DH12","盼盼":"205","咪小窝":"192",ID:"49"},
    {r:232,g:250,b:166,MARD:"B24",COCO:"F1","漫漫":"IC5","盼盼":"222","咪小窝":"207",ID:"50"},
    {r:78,g:132,b:109,MARD:"B25",COCO:"F18","漫漫":"Q13","盼盼":"240","咪小窝":"240",ID:"51"},
    {r:144,g:124,b:53,MARD:"B26",COCO:"F19","漫漫":"Q7","盼盼":"248","咪小窝":"248",ID:"52"},
    {r:208,g:224,b:175,MARD:"B27",COCO:"F20","漫漫":"R10","盼盼":"262","咪小窝":"262",ID:"53"},
    {r:158,g:229,b:187,MARD:"B28",COCO:"F21","漫漫":"R11","盼盼":"269","咪小窝":"254",ID:"54"},
    {r:198,g:223,b:95,MARD:"B29",COCO:"F22","漫漫":"R9","盼盼":"268","咪小窝":"253",ID:"55"},
    {r:227,g:251,b:177,MARD:"B30",COCO:"F23","漫漫":"G6","盼盼":"285","咪小窝":"270",ID:"56"},
    {r:178,g:230,b:148,MARD:"B31",COCO:"F24","漫漫":"G7","盼盼":"286","咪小窝":"271",ID:"57"},
    {r:146,g:173,b:96,MARD:"B32",COCO:"F25","漫漫":"G12","盼盼":"287","咪小窝":"272",ID:"58"},
    {r:255,g:254,b:228,MARD:"C1",COCO:"G1","漫漫":"C8","盼盼":"64","咪小窝":"76",ID:"59"},
    {r:171,g:248,b:254,MARD:"C2",COCO:"H3","漫漫":"D1","盼盼":"30","咪小窝":"30",ID:"60"},
    {r:158,g:224,b:248,MARD:"C3",COCO:"H4","漫漫":"D2","盼盼":"63","咪小窝":"75",ID:"61"},
    {r:68,g:205,b:251,MARD:"C4",COCO:"H5","漫漫":"D3","盼盼":"77","咪小窝":"82",ID:"62"},
    {r:6,g:171,b:227,MARD:"C5",COCO:"H7","漫漫":"D7","盼盼":"34","咪小窝":"34",ID:"63"},
    {r:84,g:167,b:233,MARD:"C6",COCO:"H8","漫漫":"D4","盼盼":"25","咪小窝":"25",ID:"64"},
    {r:57,g:119,b:204,MARD:"C7",COCO:"H13","漫漫":"D8","盼盼":"9","咪小窝":"9",ID:"65"},
    {r:15,g:82,b:189,MARD:"C8",COCO:"H14","漫漫":"D9","盼盼":"52","咪小窝":"71",ID:"66"},
    {r:51,g:73,b:195,MARD:"C9",COCO:"H16","漫漫":"N5","盼盼":"42","咪小窝":"42",ID:"67"},
    {r:61,g:187,b:227,MARD:"C10",COCO:"H9","漫漫":"D25","盼盼":"121","咪小窝":"130",ID:"68"},
    {r:42,g:222,b:211,MARD:"C11",COCO:"H10","漫漫":"D28","盼盼":"122","咪小窝":"113",ID:"69"},
    {r:30,g:51,b:78,MARD:"C12",COCO:"H23","漫漫":"D26","盼盼":"120","咪小窝":"120",ID:"70"},
    {r:205,g:231,b:254,MARD:"C13",COCO:"H1","漫漫":"D30","盼盼":"140","咪小窝":"142",ID:"71"},
    {r:214,g:253,b:252,MARD:"C14",COCO:"H2","漫漫":"D29","盼盼":"139","咪小窝":"136",ID:"72"},
    {r:33,g:197,b:196,MARD:"C15",COCO:"H11","漫漫":"D31","盼盼":"143","咪小窝":"132",ID:"73"},
    {r:24,g:88,b:162,MARD:"C16",COCO:"H18","漫漫":"D32","盼盼":"149","咪小窝":"149",ID:"74"},
    {r:2,g:209,b:243,MARD:"C17",COCO:"H19","漫漫":"D36","盼盼":"163","咪小窝":"156",ID:"75"},
    {r:33,g:50,b:68,MARD:"C18",COCO:"H24","漫漫":"DH6","盼盼":"196","咪小窝":"196",ID:"76"},
    {r:24,g:134,b:144,MARD:"C19",COCO:"H12","漫漫":"DH9","盼盼":"202","咪小窝":"202",ID:"77"},
    {r:26,g:112,b:169,MARD:"C20",COCO:"H17","漫漫":"DH14","盼盼":"197","咪小窝":"197",ID:"78"},
    {r:190,g:221,b:252,MARD:"C21",COCO:"H6","漫漫":"IC3","盼盼":"212","咪小窝":"212",ID:"79"},
    {r:107,g:177,b:187,MARD:"C22",COCO:"H25","漫漫":"Q11","盼盼":"239","咪小窝":"239",ID:"80"},
    {r:200,g:226,b:249,MARD:"C23",COCO:"H26","漫漫":"R13","盼盼":"263","咪小窝":"263",ID:"81"},
    {r:126,g:197,b:249,MARD:"C24",COCO:"H27","漫漫":"R14","盼盼":"267","咪小窝":"252",ID:"82"},
    {r:169,g:232,b:224,MARD:"C25",COCO:"H28","漫漫":"R12","盼盼":"271","咪小窝":"256",ID:"83"},
    {r:66,g:173,b:209,MARD:"C26",COCO:"H29","漫漫":"R15","盼盼":"265","咪小窝":"250",ID:"84"},
    {r:208,g:222,b:239,MARD:"C27",COCO:"H30","漫漫":"G13","盼盼":"279","咪小窝":"264",ID:"85"},
    {r:189,g:206,b:237,MARD:"C28",COCO:"H31","漫漫":"G14","盼盼":"280","咪小窝":"265",ID:"86"},
    {r:54,g:74,b:137,MARD:"C29",COCO:"H32","漫漫":"G15","盼盼":"281","咪小窝":"266",ID:"87"},
    {r:172,g:183,b:239,MARD:"D1",COCO:"J7","漫漫":"D5","盼盼":"46","咪小窝":"46",ID:"88"},
    {r:134,g:141,b:211,MARD:"D2",COCO:"J8","漫漫":"D6","盼盼":"36","咪小窝":"36",ID:"89"},
    {r:54,g:83,b:175,MARD:"D3",COCO:"H15","漫漫":"D10","盼盼":"8","咪小窝":"8",ID:"90"},
    {r:22,g:44,b:126,MARD:"D4",COCO:"H20","漫漫":"D11","盼盼":"75","咪小窝":"80",ID:"91"},
    {r:179,g:78,b:198,MARD:"D5",COCO:"J12","漫漫":"D13","盼盼":"32","咪小窝":"32",ID:"92"},
    {r:179,g:123,b:220,MARD:"D6",COCO:"J11","漫漫":"D14","盼盼":"27","咪小窝":"27",ID:"93"},
    {r:135,g:88,b:169,MARD:"D7",COCO:"J15","漫漫":"D12","盼盼":"7","咪小窝":"7",ID:"94"},
    {r:227,g:210,b:254,MARD:"D8",COCO:"J3","漫漫":"D16","盼盼":"94","咪小窝":"89",ID:"95"},
    {r:214,g:186,b:245,MARD:"D9",COCO:"J4","漫漫":"D17","盼盼":"93","咪小窝":"90",ID:"96"},
    {r:48,g:26,b:73,MARD:"D10",COCO:"J19","漫漫":"D15","盼盼":"92","咪小窝":"91",ID:"97"},
    {r:188,g:186,b:226,MARD:"D11",COCO:"J6","漫漫":"D19","盼盼":"105","咪小窝":"104",ID:"98"},
    {r:220,g:153,b:206,MARD:"D12",COCO:"J10","漫漫":"D20","盼盼":"104","咪小窝":"105",ID:"99"},
    {r:181,g:3,b:143,MARD:"D13",COCO:"J14","漫漫":"D21","盼盼":"103","咪小窝":"106",ID:"100"},
    {r:136,g:40,b:147,MARD:"D14",COCO:"J16","漫漫":"D22","盼盼":"102","咪小窝":"107",ID:"101"},
    {r:47,g:30,b:142,MARD:"D15",COCO:"H22","漫漫":"D18","盼盼":"101","咪小窝":"108",ID:"102"},
    {r:226,g:228,b:240,MARD:"D16",COCO:"J1","漫漫":"D23","盼盼":"118","咪小窝":"126",ID:"103"},
    {r:199,g:211,b:249,MARD:"D17",COCO:"J5","漫漫":"D24","盼盼":"119","咪小窝":"128",ID:"104"},
    {r:154,g:100,b:184,MARD:"D18",COCO:"J13","漫漫":"D27","盼盼":"124","咪小窝":"125",ID:"105"},
    {r:216,g:194,b:217,MARD:"D19",COCO:"J9","漫漫":"D33","盼盼":"153","咪小窝":"153",ID:"106"},
    {r:156,g:52,b:173,MARD:"D20",COCO:"J17","漫漫":"D34","盼盼":"161","咪小窝":"155",ID:"107"},
    {r:148,g:5,b:149,MARD:"D21",COCO:"J18","漫漫":"D35","盼盼":"162","咪小窝":"158",ID:"108"},
    {r:56,g:57,b:149,MARD:"D22",COCO:"H21","漫漫":"DH1","盼盼":"198","咪小窝":"198",ID:"109"},
    {r:250,g:219,b:248,MARD:"D23",COCO:"J2","漫漫":"IC8","盼盼":"217","咪小窝":"217",ID:"110"},
    {r:118,g:138,b:225,MARD:"D24",COCO:"J20","漫漫":"Q14","盼盼":"244","咪小窝":"244",ID:"111"},
    {r:73,g:80,b:194,MARD:"D25",COCO:"J21","漫漫":"Q15","盼盼":"249","咪小窝":"234",ID:"112"},
    {r:214,g:198,b:235,MARD:"D26",COCO:"J22","漫漫":"R1","盼盼":"273","咪小窝":"258",ID:"113"},
    {r:246,g:212,b:203,MARD:"E1",COCO:"K3","漫漫":"E1","盼盼":"18","咪小窝":"18",ID:"114"},
    {r:252,g:193,b:221,MARD:"E2",COCO:"K15","漫漫":"A7","盼盼":"38","咪小窝":"38",ID:"115"},
    {r:246,g:189,b:232,MARD:"E3",COCO:"K17","漫漫":"A8","盼盼":"62","咪小窝":"74",ID:"116"},
    {r:233,g:99,b:158,MARD:"E4",COCO:"K21","漫漫":"A9","盼盼":"6","咪小窝":"6",ID:"117"},
    {r:241,g:85,b:159,MARD:"E5",COCO:"K19","漫漫":"A10","盼盼":"40","咪小窝":"40",ID:"118"},
    {r:236,g:64,b:114,MARD:"E6",COCO:"K22","漫漫":"A11","盼盼":"20","咪小窝":"20",ID:"119"},
    {r:198,g:54,b:116,MARD:"E7",COCO:"K25","漫漫":"A12","盼盼":"41","咪小窝":"41",ID:"120"},
    {r:253,g:219,b:233,MARD:"E8",COCO:"K12","漫漫":"A13","盼盼":"84","咪小窝":"103",ID:"121"},
    {r:229,g:117,b:199,MARD:"E9",COCO:"K18","漫漫":"A14","盼盼":"98","咪小窝":"95",ID:"122"},
    {r:211,g:57,b:151,MARD:"E10",COCO:"K23","漫漫":"A16","盼盼":"83","咪小窝":"94",ID:"123"},
    {r:247,g:218,b:212,MARD:"E11",COCO:"K2","漫漫":"A19","盼盼":"125","咪小窝":"131",ID:"124"},
    {r:248,g:147,b:191,MARD:"E12",COCO:"K16","漫漫":"A20","盼盼":"126","咪小窝":"112",ID:"125"},
    {r:181,g:2,b:106,MARD:"E13",COCO:"K24","漫漫":"A21","盼盼":"127","咪小窝":"124",ID:"126"},
    {r:250,g:212,b:191,MARD:"E14",COCO:"K5","漫漫":"E21","盼盼":"137","咪小窝":"140",ID:"127"},
    {r:245,g:201,b:202,MARD:"E15",COCO:"K4","漫漫":"A23","盼盼":"135","咪小窝":"139",ID:"128"},
    {r:251,g:244,b:236,MARD:"E16",COCO:"K1","漫漫":"IC2","盼盼":"221","咪小窝":"206",ID:"129"},
    {r:247,g:227,b:236,MARD:"E17",COCO:"K11","漫漫":"IC7","盼盼":"220","咪小窝":"205",ID:"130"},
    {r:251,g:203,b:219,MARD:"E18",COCO:"K13","漫漫":"IC13","盼盼":"210","咪小窝":"210",ID:"131"},
    {r:246,g:187,b:209,MARD:"E19",COCO:"K14","漫漫":"IC12","盼盼":"215","咪小窝":"215",ID:"132"},
    {r:215,g:198,b:206,MARD:"E20",COCO:"K26","漫漫":"Q1","盼盼":"241","咪小窝":"241",ID:"133"},
    {r:192,g:157,b:164,MARD:"E21",COCO:"K27","漫漫":"Q2","盼盼":"253","咪小窝":"238",ID:"134"},
    {r:181,g:139,b:159,MARD:"E22",COCO:"K28","漫漫":"Q4","盼盼":"252","咪小窝":"237",ID:"135"},
    {r:147,g:125,b:138,MARD:"E23",COCO:"K29","漫漫":"Q3","盼盼":"250","咪小窝":"235",ID:"136"},
    {r:222,g:190,b:229,MARD:"E24",COCO:"K30","漫漫":"G8","盼盼":"282","咪小窝":"267",ID:"137"},
    {r:255,g:146,b:128,MARD:"F1",COCO:"K8","漫漫":"A1","盼盼":"35","咪小窝":"35",ID:"138"},
    {r:247,g:61,b:72,MARD:"F2",COCO:"C2","漫漫":"A2","盼盼":"31","咪小窝":"31",ID:"139"},
    {r:239,g:77,b:62,MARD:"F3",COCO:"C3","漫漫":"A3","盼盼":"53","咪小窝":"72",ID:"140"},
    {r:249,g:43,b:64,MARD:"F4",COCO:"C6","漫漫":"A4","盼盼":"54","咪小窝":"73",ID:"141"},
    {r:227,g:3,b:40,MARD:"F5",COCO:"C7","漫漫":"A5","盼盼":"5","咪小窝":"5",ID:"142"},
    {r:145,g:54,b:53,MARD:"F6",COCO:"Z21","漫漫":"E9","盼盼":"16","咪小窝":"16",ID:"143"},
    {r:145,g:25,b:50,MARD:"F7",COCO:"C10","漫漫":"A6","盼盼":"47","咪小窝":"47",ID:"144"},
    {r:187,g:1,b:38,MARD:"F8",COCO:"C9","漫漫":"A17","盼盼":"81","咪小窝":"92",ID:"145"},
    {r:224,g:103,b:122,MARD:"F9",COCO:"K20","漫漫":"A15","盼盼":"82","咪小窝":"93",ID:"146"},
    {r:135,g:70,b:40,MARD:"F10",COCO:"Z20","漫漫":"E15","盼盼":"116","咪小窝":"115",ID:"147"},
    {r:111,g:50,b:29,MARD:"F11",COCO:"Z23","漫漫":"E16","盼盼":"117","咪小窝":"129",ID:"148"},
    {r:248,g:81,b:109,MARD:"F12",COCO:"C1","漫漫":"A22","盼盼":"136","咪小窝":"134",ID:"149"},
    {r:244,g:92,b:69,MARD:"F13",COCO:"C4","漫漫":"A24","盼盼":"148","咪小窝":"148",ID:"150"},
    {r:252,g:173,b:178,MARD:"F14",COCO:"K7","漫漫":"A25","盼盼":"154","咪小窝":"154",ID:"151"},
    {r:213,g:5,b:39,MARD:"F15",COCO:"C8","漫漫":"DH8","盼盼":"204","咪小窝":"191",ID:"152"},
    {r:248,g:192,b:169,MARD:"F16",COCO:"K6","漫漫":"IC10","盼盼":"211","咪小窝":"211",ID:"153"},
    {r:232,g:155,b:125,MARD:"F17",COCO:"K31","漫漫":"Q9","盼盼":"245","咪小窝":"245",ID:"154"},
    {r:208,g:126,b:74,MARD:"F18",COCO:"K32","漫漫":"Q10","盼盼":"246","咪小窝":"246",ID:"155"},
    {r:190,g:69,b:74,MARD:"F19",COCO:"K33","漫漫":"Q5","盼盼":"243","咪小窝":"243",ID:"156"},
    {r:198,g:148,b:149,MARD:"F20",COCO:"K34","漫漫":"R4","盼盼":"275","咪小窝":"260",ID:"157"},
    {r:242,g:187,b:198,MARD:"F21",COCO:"K35","漫漫":"R3","盼盼":"266","咪小窝":"251",ID:"158"},
    {r:247,g:195,b:208,MARD:"F22",COCO:"K36","漫漫":"R2","盼盼":"272","咪小窝":"257",ID:"159"},
    {r:236,g:128,b:109,MARD:"F23",COCO:"K37","漫漫":"R5","盼盼":"264","咪小窝":"249",ID:"160"},
    {r:224,g:157,b:175,MARD:"F24",COCO:"K38","漫漫":"G9","盼盼":"283","咪小窝":"268",ID:"161"},
    {r:232,g:72,b:84,MARD:"F25",COCO:"K39","漫漫":"G10","盼盼":"284","咪小窝":"269",ID:"162"},
    {r:255,g:228,b:211,MARD:"G1",COCO:"Z2","漫漫":"E3","盼盼":"76","咪小窝":"81",ID:"163"},
    {r:252,g:198,b:172,MARD:"G2",COCO:"Z5","漫漫":"E4","盼盼":"49","咪小窝":"49",ID:"164"},
    {r:241,g:196,b:165,MARD:"G3",COCO:"Z6","漫漫":"E5","盼盼":"80","咪小窝":"85",ID:"165"},
    {r:220,g:179,b:135,MARD:"G4",COCO:"Z8","漫漫":"E6","盼盼":"19","咪小窝":"19",ID:"166"},
    {r:231,g:179,b:78,MARD:"G5",COCO:"Z10","漫漫":"B7","盼盼":"43","咪小窝":"43",ID:"167"},
    {r:243,g:160,b:20,MARD:"G6",COCO:"Z11","漫漫":"B8","盼盼":"50","咪小窝":"50",ID:"168"},
    {r:152,g:80,b:58,MARD:"G7",COCO:"Z18","漫漫":"E7","盼盼":"17","咪小窝":"17",ID:"169"},
    {r:75,g:43,b:28,MARD:"G8",COCO:"Z22","漫漫":"E8","盼盼":"12","咪小窝":"12",ID:"170"},
    {r:228,g:182,b:133,MARD:"G9",COCO:"Z9","漫漫":"E10","盼盼":"91","咪小窝":"102",ID:"171"},
    {r:218,g:140,b:66,MARD:"G10",COCO:"Z15","漫漫":"B9","盼盼":"87","咪小窝":"101",ID:"172"},
    {r:218,g:200,b:152,MARD:"G11",COCO:"Z7","漫漫":"E12","盼盼":"112","咪小窝":"118",ID:"173"},
    {r:254,g:201,b:147,MARD:"G12",COCO:"Z13","漫漫":"E13","盼盼":"113","咪小窝":"127",ID:"174"},
    {r:178,g:113,b:75,MARD:"G13",COCO:"Z14","漫漫":"E17","盼盼":"115","咪小窝":"114",ID:"175"},
    {r:139,g:104,b:76,MARD:"G14",COCO:"Z17","漫漫":"E14","盼盼":"114","咪小窝":"123",ID:"176"},
    {r:246,g:248,b:227,MARD:"G15",COCO:"Z3","漫漫":"E19","盼盼":"133","咪小窝":"143",ID:"177"},
    {r:242,g:216,b:193,MARD:"G16",COCO:"Z4","漫漫":"E20","盼盼":"134","咪小窝":"138",ID:"178"},
    {r:121,g:84,b:78,MARD:"G17",COCO:"Z16","漫漫":"E22","盼盼":"144","咪小窝":"137",ID:"179"},
    {r:255,g:228,b:214,MARD:"G18",COCO:"Z1","漫漫":"DH5","盼盼":"203","咪小窝":"203",ID:"180"},
    {r:221,g:125,b:65,MARD:"G19",COCO:"Z12","漫漫":"DH3","盼盼":"208","咪小窝":"195",ID:"181"},
    {r:165,g:69,b:47,MARD:"G20",COCO:"Z19","漫漫":"DH13","盼盼":"199","咪小窝":"199",ID:"182"},
    {r:179,g:133,b:97,MARD:"G21",COCO:"Z24","漫漫":"Q8","盼盼":"247","咪小窝":"247",ID:"183"},
    {r:251,g:251,b:251,MARD:"H1",COCO:"A2","漫漫":"F1","盼盼":"15","咪小窝":"15",ID:"184"},
    {r:255,g:255,b:255,MARD:"H2",COCO:"A1","漫漫":"F2","盼盼":"1","咪小窝":"1",ID:"185"},
    {r:180,g:180,b:180,MARD:"H3",COCO:"B3","漫漫":"F3","盼盼":"13","咪小窝":"13",ID:"186"},
    {r:135,g:135,b:135,MARD:"H4",COCO:"B5","漫漫":"F4","盼盼":"78","咪小窝":"83",ID:"187"},
    {r:70,g:70,b:72,MARD:"H5",COCO:"B6","漫漫":"F5","盼盼":"45","咪小窝":"45",ID:"188"},
    {r:44,g:44,b:44,MARD:"H6",COCO:"B7","漫漫":"F6","盼盼":"51","咪小窝":"70",ID:"189"},
    {r:1,g:1,b:1,MARD:"H7",COCO:"B9","漫漫":"F7","盼盼":"14","咪小窝":"14",ID:"190"},
    {r:231,g:214,b:220,MARD:"H8",COCO:"A9","漫漫":"F8","盼盼":"85","咪小窝":"86",ID:"191"},
    {r:239,g:237,b:238,MARD:"H9",COCO:"A8","漫漫":"F10","盼盼":"95","咪小窝":"87",ID:"192"},
    {r:236,g:234,b:235,MARD:"H10",COCO:"A10","漫漫":"F9","盼盼":"86","咪小窝":"88",ID:"193"},
    {r:205,g:205,b:205,MARD:"H11",COCO:"B1","漫漫":"F11","盼盼":"123","咪小窝":"121",ID:"194"},
    {r:253,g:246,b:238,MARD:"H12",COCO:"A4","漫漫":"E18","盼盼":"132","咪小窝":"144",ID:"195"},
    {r:244,g:239,b:209,MARD:"H13",COCO:"A6","漫漫":"E23","盼盼":"145","咪小窝":"146",ID:"196"},
    {r:206,g:215,b:212,MARD:"H14",COCO:"B2","漫漫":"F12","盼盼":"146","咪小窝":"145",ID:"197"},
    {r:152,g:166,b:166,MARD:"H15",COCO:"B4","漫漫":"DH4","盼盼":"201","咪小窝":"201",ID:"198"},
    {r:27,g:18,b:19,MARD:"H16",COCO:"B8","漫漫":"DH11","盼盼":"200","咪小窝":"200",ID:"199"},
    {r:240,g:238,b:239,MARD:"H17",COCO:"A7","漫漫":"IC6","盼盼":"214","咪小窝":"214",ID:"200"},
    {r:252,g:255,b:248,MARD:"H18",COCO:"A3","漫漫":"IC1","盼盼":"219","咪小窝":"204",ID:"201"},
    {r:242,g:238,b:229,MARD:"H19",COCO:"A5","漫漫":"IC11","盼盼":"209","咪小窝":"209",ID:"202"},
    {r:150,g:160,b:159,MARD:"H20",COCO:"B10","漫漫":"Q12","盼盼":"251","咪小窝":"236",ID:"203"},
    {r:248,g:251,b:230,MARD:"H21",COCO:"A11","漫漫":"G1","盼盼":"291","咪小窝":"276",ID:"204"},
    {r:202,g:202,b:218,MARD:"H22",COCO:"A12","漫漫":"G2","盼盼":"277","咪小窝":"277",ID:"205"},
    {r:155,g:156,b:148,MARD:"H23",COCO:"B11","漫漫":"G11","盼盼":"278","咪小窝":"278",ID:"206"},
    {r:187,g:198,b:182,MARD:"M1",COCO:"Y1","漫漫":"YX11","盼盼":"168","咪小窝":"168",ID:"207"},
    {r:144,g:153,b:148,MARD:"M2",COCO:"Y2","漫漫":"YX12","盼盼":"172","咪小窝":"172",ID:"208"},
    {r:105,g:126,b:128,MARD:"M3",COCO:"Y3","漫漫":"YX2","盼盼":"166","咪小窝":"166",ID:"209"},
    {r:224,g:212,b:188,MARD:"M4",COCO:"Y4","漫漫":"YX15","盼盼":"167","咪小窝":"167",ID:"210"},
    {r:208,g:203,b:174,MARD:"M5",COCO:"Y5","漫漫":"YX6","盼盼":"174","咪小窝":"159",ID:"211"},
    {r:176,g:170,b:134,MARD:"M6",COCO:"Y6","漫漫":"YX1","盼盼":"169","咪小窝":"169",ID:"212"},
    {r:176,g:167,b:150,MARD:"M7",COCO:"Y7","漫漫":"YX13","盼盼":"171","咪小窝":"171",ID:"213"},
    {r:174,g:128,b:130,MARD:"M8",COCO:"Y8","漫漫":"YX14","盼盼":"177","咪小窝":"162",ID:"214"},
    {r:168,g:135,b:100,MARD:"M9",COCO:"Y9","漫漫":"YX10","盼盼":"170","咪小窝":"170",ID:"215"},
    {r:198,g:178,b:187,MARD:"M10",COCO:"Y10","漫漫":"YX9","盼盼":"164","咪小窝":"164",ID:"216"},
    {r:157,g:118,b:147,MARD:"M11",COCO:"Y11","漫漫":"YX4","盼盼":"176","咪小窝":"161",ID:"217"},
    {r:100,g:75,b:81,MARD:"M12",COCO:"Y12","漫漫":"YX5","盼盼":"173","咪小窝":"173",ID:"218"},
    {r:199,g:146,b:102,MARD:"M13",COCO:"Y13","漫漫":"YX8","盼盼":"175","咪小窝":"160",ID:"219"},
    {r:195,g:116,b:99,MARD:"M14",COCO:"Y14","漫漫":"YX3","盼盼":"165","咪小窝":"165",ID:"220"},
    {r:116,g:125,b:122,MARD:"M15",COCO:"Y15","漫漫":"YX7","盼盼":"178","咪小窝":"163",ID:"221"},
    {r:249,g:249,b:249,MARD:"P1",COCO:"M1","漫漫":"P1","盼盼":"71","咪小窝":"62",ID:"222"},
    {r:171,g:171,b:171,MARD:"P2",COCO:"M2","漫漫":"P2","盼盼":"55","咪小窝":"69",ID:"223"},
    {r:182,g:219,b:175,MARD:"P3",COCO:"M3","漫漫":"P4","盼盼":"73","咪小窝":"66",ID:"224"},
    {r:254,g:162,b:163,MARD:"P4",COCO:"M4","漫漫":"P5","盼盼":"72","咪小窝":"64",ID:"225"},
    {r:235,g:144,b:63,MARD:"P5",COCO:"M5","漫漫":"P3","盼盼":"56/56","咪小窝":"63",ID:"226"},
    {r:99,g:206,b:162,MARD:"P6",COCO:"M6","漫漫":"P8","盼盼":"157/70","咪小窝":"65",ID:"227"},
    {r:231,g:146,b:115,MARD:"P7",COCO:"M7","漫漫":"P6","盼盼":"159/68","咪小窝":"68",ID:"228"},
    {r:236,g:219,b:89,MARD:"P8",COCO:"M8","漫漫":"P7","盼盼":"158/67","咪小窝":"67",ID:"229"},
    {r:219,g:217,b:218,MARD:"P9",COCO:"M9","漫漫":"P13","盼盼":"195","咪小窝":"178",ID:"230"},
    {r:219,g:199,b:234,MARD:"P10",COCO:"M10","漫漫":"P18","盼盼":"187","咪小窝":"187",ID:"231"},
    {r:241,g:233,b:212,MARD:"P11",COCO:"M11","漫漫":"P9","盼盼":"185","咪小窝":"185",ID:"232"},
    {r:233,g:237,b:238,MARD:"P12",COCO:"M12","漫漫":"P12","盼盼":"190","咪小窝":"190",ID:"233"},
    {r:173,g:203,b:241,MARD:"P13",COCO:"M13","漫漫":"P17","盼盼":"193","咪小窝":"176",ID:"234"},
    {r:51,g:123,b:173,MARD:"P14",COCO:"M14","漫漫":"P22","盼盼":"183","咪小窝":"183",ID:"235"},
    {r:102,g:133,b:117,MARD:"P15",COCO:"M15","漫漫":"P23","盼盼":"184","咪小窝":"184",ID:"236"},
    {r:253,g:194,b:78,MARD:"P16",COCO:"M16","漫漫":"P14","盼盼":"182","咪小窝":"182",ID:"237"},
    {r:253,g:164,b:46,MARD:"P17",COCO:"M17","漫漫":"P19","盼盼":"179","咪小窝":"179",ID:"238"},
    {r:254,g:189,b:167,MARD:"P18",COCO:"M18","漫漫":"P11","盼盼":"194","咪小窝":"177",ID:"239"},
    {r:255,g:222,b:233,MARD:"P19",COCO:"M19","漫漫":"P10","盼盼":"186","咪小窝":"186",ID:"240"},
    {r:252,g:191,b:209,MARD:"P20",COCO:"M21","漫漫":"P15","盼盼":"188","咪小窝":"180",ID:"241"},
    {r:232,g:190,b:194,MARD:"P21",COCO:"M20","漫漫":"P20","盼盼":"180","咪小窝":"188",ID:"242"},
    {r:223,g:170,b:164,MARD:"P22",COCO:"M22","漫漫":"P16","盼盼":"189","咪小窝":"189",ID:"243"},
    {r:163,g:101,b:106,MARD:"P23",COCO:"M23","漫漫":"P21","盼盼":"181","咪小窝":"181",ID:"244"},
    {r:242,g:165,b:232,MARD:"Q1",COCO:"W3","漫漫":"W3","盼盼":"109","咪小窝":"W3",ID:"245"},
    {r:233,g:236,b:145,MARD:"Q2",COCO:"W4","漫漫":"W4","盼盼":"111","咪小窝":"W4",ID:"246"},
    {r:255,g:255,b:0,MARD:"Q3",COCO:"W1","漫漫":"W1","盼盼":"107","咪小窝":"W1",ID:"247"},
    {r:255,g:235,b:250,MARD:"Q4",COCO:"W2","漫漫":"W2","盼盼":"110","咪小窝":"W2",ID:"248"},
    {r:118,g:206,b:222,MARD:"Q5",COCO:"W5","漫漫":"W5","盼盼":"108","咪小窝":"W5",ID:"249"},
    {r:212,g:14,b:31,MARD:"R1",COCO:"L1","漫漫":"T1","盼盼":"67","咪小窝":"52",ID:"250"},
    {r:241,g:52,b:132,MARD:"R2",COCO:"L2","漫漫":"N1","盼盼":"24","咪小窝":"24",ID:"251"},
    {r:251,g:133,b:43,MARD:"R3",COCO:"L3","漫漫":"N2","盼盼":"22","咪小窝":"22",ID:"252"},
    {r:248,g:237,b:51,MARD:"R4",COCO:"L4","漫漫":"N3","盼盼":"21","咪小窝":"21",ID:"253"},
    {r:50,g:201,b:88,MARD:"R5",COCO:"L5","漫漫":"N4","盼盼":"23","咪小窝":"23",ID:"254"},
    {r:30,g:186,b:147,MARD:"R6",COCO:"L6","漫漫":"T4","盼盼":"69","咪小窝":"55",ID:"255"},
    {r:29,g:119,b:156,MARD:"R7",COCO:"L7","漫漫":"T5","盼盼":"37","咪小窝":"37",ID:"256"},
    {r:25,g:96,b:200,MARD:"R8",COCO:"L8","漫漫":"T3","盼盼":"68","咪小窝":"54",ID:"257"},
    {r:148,g:90,b:177,MARD:"R9",COCO:"L9","漫漫":"T2","盼盼":"70","咪小窝":"56",ID:"258"},
    {r:248,g:218,b:84,MARD:"R10",COCO:"L10","漫漫":"L2","盼盼":"156","咪小窝":"53",ID:"259"},
    {r:252,g:236,b:247,MARD:"R11",COCO:"L11","漫漫":"T6","盼盼":"151","咪小窝":"151",ID:"260"},
    {r:216,g:212,b:211,MARD:"R12",COCO:"L12","漫漫":"T7","盼盼":"160","咪小窝":"157",ID:"261"},
    {r:86,g:83,b:78,MARD:"R13",COCO:"L13","漫漫":"-","盼盼":"152","咪小窝":"152",ID:"262"},
    {r:163,g:231,b:220,MARD:"R14",COCO:"S1","漫漫":"S1","盼盼":"231","咪小窝":"231",ID:"263"},
    {r:120,g:206,b:231,MARD:"R15",COCO:"S2","漫漫":"S2","盼盼":"237","咪小窝":"224",ID:"264"},
    {r:63,g:205,b:206,MARD:"R16",COCO:"S3","漫漫":"S3","盼盼":"238","咪小窝":"225",ID:"265"},
    {r:78,g:131,b:121,MARD:"R17",COCO:"S4","漫漫":"S5","盼盼":"233","咪小窝":"233",ID:"266"},
    {r:125,g:202,b:156,MARD:"R18",COCO:"S5","漫漫":"S4","盼盼":"235","咪小窝":"222",ID:"267"},
    {r:200,g:230,b:100,MARD:"R19",COCO:"S6","漫漫":"S11","盼盼":"227","咪小窝":"227",ID:"268"},
    {r:227,g:204,b:186,MARD:"R20",COCO:"S7","漫漫":"S6","盼盼":"230","咪小窝":"230",ID:"269"},
    {r:161,g:113,b:64,MARD:"R21",COCO:"S8","漫漫":"S13","盼盼":"234","咪小窝":"221",ID:"270"},
    {r:107,g:55,b:44,MARD:"R22",COCO:"S9","漫漫":"S15","盼盼":"226","咪小窝":"226",ID:"271"},
    {r:246,g:187,b:111,MARD:"R23",COCO:"S10","漫漫":"S12","盼盼":"224","咪小窝":"219",ID:"272"},
    {r:243,g:198,b:192,MARD:"R24",COCO:"S11","漫漫":"S4","盼盼":"228","咪小窝":"228",ID:"273"},
    {r:199,g:106,b:98,MARD:"R25",COCO:"S12","漫漫":"S14","盼盼":"225","咪小窝":"220",ID:"274"},
    {r:208,g:147,b:188,MARD:"R26",COCO:"S13","漫漫":"S9","盼盼":"229","咪小窝":"229",ID:"275"},
    {r:229,g:142,b:174,MARD:"R27",COCO:"S14","漫漫":"S8","盼盼":"232","咪小窝":"232",ID:"276"},
    {r:159,g:133,b:207,MARD:"R28",COCO:"S15","漫漫":"S10","盼盼":"236","咪小窝":"223",ID:"277"},
    {r:252,g:253,b:255,MARD:"T1",COCO:"L14","漫漫":"L6","盼盼":"155","咪小窝":"51",ID:"278"},
    {r:255,g:111,b:183,MARD:"Y1",COCO:"N1","漫漫":"Y1","盼盼":"59","咪小窝":"59",ID:"279"},
    {r:253,g:181,b:131,MARD:"Y2",COCO:"N2","漫漫":"Y2","盼盼":"60","咪小窝":"60",ID:"280"},
    {r:216,g:252,b:164,MARD:"Y3",COCO:"N3","漫漫":"Y3","盼盼":"57","咪小窝":"57",ID:"281"},
    {r:145,g:218,b:251,MARD:"Y4",COCO:"N4","漫漫":"Y4","盼盼":"58","咪小窝":"58",ID:"282"},
    {r:233,g:135,b:234,MARD:"Y5",COCO:"N5","漫漫":"Y5","盼盼":"61","咪小窝":"61",ID:"283"},
    {r:247,g:212,b:184,MARD:"Y6",COCO:"-","漫漫":"-","盼盼":"-","咪小窝":"-",ID:"284"},
    {r:241,g:250,b:125,MARD:"Y7",COCO:"-","漫漫":"-","盼盼":"-","咪小窝":"-",ID:"285"},
    {r:94,g:232,b:140,MARD:"Y8",COCO:"-","漫漫":"-","盼盼":"-","咪小窝":"-",ID:"286"},
    {r:248,g:245,b:254,MARD:"Y9",COCO:"-","漫漫":"-","盼盼":"-","咪小窝":"-",ID:"287"},
    {r:218,g:171,b:179,MARD:"ZG1",COCO:"GB1","漫漫":"ZG1","盼盼":"254","咪小窝":"ZG1",ID:"288"},
    {r:214,g:170,b:135,MARD:"ZG2",COCO:"GB2","漫漫":"ZG2","盼盼":"255","咪小窝":"ZG2",ID:"289"},
    {r:193,g:189,b:141,MARD:"ZG3",COCO:"GB3","漫漫":"ZG3","盼盼":"256","咪小窝":"ZG3",ID:"290"},
    {r:150,g:182,b:159,MARD:"ZG4",COCO:"GB4","漫漫":"ZG4","盼盼":"257","咪小窝":"ZG4",ID:"291"},
    {r:132,g:157,b:198,MARD:"ZG5",COCO:"GB5","漫漫":"ZG5","盼盼":"258","咪小窝":"ZG5",ID:"292"},
    {r:148,g:191,b:226,MARD:"ZG6",COCO:"GB6","漫漫":"ZG6","盼盼":"259","咪小窝":"ZG6",ID:"293"},
    {r:226,g:169,b:210,MARD:"ZG7",COCO:"GB7","漫漫":"ZG7","盼盼":"260","咪小窝":"ZG7",ID:"294"},
    {r:171,g:145,b:192,MARD:"ZG8",COCO:"GB8","漫漫":"ZG8","盼盼":"261","咪小窝":"ZG8",ID:"295"}
];

function initColorCodeMap() {
    COLOR_CODE_DATA.forEach(item => {
        const key = `${item.r},${item.g},${item.b}`;
        state.colorCodeMap.set(key, {
            MARD: item.MARD,
            COCO: item.COCO,
            '漫漫': item['漫漫'],
            '盼盼': item['盼盼'],
            '咪小窝': item['咪小窝'],
            ID: item.ID
        });
        BEAD_PALETTE.push({ name: key, r: item.r, g: item.g, b: item.b });
    });
}

// --- 3D 核心类 ---

class Vector3 {
    constructor(x = 0, y = 0, z = 0) {
        this.x = x;
        this.y = y;
        this.z = z;
    }

    add(v) { return new Vector3(this.x + v.x, this.y + v.y, this.z + v.z); }
    subtract(v) { return new Vector3(this.x - v.x, this.y - v.y, this.z - v.z); }
    multiply(s) { return new Vector3(this.x * s, this.y * s, this.z * s); }
}

class Bead {
    constructor(x, y, z, color) {
        this.position = new Vector3(x, y, z); // 世界坐标
        this.color = color;
        this.radius = 0.4; // 归一化半径 (网格单位为1)
    }

    // 获取世界坐标
    getWorldPosition() {
        return this.position;
    }
}

class CoordinateSystem {
    constructor() {
        this.origin = new Vector3(0, 0, 0);
        this.scale = 20; // 屏幕像素/世界单位
        this.rotation = { x: 45, y: 45 }; // 角度
    }

    // 投影变换：世界坐标 (x,y,z) -> 屏幕坐标 (u,v)
    // 使用简单的正交投影 + 旋转
    project(v3, canvasWidth, canvasHeight) {
        const radX = this.rotation.x * Math.PI / 180;
        const radY = this.rotation.y * Math.PI / 180;

        // 1. 旋转 (绕 Y 轴旋转，再绕 X 轴旋转)
        // 绕 Y 轴
        let x1 = v3.x * Math.cos(radY) - v3.z * Math.sin(radY);
        let y1 = v3.y;
        let z1 = v3.x * Math.sin(radY) + v3.z * Math.cos(radY);

        // 绕 X 轴
        let x2 = x1;
        let y2 = y1 * Math.cos(radX) - z1 * Math.sin(radX);
        let z2 = y1 * Math.sin(radX) + z1 * Math.cos(radX);

        // 2. 缩放
        const u = x2 * this.scale + canvasWidth / 2;
        const v = -y2 * this.scale + canvasHeight / 2; // Y轴向上为正，屏幕向下为正

        return { u, v, depth: z2 };
    }
}

// 状态管理
const state = {
    originalImage: null,
    resolution: 50, // 宽度上的拼豆数量
    maxColors: 18, // 最大颜色数量
    beads: [], // Bead 对象数组
    paletteMap: new Map(), // 存储使用的颜色统计
    is3DMode: false,
    isEraseMode: false, // 擦除模式状态
    excludedColors: new Set(), // 被排除（变白）的颜色名
    coordSystem: new CoordinateSystem(),
    isDragging: false,
    lastMousePos: { x: 0, y: 0 },
    colorCodeMap: new Map(), // HEX -> {MARD, COCO, 漫漫, 盼盼, 咪小窝, ID}
    currentBrand: 'MARD' // 当前选中的品牌
};

// DOM 元素
const elements = {
    dropZone: document.getElementById('drop-zone'),
    fileInput: document.getElementById('file-input'),
    controlsSection: document.getElementById('controls-section'),
    previewSection: document.getElementById('preview-section'),
    actionSection: document.getElementById('action-section'),
    canvas: document.getElementById('pixel-canvas'),
    resolutionSlider: document.getElementById('resolution-slider'),
    resolutionValue: document.getElementById('resolution-value'),
    colorCountSlider: document.getElementById('color-count-slider'),
    colorCountValue: document.getElementById('color-count-value'),
    errorMessage: document.getElementById('error-message'),
    btnDownloadImg: document.getElementById('btn-download-img'),
    btnDownloadPdf: document.getElementById('btn-download-pdf'),
    loadingIndicator: document.getElementById('loading-indicator'),
    mode3DToggle: document.getElementById('mode-3d-toggle'),
    hints3D: document.getElementById('3d-hints'),
    tooltip: document.getElementById('bead-info-tooltip'),
    btnEraseMode: document.getElementById('btn-erase-mode'),
    btnResetColors: document.getElementById('btn-reset-colors'),
    eraseHint: document.getElementById('erase-hint'),
    brandSelect: document.getElementById('brand-select')
};

// 初始化事件监听
function init() {
    // 文件上传
    elements.dropZone.addEventListener('click', () => elements.fileInput.click());
    elements.dropZone.addEventListener('dragover', handleDragOver);
    elements.dropZone.addEventListener('dragleave', handleDragLeave);
    elements.dropZone.addEventListener('drop', handleDrop);
    elements.fileInput.addEventListener('change', handleFileSelect);

    // 分辨率控制
    elements.resolutionSlider.addEventListener('input', (e) => {
        state.resolution = parseInt(e.target.value);
        elements.resolutionValue.textContent = state.resolution;
        if (state.originalImage) {
            processImage();
        }
    });

    // 颜色数量控制
    elements.colorCountSlider.addEventListener('input', (e) => {
        state.maxColors = parseInt(e.target.value);
        elements.colorCountValue.textContent = state.maxColors;
        // 颜色数量变化时，重置排除列表，避免逻辑冲突
        state.excludedColors.clear();
        if (state.originalImage) {
            processImage();
        }
    });

    // 消除模式切换
    elements.btnEraseMode.addEventListener('click', () => {
        state.isEraseMode = !state.isEraseMode;
        elements.btnEraseMode.classList.toggle('active', state.isEraseMode);
        elements.eraseHint.style.display = state.isEraseMode ? 'inline-block' : 'none';
        
        // 如果开启消除模式，关闭3D交互（可选，视体验而定，这里保持3D交互但改变点击行为）
    });

    // 重置颜色
    elements.btnResetColors.addEventListener('click', () => {
        state.excludedColors.clear();
        processImage(); // 重新处理
    });

    // 视图模式切换
    elements.mode3DToggle.addEventListener('change', (e) => {
        state.is3DMode = e.target.checked;
        elements.hints3D.style.display = state.is3DMode ? 'block' : 'none';
        render();
    });

    // 品牌选择切换
    elements.brandSelect.addEventListener('change', (e) => {
        state.currentBrand = e.target.value;
        render();
    });

    // 鼠标交互 (旋转视角) - 仅在非消除模式且为3D模式下生效
    elements.canvas.addEventListener('mousedown', (e) => {
        if (!state.is3DMode || state.isEraseMode) return;
        state.isDragging = true;
        state.lastMousePos = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('mousemove', (e) => {
        if (!state.isDragging || !state.is3DMode || state.isEraseMode) return;
        const dx = e.clientX - state.lastMousePos.x;
        const dy = e.clientY - state.lastMousePos.y;
        
        state.coordSystem.rotation.y += dx * 0.5;
        state.coordSystem.rotation.x += dy * 0.5;
        
        state.lastMousePos = { x: e.clientX, y: e.clientY };
        render();
    });

    window.addEventListener('mouseup', () => {
        state.isDragging = false;
    });

    // 点击交互 (3D查看信息 或 消除颜色)
    elements.canvas.addEventListener('click', (e) => {
        // 如果没有图片，不响应
        if (!state.originalImage) return;

        const rect = elements.canvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        // 缩放修正
        const scaleX = elements.canvas.width / rect.width;
        const scaleY = elements.canvas.height / rect.height;
        const canvasX = clickX * scaleX;
        const canvasY = clickY * scaleY;

        let targetBead = null;

        if (state.is3DMode) {
            targetBead = findNearestBeadOnScreen(canvasX, canvasY);
        } else {
            // 2D 模式下查找点击的豆子
            targetBead = findBeadAt2D(canvasX, canvasY);
        }

        if (targetBead) {
            if (state.isEraseMode) {
                // 消除模式：将该颜色加入排除列表
                if (targetBead.color.name !== '白色') { // 已经是白色就不处理
                    state.excludedColors.add(targetBead.color.name);
                    processImage(); // 重新渲染
                }
            } else if (state.is3DMode) {
                // 3D 模式：显示信息
                showTooltip(targetBead, e.clientX, e.clientY);
            }
        } else {
            hideTooltip();
        }
    });

    // 下载按钮
    elements.btnDownloadImg.addEventListener('click', downloadImage);
    elements.btnDownloadPdf.addEventListener('click', downloadPDF);
}

// 拖拽处理
function handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
    elements.dropZone.classList.add('drag-over');
}

function handleDragLeave(e) {
    e.preventDefault();
    e.stopPropagation();
    elements.dropZone.classList.remove('drag-over');
}

function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    elements.dropZone.classList.remove('drag-over');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
}

function handleFileSelect(e) {
    if (e.target.files.length > 0) {
        handleFile(e.target.files[0]);
    }
}

// 文件处理逻辑
function handleFile(file) {
    if (!file.type.match('image/(jpeg|png)')) {
        showError('请上传 JPG 或 PNG 格式的图片');
        return;
    }
    if (file.size > 10 * 1024 * 1024) {
        showError('图片大小不能超过 10MB');
        return;
    }

    hideError();
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            state.originalImage = img;
            showControls();
            processImage();
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function showControls() {
    elements.controlsSection.style.display = 'block';
    elements.previewSection.style.display = 'block';
    elements.actionSection.style.display = 'block';
}

function showError(msg) {
    elements.errorMessage.textContent = msg;
    elements.errorMessage.style.display = 'block';
}

function hideError() {
    elements.errorMessage.style.display = 'none';
}

// 核心图像处理
function processImage() {
    if (!state.originalImage) return;

    elements.loadingIndicator.style.display = 'block';
    
    requestAnimationFrame(() => {
        const img = state.originalImage;
        const width = state.resolution;
        const scale = img.width / width;
        const height = Math.round(img.height / scale);

        const offCanvas = document.createElement('canvas');
        offCanvas.width = width;
        offCanvas.height = height;
        const ctx = offCanvas.getContext('2d');
        
        ctx.drawImage(img, 0, 0, width, height);
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;

        // --- 颜色量化优化 ---
        // 1. 统计颜色频率 (找出图片中最常用的标准色)
        const colorFrequency = new Map();
        
        // 遍历所有像素
        for (let i = 0; i < data.length; i += 4) {
            if (data[i + 3] < 128) continue; // 忽略透明
            const r = data[i], g = data[i+1], b = data[i+2];
            const nearest = findNearestColor(r, g, b, BEAD_PALETTE);
            colorFrequency.set(nearest.name, (colorFrequency.get(nearest.name) || 0) + 1);
        }

        // 2. 选出 Top N 颜色
        const sortedColors = Array.from(colorFrequency.entries())
            .sort((a, b) => b[1] - a[1]) // 降序
            .slice(0, state.maxColors)
            .map(entry => entry[0]); // 获取颜色名

        const activePalette = BEAD_PALETTE.filter(c => sortedColors.includes(c.name));
        
        // 如果没有选出颜色 (例如全透明图), 至少保留黑色防止崩溃
        if (activePalette.length === 0) activePalette.push(BEAD_PALETTE[0]);

        // 生成 Beads 数据
        state.beads = [];
        state.paletteMap.clear();

        // 计算中心偏移，使拼豆板中心在 (0,0,0)
        const offsetX = -width / 2;
        const offsetY = height / 2; // Y轴向上为正，图片像素向下，所以要反过来

        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const i = (y * width + x) * 4;
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                const a = data[i + 3];

                if (a < 128) continue;

                // 使用 activePalette 进行最终匹配
                let matchedColor = findNearestColor(r, g, b, activePalette);
                
                // 如果该颜色在排除列表中，强制变为白色
                if (state.excludedColors.has(matchedColor.name)) {
                    matchedColor = BEAD_PALETTE.find(c => c.name === '白色');
                }

                if (state.paletteMap.has(matchedColor.name)) {
                    state.paletteMap.set(matchedColor.name, state.paletteMap.get(matchedColor.name) + 1);
                } else {
                    state.paletteMap.set(matchedColor.name, 1);
                }

                // 3D 坐标转换：
                // 像素 x 对应 3D x
                // 像素 y 对应 3D y (注意方向)
                // z 默认为 0
                state.beads.push(new Bead(
                    x + offsetX, 
                    -(y - offsetY), // 翻转 Y 轴以符合右手坐标系 (Y Up)
                    0, 
                    matchedColor
                ));
            }
        }
        
        // 渲染
        render();
        elements.loadingIndicator.style.display = 'none';
    });
}

// 渲染函数 (分发 2D/3D)
function render() {
    if (state.is3DMode) {
        render3D();
    } else {
        render2D();
    }
}

// 2D 渲染 (原逻辑)
function render2D() {
    const img = state.originalImage;
    if (!img) return;

    const width = state.resolution;
    const scale = img.width / width;
    const height = Math.round(img.height / scale);
    const BEAD_SIZE = 24;

    elements.canvas.width = width * BEAD_SIZE;
    elements.canvas.height = height * BEAD_SIZE;
    const ctx = elements.canvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, elements.canvas.width, elements.canvas.height);

    const offsetX = width / 2;
    const offsetY = height / 2;

    state.beads.forEach(bead => {
        const bx = bead.position.x + offsetX;
        const by = -bead.position.y + offsetY;

        ctx.fillStyle = `rgb(${bead.color.r}, ${bead.color.g}, ${bead.color.b})`;
        ctx.beginPath();
        const cx = bx * BEAD_SIZE + BEAD_SIZE / 2;
        const cy = by * BEAD_SIZE + BEAD_SIZE / 2;
        const radius = BEAD_SIZE / 2 - 1;
        
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.15)';
        ctx.lineWidth = 1;
        ctx.stroke();

        const colorKey = `${bead.color.r},${bead.color.g},${bead.color.b}`;
        const codeData = state.colorCodeMap.get(colorKey);
        if (codeData) {
            const code = codeData[state.currentBrand];
            if (code && code !== '-') {
                const brightness = (bead.color.r * 299 + bead.color.g * 587 + bead.color.b * 114) / 1000;
                ctx.fillStyle = brightness > 128 ? '#000000' : '#ffffff';
                ctx.font = 'bold 8px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(code, cx, cy);
            }
        }
    });
}

// 3D 渲染
function render3D() {
    const canvas = elements.canvas;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // 清空画布
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, width, height);

    // 绘制网格 (Ground Grid)
    drawGrid(ctx, width, height);

    // 绘制坐标轴 (X/Y/Z)
    drawAxes(ctx, width, height);

    // 排序 Beads (Painter's Algorithm: 从远到近)
    // 根据深度 (depth) 排序
    const renderList = state.beads.map(bead => {
        const proj = state.coordSystem.project(bead.position, width, height);
        return { bead, ...proj };
    });

    renderList.sort((a, b) => a.depth - b.depth);

    // 绘制 Beads
    const beadRadiusScale = state.coordSystem.scale * 0.45;
    
    renderList.forEach(item => {
        const { u, v, bead } = item;
        
        // 简单的光照效果 (根据颜色模拟球体)
        const gradient = ctx.createRadialGradient(u - beadRadiusScale/3, v - beadRadiusScale/3, beadRadiusScale/4, u, v, beadRadiusScale);
        gradient.addColorStop(0, `rgb(${Math.min(255, bead.color.r + 50)}, ${Math.min(255, bead.color.g + 50)}, ${Math.min(255, bead.color.b + 50)})`);
        gradient.addColorStop(1, `rgb(${bead.color.r}, ${bead.color.g}, ${bead.color.b})`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(u, v, Math.max(1, beadRadiusScale), 0, Math.PI * 2);
        ctx.fill();
    });
}

function drawAxes(ctx, w, h) {
    const origin = state.coordSystem.project(new Vector3(0,0,0), w, h);
    const len = 5; // 轴长度
    const xAxis = state.coordSystem.project(new Vector3(len,0,0), w, h);
    const yAxis = state.coordSystem.project(new Vector3(0,len,0), w, h);
    const zAxis = state.coordSystem.project(new Vector3(0,0,len), w, h);

    ctx.lineWidth = 3;
    
    // X Axis (Red)
    ctx.strokeStyle = 'red';
    ctx.beginPath(); ctx.moveTo(origin.u, origin.v); ctx.lineTo(xAxis.u, xAxis.v); ctx.stroke();
    ctx.fillStyle = 'red'; ctx.fillText('X', xAxis.u, xAxis.v);

    // Y Axis (Green)
    ctx.strokeStyle = 'green';
    ctx.beginPath(); ctx.moveTo(origin.u, origin.v); ctx.lineTo(yAxis.u, yAxis.v); ctx.stroke();
    ctx.fillStyle = 'green'; ctx.fillText('Y', yAxis.u, yAxis.v);

    // Z Axis (Blue)
    ctx.strokeStyle = 'blue';
    ctx.beginPath(); ctx.moveTo(origin.u, origin.v); ctx.lineTo(zAxis.u, zAxis.v); ctx.stroke();
    ctx.fillStyle = 'blue'; ctx.fillText('Z', zAxis.u, zAxis.v);
}

function drawGrid(ctx, w, h) {
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 1;
    const size = 20; // 网格范围
    const step = 5;

    ctx.beginPath();
    for (let i = -size; i <= size; i += step) {
        // 平行于 X 轴的线 (Z 变化)
        const p1 = state.coordSystem.project(new Vector3(-size, 0, i), w, h);
        const p2 = state.coordSystem.project(new Vector3(size, 0, i), w, h);
        ctx.moveTo(p1.u, p1.v); ctx.lineTo(p2.u, p2.v);

        // 平行于 Z 轴的线 (X 变化)
        const p3 = state.coordSystem.project(new Vector3(i, 0, -size), w, h);
        const p4 = state.coordSystem.project(new Vector3(i, 0, size), w, h);
        ctx.moveTo(p3.u, p3.v); ctx.lineTo(p4.u, p4.v);
    }
    ctx.stroke();
}


// 寻找最近颜色 (欧氏距离)
function findNearestColor(r, g, b, palette = BEAD_PALETTE) {
    let minDistance = Infinity;
    let nearest = palette[0];

    for (const color of palette) {
        const dr = r - color.r;
        const dg = g - color.g;
        const db = b - color.b;
        const distance = dr * dr + dg * dg + db * db;

        if (distance < minDistance) {
            minDistance = distance;
            nearest = color;
        }
    }
    return nearest;
}

// 下载图片
function downloadImage() {
    const link = document.createElement('a');
    link.download = 'pixel-beads-pattern.png';
    link.href = elements.canvas.toDataURL('image/png');
    link.click();
}

// 下载 PDF
async function downloadPDF() {
    if (!window.jspdf) {
        showError('正在加载 PDF 库...');
        try {
            await new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
                script.onload = resolve;
                script.onerror = () => reject(new Error('PDF 库加载失败'));
                document.head.appendChild(script);
            });
            hideError();
        } catch (e) {
            showError('PDF 库加载失败，请检查网络');
            return;
        }
    }

    const { jsPDF } = window.jspdf;
    if (!jsPDF) {
        showError('PDF 库加载失败，请检查网络');
        return;
    }

    // 确保切换回 2D 模式进行截图
    const was3D = state.is3DMode;
    if (was3D) {
        state.is3DMode = false;
        render(); // 强制渲染 2D
    }

    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: document.querySelector('input[name="paper-size"]:checked').value
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 10;

    // 标题
    doc.setFontSize(16);
    doc.text('拼豆图纸', margin, 20);
    doc.setFontSize(10);
    doc.text(`生成时间: ${new Date().toLocaleDateString()}`, margin, 26);

    // 计算图片适应页面的尺寸
    const canvasImg = elements.canvas.toDataURL('image/jpeg', 0.8);
    const imgProps = doc.getImageProperties(canvasImg);
    
    let imgWidth = pageWidth - (margin * 2);
    let imgHeight = (imgProps.height * imgWidth) / imgProps.width;

    // 如果图片太高，缩放
    if (imgHeight > 150) { // 留空间给色表
        imgHeight = 150;
        imgWidth = (imgProps.width * imgHeight) / imgProps.height;
    }

    doc.addImage(canvasImg, 'JPEG', margin, 35, imgWidth, imgHeight);

    // 绘制色表
    let yPos = 35 + imgHeight + 10;
    doc.setFontSize(12);
    doc.text(`颜色用量表 (${state.currentBrand}):`, margin, yPos);
    yPos += 10;

    doc.setFontSize(10);
    let xPos = margin;
    const colWidth = 45;
    
    state.paletteMap.forEach((count, colorName) => {
        const color = BEAD_PALETTE.find(c => c.name === colorName);
        
        // 颜色块
        doc.setFillColor(color.r, color.g, color.b);
        doc.rect(xPos, yPos - 4, 8, 8, 'F');
        doc.setDrawColor(0);
        doc.rect(xPos, yPos - 4, 8, 8, 'S');

        // 品牌色号
        let brandCode = '';
        const colorKey = `${color.r},${color.g},${color.b}`;
        const codeData = state.colorCodeMap.get(colorKey);
        if (codeData) {
            brandCode = codeData[state.currentBrand] || '';
        }
        
        // 文字
        if (brandCode && brandCode !== '-') {
            doc.text(`${brandCode}: ${count}颗`, xPos + 12, yPos + 2);
        } else {
            doc.text(`${colorName}: ${count}颗`, xPos + 12, yPos + 2);
        }

        // 换列/换行
        yPos += 12;
        if (yPos > pageHeight - 20) {
            yPos = 35 + imgHeight + 20;
            xPos += colWidth;
        }
    });

    doc.save('pixel-beads-pattern.pdf');
    
    // 恢复状态
    if (was3D) {
        state.is3DMode = true;
        render();
    }
}

// --- 辅助功能 ---

function findBeadAt2D(canvasX, canvasY) {
    const width = state.resolution;
    // 反算回网格坐标
    // 渲染时: x * BEAD_SIZE + BEAD_SIZE / 2
    // canvasX = gridX * 20 + 10
    const BEAD_SIZE = 20;
    
    const gridX = Math.floor(canvasX / BEAD_SIZE);
    const gridY = Math.floor(canvasY / BEAD_SIZE);
    
    // 找到对应的 bead
    // bead.position 存储的是中心化后的坐标，需要转换
    // 2D 渲染逻辑:
    // bx = bead.position.x + width/2
    // by = -bead.position.y + height/2
    
    // 所以 gridX 对应 bead.position.x + width/2
    // 我们直接遍历 beads 找对应网格的即可 (虽然效率低点但稳健)
    
    // 或者更简单：直接根据 gridX, gridY 计算 index，但这依赖于 beads 的存储顺序
    // 这里使用遍历查找，因为 beads 顺序和 gridX/Y 是对应的
    
    // 计算中心偏移
    const offsetX = width / 2;
    // 高度需要重新计算
    const img = state.originalImage;
    if (!img) return null;
    const scale = img.width / width;
    const height = Math.round(img.height / scale);
    const offsetY = height / 2;

    // 目标 bead 的逻辑坐标
    // gridX = x_index
    // gridY = y_index
    
    // bead.x = x_index - width/2
    // bead.y = -(y_index - height/2)
    
    const targetX = gridX - offsetX;
    const targetY = -(gridY - offsetY);
    
    // 允许一定的误差
    return state.beads.find(b => 
        Math.abs(b.position.x - targetX) < 0.1 && 
        Math.abs(b.position.y - targetY) < 0.1
    );
}

function findNearestBeadOnScreen(mouseX, mouseY) {
    let minDist = Infinity;
    let nearest = null;
    const threshold = state.coordSystem.scale; // 点击阈值

    const width = elements.canvas.width;
    const height = elements.canvas.height;

    for (const bead of state.beads) {
        const proj = state.coordSystem.project(bead.position, width, height);
        const dx = mouseX - proj.u;
        const dy = mouseY - proj.v;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < minDist && dist < threshold) {
            minDist = dist;
            nearest = bead;
        }
    }
    return nearest;
}

function showTooltip(bead, clientX, clientY) {
    const colorKey = `${bead.color.r},${bead.color.g},${bead.color.b}`;
    const codeData = state.colorCodeMap.get(colorKey);
    let brandCode = '';
    if (codeData) {
        brandCode = codeData[state.currentBrand] || '';
    }
    
    let brandHtml = '';
    if (brandCode && brandCode !== '-') {
        brandHtml = `<br>${state.currentBrand}: ${brandCode}`;
    }
    
    const t = elements.tooltip;
    t.innerHTML = `
        <strong>${bead.color.name}</strong>${brandHtml}<br>
        坐标: (${bead.position.x}, ${bead.position.y}, ${bead.position.z})<br>
        RGB: (${bead.color.r}, ${bead.color.g}, ${bead.color.b})
    `;
    t.style.display = 'block';
    t.style.left = `${clientX}px`;
    t.style.top = `${clientY}px`;
    
    if (state.tooltipTimeout) clearTimeout(state.tooltipTimeout);
    state.tooltipTimeout = setTimeout(hideTooltip, 3000);
}

function hideTooltip() {
    elements.tooltip.style.display = 'none';
}

// 启动应用
initColorCodeMap();
init();
