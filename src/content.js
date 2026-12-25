// Data only. A new chemical, reaction or notebook line is added here; the engine and the picture read it.
// Amounts are game units ("one pour" is about 1). They are not a recipe and are never shown.

// phase: l liquid, a dissolved, c cloudy precipitate, s solid pieces, g gas that leaves, v heavy gas that stays in the glass
// abs: how much red, green and blue light one unit takes out of the liquid. col: colour of the solid.
export const SPECIES = {
  H2O:{p:'l',name:'water'}, EtOH:{p:'l',name:'ethanol'}, HAcL:{p:'l',name:'ethanoic acid'}, Ester:{p:'l',name:'ethyl ethanoate'}, H2SO4c:{p:'l',name:'concentrated sulphuric acid',abs:[.02,.03,.08]},
  H:{p:'a',name:'hydrogen ions'}, OH:{p:'a',name:'hydroxide ions'}, HAc:{p:'a',name:'vinegar'}, Ac:{p:'a',name:'acetate'}, NH3:{p:'a',name:'ammonia'}, NH4:{p:'a',name:'ammonium ions'},
  Na:{p:'a',name:'sodium ions'}, K:{p:'a',name:'potassium ions'}, Li:{p:'a',name:'lithium ions'}, Ca:{p:'a',name:'calcium(II) ions'}, Mg:{p:'a',name:'magnesium(II) ions'}, Zn:{p:'a',name:'zinc(II) ions'}, Al:{p:'a',name:'aluminium(III) ions'}, Pb:{p:'a',name:'lead(II) ions'},
  Cu:{p:'a',name:'copper(II) ions',abs:[1.9,.42,.06]}, Fe3:{p:'a',name:'iron(III) ions',abs:[.08,.5,1.9]}, Fe2:{p:'a',name:'iron(II) ions',abs:[.35,.06,.28]},
  Cl:{p:'a',name:'chloride'}, SO4:{p:'a',name:'sulphate'}, NO3:{p:'a',name:'nitrate'}, HCO3:{p:'a',name:'hydrogencarbonate'}, CO3:{p:'a',name:'carbonate'}, I:{p:'a',name:'iodide'}, SCN:{p:'a',name:'thiocyanate'},
  Mn:{p:'a',name:'manganese(II) ions'}, AlOH4:{p:'a',name:'aluminate'}, ZnOH4:{p:'a',name:'zincate'}, PbOH4:{p:'a',name:'plumbite'}, IO3:{p:'a',name:'iodate'},
  CO2aq:{p:'a',name:'dissolved carbon dioxide'}, H2Saq:{p:'a',name:'hydrogen sulphide'}, SO2aq:{p:'a',name:'sulphurous acid'}, H2O2:{p:'a',name:'hydrogen peroxide'}, sugarAq:{p:'a',name:'sugar'},
  CuNH3:{p:'a',name:'copper-ammonia complex',abs:[9.5,5.6,.15]}, FeSCN:{p:'a',name:'iron thiocyanate',abs:[.5,9,11]}, I2:{p:'a',name:'iodine',abs:[.6,3.4,9]}, I2st:{p:'a',name:'starch-iodine',abs:[20,18,12]},
  MnO4:{p:'a',name:'permanganate',abs:[3,14,3.4]}, PbI2aq:{p:'a',name:'lead iodide'},
  Ag:{p:'a',name:'silver(I) ions'}, cabbage:{p:'a',name:'red cabbage juice',ind:1},
  Cl2:{p:'v',name:'chlorine',col:'#b9d64a'}, syrup:{p:'a',name:'flavouring',abs:[.02,.6,2.6]}, CO2v:{p:'v',name:'carbon dioxide'}, Cl2aq:{p:'a',name:'chlorine water',abs:[.25,.05,.55]}, OCl:{p:'a',name:'bleach'}, HClaq:{p:'a',name:'hydrogen chloride'},
  ZnNH3:{p:'a',name:'tetraamminezinc(II) complex'}, Cr2O7:{p:'a',name:'dichromate',abs:[.1,2,9]}, CrO4:{p:'a',name:'chromate',abs:[.03,.25,4]}, Cr3:{p:'a',name:'chromium(III) ions',abs:[3.2,.9,2.4]}, CrOH4:{p:'a',name:'tetrahydroxochromate(III) ion, [Cr(OH)₄]⁻ (not the mineral chromite)',abs:[3,.8,2.2]},
  Bened:{p:'a',name:"Benedict's reagent",abs:[2.3,.6,.05]}, Biuret:{p:'a',name:'biuret reagent',abs:[1.1,.35,.03]}, BiuP:{p:'a',name:'protein-copper complex',abs:[1.5,3.2,.45]}, protein:{p:'a',name:'egg white'}, glucose:{p:'a',name:'glucose'},
  EtO:{p:'a',name:'ethoxide ions'}, phph:{p:'a',name:'phenolphthalein',ind:1}, litmus:{p:'a',name:'litmus',ind:1}, univ:{p:'a',name:'universal indicator',ind:1}, starch:{p:'a',name:'starch'}, soap:{p:'a',name:'washing-up liquid',abs:[.03,.02,.12]},

  CuOH2:{p:'c',name:'copper hydroxide',col:'#7cc4e8'}, CuCO3p:{p:'c',name:'basic copper carbonate',col:'#74c7b0'}, FeOH3:{p:'c',name:'iron(III) hydroxide',col:'#a8501c'}, FeOH2:{p:'c',name:'iron(II) hydroxide',col:'#5f8166'}, FeCO3:{p:'c',name:'iron(II) carbonate',col:'#93a58c'},
  MgOH2:{p:'c',name:'magnesium hydroxide',col:'#f3f6f5'}, MgCO3:{p:'c',name:'magnesium carbonate',col:'#f6f6f2'}, ZnOH2:{p:'c',name:'zinc hydroxide',col:'#f1f4f4'}, ZnCO3:{p:'c',name:'zinc carbonate',col:'#f4f4f0'}, AlOH3:{p:'c',name:'aluminium hydroxide',col:'#eef3f4'},
  PbOH2:{p:'c',name:'lead hydroxide',col:'#f5f4ee'}, PbCl2:{p:'c',name:'lead chloride',col:'#fbfbf8'}, PbSO4:{p:'c',name:'lead sulphate',col:'#fbfaf6'}, PbCO3:{p:'c',name:'lead carbonate',col:'#f8f7f1'}, PbSCN2:{p:'c',name:'lead thiocyanate',col:'#f8f8f3'},
  PbI2:{p:'c',name:'lead iodide',col:'#ffd21a'}, PbS:{p:'c',name:'lead sulphide',col:'#1c1a1a'}, CuS:{p:'c',name:'copper sulphide',col:'#191a1c'}, Sp:{p:'c',name:'fine sulphur',col:'#f1ecc0'},
  CaCO3p:{p:'c',name:'calcium carbonate',col:'#fbfbf9',k:5}, CaSO4:{p:'c',name:'calcium sulphate',col:'#f7f7f5'}, CuI:{p:'c',name:'copper(I) iodide',col:'#ece2cf'}, CuSCN2:{p:'c',name:'copper(I) thiocyanate',col:'#f4f3ec'}, MnO2:{p:'c',name:'manganese dioxide',col:'#4a2f1d',k:2.5}, CuO:{p:'c',name:'copper oxide',col:'#1d1b1b'},

  CHI3:{p:'c',name:'iodoform',col:'#f3e25a',k:1.5}, PbCrO4:{p:'c',name:'chrome yellow',col:'#ffc61a',k:1.5}, Ag2CrO4:{p:'c',name:'silver chromate',col:'#9c2f1c',k:1.5}, CrOH3:{p:'c',name:'chromium hydroxide',col:'#7f9a86'},
  Cu2O:{p:'c',name:'copper(I) oxide',col:'#b5391c',k:2.2}, yeast:{p:'c',name:'yeast',col:'#e4d3a8',k:1.2}, yeastX:{p:'c',name:'yeast',col:'#e4d3a8',k:1.2}, // X: heat has spoiled it, for good, in whatever glass or bottle it goes
  AgCl:{p:'c',name:'silver chloride',col:'#f6f6f8',k:1.6}, AgI:{p:'c',name:'silver iodide',col:'#f0e48a',k:1.6}, AgSCN:{p:'c',name:'silver thiocyanate',col:'#f5f5f2',k:1.6}, Ag2O:{p:'c',name:'silver oxide',col:'#5a4031'}, Ag2CO3:{p:'c',name:'silver carbonate',col:'#e9e2b0'}, Ag2S:{p:'c',name:'silver sulphide',col:'#17171a'},

  NaM:{p:'s',name:'sodium',col:'#e4e6ea',form:'lump',metal:1}, KM:{p:'s',name:'potassium',col:'#b9bfcb',form:'lump',metal:1}, LiM:{p:'s',name:'lithium',col:'#b4b6ba',form:'lump',metal:1},
  MgM:{p:'s',name:'magnesium',col:'#d5d8dc',form:'ribbon',metal:1}, ZnM:{p:'s',name:'zinc',col:'#9aa3ad',form:'chunk',metal:1}, FeM:{p:'s',name:'iron filings',col:'#4b4d52',form:'grain',metal:1}, CuM:{p:'s',name:'copper metal',col:'#b5602f',form:'grain',metal:1}, PbM:{p:'s',name:'lead metal',col:'#5e636c',form:'grain',metal:1},
  S:{p:'s',name:'sulphur',col:'#f4d92c',form:'grain'}, Smelt:{p:'s',name:'molten sulphur',col:'#b4560d',form:'pool'}, FeS:{p:'s',name:'iron sulphide',col:'#3a3936',form:'chunk'}, ZnS:{p:'s',name:'zinc sulphide',col:'#eee9d2',form:'grain'}, MgS:{p:'s',name:'magnesium sulphide',col:'#eae3cf',form:'grain'},
  CaCO3:{p:'s',name:'marble',col:'#ece9e3',form:'chunk'}, CaO:{p:'s',name:'quicklime',col:'#fbf9f2',form:'chunk'}, CaOH2:{p:'s',name:'slaked lime',col:'#fafaf6',form:'grain'},
  CuCO3:{p:'s',name:'basic copper carbonate',col:'#3fa588',form:'grain'}, CuOs:{p:'s',name:'copper oxide',col:'#1d1b1b',form:'grain'}, KMnO4s:{p:'s',name:'potassium permanganate',col:'#3a1440',form:'grain'}, MnO2s:{p:'s',name:'manganese dioxide',col:'#221c1a',form:'grain'},
  sugar:{p:'s',name:'sugar',col:'#fbfbfb',form:'grain'}, caramel:{p:'s',name:'caramel',col:'#8a3c0a',form:'pool'}, C:{p:'s',name:'carbon',col:'#141313',form:'grain'},
  NaCls:{p:'s',name:'salt',col:'#ffffff',form:'grain'}, NaHCO3s:{p:'s',name:'baking soda',col:'#fcfcfc',form:'grain'}, Na2CO3s:{p:'s',name:'soda ash',col:'#f4f5f6',form:'grain'},
  alum:{p:'s',name:'alum',col:'#f2f5f7',form:'grain'}, alumX:{p:'s',name:'alum crystals',col:'#eaf4fb',form:'octa'}, CuSO4X:{p:'s',name:'copper sulphate crystals',col:'#1766d6',form:'crystal'}, CuSO4A:{p:'s',name:'dry copper sulphate',col:'#eef1ee',form:'grain'},
  AgM:{p:'s',name:'silver crystals',col:'#e8ebf0',form:'needle',metal:1}, NH4Cls:{p:'s',name:'ammonium chloride',col:'#fcfcfc',form:'grain'}, Na2CO3X:{p:'s',name:'washing soda crystals',col:'#e6f1f6',form:'crystal'},
  Bleach:{p:'s',name:'bleaching powder',col:'#f7f8f2',form:'grain'}, Plaster:{p:'s',name:'plaster of Paris',col:'#f7f5f0',form:'grain'}, Gypsum:{p:'s',name:'set plaster',col:'#f3f0ea',form:'block'}, KCls:{p:'s',name:'potassium chloride',col:'#fdfdfd',form:'grain'},
  Potato:{p:'s',name:'potato',col:'#f0e2a8',form:'chunk'}, PotatoX:{p:'s',name:'potato',col:'#f0e2a8',form:'chunk'},
  K2MnO4s:{p:'s',name:'potassium manganate',col:'#1f3b26',form:'grain'},
  PbI2X:{p:'s',name:'golden lead iodide',col:'#ffc400',form:'flake'}, MgO:{p:'s',name:'magnesium oxide',col:'#fbfbfb',form:'grain'},

  H2:{p:'g',name:'hydrogen'}, CO2:{p:'g',name:'carbon dioxide'}, O2:{p:'g',name:'oxygen'}, steam:{p:'g',name:'steam',col:'#dfe6ea'}, NH3g:{p:'g',name:'ammonia',stink:1,col:'#dfe9e6'}, H2S:{p:'g',name:'hydrogen sulphide',stink:1,col:'#b7c43a'}, SO2:{p:'g',name:'sulphur dioxide',stink:1,col:'#d8d48a'}, NH2Cl:{p:'g',name:'chloramine',stink:1,col:'#dfe3b0'}, SO3:{p:'g',name:'sulphur trioxide',stink:1,col:'#eceeea'}, HClg:{p:'g',name:'hydrogen chloride',stink:1,col:'#e6ecea'}, I2g:{p:'g',name:'iodine vapour',col:'#7b2fb8'}, smoke:{p:'g',name:'smoke',col:'#3b3836'}, white:{p:'g',name:'white smoke',col:'#f1f1ef'}, rust:{p:'g',name:'brown smoke',col:'#8a4a20'}, sweet:{p:'g',name:'caramel smell',col:'#caa27a'}, fruit:{p:'g',name:'fruity smell',col:'#f3a7c0',nice:1},
};

// shelf: metal, powder, liquid, drops. liq/col are the look in the bottle. warn draws the hazard diamond.
export const CHEMICALS = [
  {id:'chlorine',name:'Jar of chlorine',f:'Cl₂',shelf:'cupboard',liq:'#c6dc5a',gas:1,warn:1,give:{Cl2:.8}},
  {id:'water',name:'Water',f:'H₂O',shelf:'liquid',liq:'#cfe6ef',give:{H2O:1.4}},
  {id:'sodium',name:'Sodium',f:'Na',shelf:'cupboard',col:'#c9ccd2',warn:1,give:{NaM:1}},
  {id:'potassium',name:'Potassium',f:'K',shelf:'cupboard',col:'#b9bfcb',warn:1,give:{KM:1}},
  {id:'lithium',name:'Lithium',f:'Li',shelf:'metal',col:'#b4b6ba',warn:1,give:{LiM:1}},
  {id:'magnesium',name:'Magnesium ribbon',f:'Mg',shelf:'metal',col:'#d5d8dc',warn:1,give:{MgM:1}},
  {id:'zinc',name:'Zinc',f:'Zn',shelf:'metal',col:'#9aa3ad',give:{ZnM:1.2}},
  {id:'iron',name:'Iron filings',f:'Fe',shelf:'metal',col:'#4b4d52',give:{FeM:1}},
  {id:'copper',name:'Copper turnings',f:'Cu',shelf:'metal',col:'#b5602f',give:{CuM:1}},
  {id:'sulphur',name:'Sulphur',f:'S',shelf:'powder',col:'#f4d92c',give:{S:1}},
  {id:'fes',name:'Iron sulphide',f:'FeS',shelf:'powder',col:'#3a3936',warn:1,give:{FeS:1}},
  {id:'salt',name:'Common salt',f:'NaCl',shelf:'powder',col:'#ffffff',give:{NaCls:1}},
  {id:'bicarb',name:'Baking soda',f:'NaHCO₃',shelf:'powder',col:'#fbfbfb',give:{NaHCO3s:1}},
  {id:'soda',name:'Soda ash',f:'Na₂CO₃',shelf:'powder',col:'#f1f3f5',give:{Na2CO3s:.8}},
  {id:'nh4cl',name:'Ammonium chloride',f:'NH₄Cl',shelf:'powder',col:'#fcfcfc',give:{NH4Cls:1}},
  {id:'quicklime',name:'Quicklime',f:'CaO',shelf:'powder',col:'#f7f4ea',warn:1,give:{CaO:1}},
  {id:'kcl',name:'Potassium chloride',f:'KCl',shelf:'powder',col:'#fcfcfc',give:{KCls:1}},
  {id:'glucose',name:'Glucose',f:'C₆H₁₂O₆',shelf:'powder',col:'#ffffff',give:{glucose:.6}},
  {id:'yeast',name:'Yeast',f:'alive',shelf:'powder',col:'#d9c592',give:{yeast:.5}},
  {id:'potato',name:'Potato pieces',f:'potato',shelf:'powder',col:'#f0e2a8',give:{Potato:1}},
  {id:'marble',name:'Marble chips',f:'CaCO₃',shelf:'powder',col:'#ece9e3',give:{CaCO3:1.2}},
  {id:'plaster',name:'Plaster of Paris',f:'CaSO₄·½H₂O',shelf:'powder',col:'#f5f3ee',give:{Plaster:1}},
  {id:'cuco3',name:'Basic copper carbonate',f:'Cu₂(OH)₂CO₃',shelf:'powder',col:'#3fa588',give:{CuCO3:1}},
  {id:'bluex',name:'Copper sulphate crystals',f:'CuSO₄·5H₂O',shelf:'powder',col:'#1766d6',warn:1,give:{CuSO4X:.6}},
  {id:'kmno4',name:'Potassium permanganate',f:'KMnO₄',shelf:'powder',col:'#3a1440',warn:1,give:{KMnO4s:.2}},
  {id:'sugar',name:'Sugar',f:'C₁₂H₂₂O₁₁',shelf:'powder',col:'#ffffff',give:{sugar:1}},
  {id:'alum',name:'Alum',f:'KAl(SO₄)₂·12H₂O',shelf:'powder',col:'#eef3f6',give:{alum:.6}},
  {id:'hcl',name:'Dilute hydrochloric acid',f:'HCl',shelf:'liquid',liq:'#dfe9ea',warn:1,give:{H2O:1,H:1.2,Cl:1.2}},
  {id:'h2so4d',name:'Dilute sulphuric acid',f:'H₂SO₄(aq)',shelf:'liquid',liq:'#dfe9ea',warn:1,give:{H2O:1,H:1.2,SO4:.6}},
  {id:'co2gas',name:'Carbon dioxide',f:'CO₂',shelf:'cupboard',liq:'#dfe8ea',gas:1,give:{CO2v:.8}},
  {id:'h2so4',name:'Concentrated sulphuric acid',f:'H₂SO₄',shelf:'cupboard',liq:'#e6e2c8',warn:1,give:{H2SO4c:1}},
  {id:'vinegar',name:'Vinegar',f:'CH₃COOH',shelf:'liquid',liq:'#f0e8cf',give:{H2O:1,HAc:1}},
  {id:'naoh',name:'Sodium hydroxide solution',f:'NaOH',shelf:'liquid',liq:'#dfe9ec',warn:1,give:{H2O:1,Na:1.2,OH:1.2}},
  {id:'ammonia',name:'Ammonia solution',f:'NH₃',shelf:'liquid',liq:'#dde9ea',warn:1,give:{H2O:1,NH3:1.5}},
  {id:'limewater',name:'Limewater',f:'Ca(OH)₂',shelf:'liquid',liq:'#dfe8ea',give:{H2O:1.4,Ca:.1,OH:.2}},
  {id:'peroxide',name:'Hydrogen peroxide',f:'H₂O₂',shelf:'liquid',liq:'#dbe8ee',warn:1,give:{H2O:1,H2O2:1}},
  {id:'cuso4',name:'Copper sulphate solution',f:'CuSO₄',shelf:'liquid',liq:'#1f8fe0',warn:1,give:{H2O:1,Cu:.5,SO4:.5}},
  {id:'fecl3',name:'Iron(III) chloride solution',f:'FeCl₃',shelf:'liquid',liq:'#c98a1d',give:{H2O:1,Fe3:.4,Cl:1.2}},
  {id:'feso4',name:'Iron(II) sulphate solution',f:'FeSO₄',shelf:'liquid',liq:'#bcd9b4',give:{H2O:1,Fe2:.4,SO4:.4}},
  {id:'agno3',name:'Silver nitrate solution',f:'AgNO₃',shelf:'liquid',liq:'#e3e9ec',warn:1,amber:1,give:{H2O:1,Ag:.5,NO3:.5}},
  {id:'kscn',name:'Potassium thiocyanate solution',f:'KSCN',shelf:'liquid',liq:'#dfe8ea',give:{H2O:1,K:.4,SCN:.4}},
  {id:'ki',name:'Potassium iodide solution',f:'KI',shelf:'liquid',liq:'#e4e8df',give:{H2O:1,K:.6,I:.6}},
  {id:'pbno3',name:'Lead nitrate solution',f:'Pb(NO₃)₂',shelf:'cupboard',liq:'#e1e8ea',warn:1,give:{H2O:1,Pb:.3,NO3:.6}},
  {id:'dichromate',name:'Potassium dichromate solution',f:'K₂Cr₂O₇',shelf:'cupboard',liq:'#f0700a',warn:1,give:{H2O:1,K:.4,Cr2O7:.2}},
  {id:'licl',name:'Lithium chloride solution',f:'LiCl',shelf:'liquid',liq:'#dfe8ea',give:{H2O:1,Li:.5,Cl:.5}},
  {id:'cacl2',name:'Calcium chloride solution',f:'CaCl₂',shelf:'liquid',liq:'#dfe8ea',give:{H2O:1,Ca:.5,Cl:1}},
  {id:'ethanol',name:'Ethanol',f:'C₂H₅OH',shelf:'liquid',liq:'#e2ebee',warn:1,give:{EtOH:1.2}},
  {id:'ethanoic',name:'Ethanoic acid',f:'CH₃COOH',shelf:'cupboard',liq:'#e6ebe8',warn:1,give:{HAcL:1}},
  {id:'fizzy',name:'Fizzy drink',f:'CO₂ + H₂O',shelf:'liquid',liq:'#f0b52a',give:{H2O:1.4,CO2aq:1,syrup:.2}},
  {id:'egg',name:'Egg white',f:'protein',shelf:'liquid',liq:'#ece9d8',give:{H2O:.8,protein:1}},
  {id:'benedict',name:"Benedict's reagent",f:'reagent',of:'CuSO₄ + sodium citrate + Na₂CO₃',shelf:'cupboard',liq:'#2f8fd8',warn:1,give:{H2O:1,Bened:.5,Na:.2,CO3:.1}},
  {id:'biuret',name:'Biuret reagent',f:'reagent',of:'CuSO₄ + NaOH + potassium sodium tartrate',shelf:'cupboard',liq:'#7db8e6',warn:1,give:{H2O:1,Biuret:.4,Na:.3,OH:.3}},
  {id:'soap',name:'Washing-up liquid',f:'soapy',shelf:'drops',liq:'#5fbf4a',give:{H2O:.1,soap:1}},
  {id:'phph',name:'Phenolphthalein',f:'indicator',shelf:'drops',liq:'#efe6ee',give:{H2O:.05,phph:1}},
  {id:'litmus',name:'Litmus',f:'indicator',shelf:'drops',liq:'#6a4a9c',give:{H2O:.05,litmus:1}},
  {id:'univ',name:'Universal indicator',f:'indicator',shelf:'drops',liq:'#3f9a3f',give:{H2O:.05,univ:1}},
  {id:'cabbage',name:'Red cabbage juice',f:'indicator',shelf:'drops',liq:'#7a3f9a',give:{H2O:.3,cabbage:1}},
  {id:'starch',name:'Starch solution',f:'(C₆H₁₀O₅)ₙ',shelf:'drops',liq:'#eeeeea',give:{H2O:.2,starch:1}},
];

const LAB='A real lab never does this.';
// Reaction rows, tried in order. needs/makes: units used and made. w: must be there but is not used up.
// un: blocked when present. rate: units a second (missing = at once). minT/maxT in °C. dry: no water.
// act: only when the player does this. fire: only while this is burning. head: gas waiting above the liquid.
// heat: warming per unit. fuse: seconds until it bangs. book: notebook page. t/why: what the caption says.
export const ROWS = [

  // --- things that go bang
  {id:'na-water',needs:{NaM:1},w:{H2O:.3},makes:{Na:1,OH:1,H2:.5},rate:.24,heat:40,fuse:2.3,bang:1,move:'dart',flame:'#ffb43a',t:'Sodium meets water',eq:'2Na + 2H₂O → 2NaOH + H₂',why:'Sodium rips water apart. The heat sets off the hydrogen it makes.',danger:'Sodium makes hydrogen that can catch fire, and it spits. In a real lab only a teacher does this, behind a screen, with eye protection.',book:'na-water'},
  {id:'k-water',needs:{KM:1},w:{H2O:.3},makes:{K:1,OH:1,H2:.5},rate:.5,heat:50,fuse:1.1,bang:1.35,move:'dart',flame:'#b98cff',t:'Potassium meets water',eq:'2K + 2H₂O → 2KOH + H₂',why:'Potassium holds its outer electron more loosely than sodium, so it lights at once, with a lilac flame.',danger:'Potassium makes hydrogen that catches fire at once and throws out potassium hydroxide, which burns skin and eyes. In a real lab only a teacher does this, behind a screen, with eye protection.',book:'k-water'},
  {id:'li-water',needs:{LiM:1},w:{H2O:.3},makes:{Li:1,OH:1,H2:.5},rate:.16,heat:14,move:'float',t:'Lithium meets water',eq:'2Li + 2H₂O → 2LiOH + H₂',why:'Same family as sodium, calmer: it floats and fizzes but does not catch fire.',danger:'The liquid left behind is caustic and burns skin and eyes. In a real lab only a teacher does this, behind a screen, with eye protection.',book:'li-water'},
  {id:'na-etoh',needs:{NaM:1},w:{EtOH:.3},makes:{Na:1,EtO:1,H2:.5},rate:.09,move:'sink',t:'Sodium in ethanol',eq:'2Na + 2C₂H₅OH → 2C₂H₅ONa + H₂',why:'Ethanol gives up hydrogen far more slowly than water, so sodium only fizzes.',danger:'Sodium can light its own hydrogen. Dry sand if it does, never water.'},
  {id:'k-etoh',needs:{KM:1},w:{EtOH:.3},makes:{K:1,EtO:1,H2:.5},rate:.2,move:'sink',t:'Potassium in ethanol',why:'It fizzes faster than sodium does, but ethanol is still much gentler than water.',danger:'Potassium can light its own hydrogen. Dry sand if it does, never water.',eq:'2K + 2C₂H₅OH → 2C₂H₅OK + H₂'},
  {id:'eto-w',q:1,needs:{EtO:1},w:{H2O:.05},makes:{OH:1,EtOH:1},rate:4,eq:'C₂H₅O⁻ + H₂O → C₂H₅OH + OH⁻'},
  {id:'eto-h',q:1,needs:{EtO:1,H:1},makes:{EtOH:1},rate:6,eq:'C₂H₅O⁻ + H⁺ → C₂H₅OH'},
  {id:'li-etoh',needs:{LiM:1},w:{EtOH:.3},makes:{Li:1,EtO:1,H2:.5},rate:.04,move:'sink',t:'Lithium in ethanol',why:'A slow stream of hydrogen bubbles.',danger:'The liquid left behind is caustic and burns skin and eyes. In a real lab only a teacher does this, behind a screen, with eye protection.',eq:'2Li + 2C₂H₅OH → 2C₂H₅OLi + H₂'},

  // --- chlorine
  {id:'na-cl2',needs:{NaM:2,Cl2:1},max:{H2O:.1},minT:60,makes:{NaCls:2,white:1.2},rate:.16,heat:60,flame:'#ffb01f',t:'Metal and poison gas make table salt',eq:'2Na + Cl₂ → 2NaCl',why:'Each sodium atom hands one electron to a chlorine atom, and the two cling together as salt.',danger:'Chlorine is a poison gas and burning sodium spits. In a real lab only a teacher does this, in a fume cupboard.',book:'salt-made'},
  {id:'na-cl2-lit',act:'lit',needs:{},w:{NaM:.02,Cl2:.02},max:{H2O:.1},makes:{},hot:140,t:'The sodium catches',why:'Now it is warm enough to burn in the chlorine.',danger:'Chlorine is a poison gas and burning sodium spits. In a real lab only a teacher does this, in a fume cupboard.'},
  {id:'fe-cl2',needs:{FeM:2,Cl2:3},dry:1,minT:200,makes:{Fe3:2,Cl:6,rust:.8},rate:.08,glow:1,t:'Iron glows in chlorine',eq:'2Fe + 3Cl₂ → 2FeCl₃',why:'Hot iron burns in chlorine to brown iron(III) chloride.',danger:'Chlorine is a poison gas. Fume cupboard only.'},
  {id:'mg-cl2',needs:{MgM:1,Cl2:1},dry:1,minT:300,makes:{Mg:1,Cl:2,white:.6},rate:.12,glow:1,t:'Magnesium burns in chlorine',why:'Hot magnesium gives its electrons to chlorine and leaves white magnesium chloride.',danger:'Chlorine is a poison gas. Fume cupboard only.',eq:'Mg + Cl₂ → MgCl₂'},
  {id:'cl2-lime',needs:{CaOH2:1,Cl2:1},max:{H2O:.6},makes:{Bleach:1},rate:.2,t:'Bleaching powder',eq:'2Cl₂ + 2Ca(OH)₂ → CaCl₂ + Ca(OCl)₂ + 2H₂O',why:'Slaked lime soaks up chlorine. The powder it makes whitens cloth and cleans drinking water.',danger:'Chlorine is a poison gas. Fume cupboard only.',book:'bleaching'},
  {id:'n1',needs:{H:1,OH:1},makes:{},heat:5,t:'Acid meets alkali',eq:'H⁺ + OH⁻ → H₂O',why:'They cancel out and leave a salt and water, a little warmer than before.'},
  {id:'cl2-in',nopower:1,needs:{Cl2:1},w:{H2O:.2},makes:{Cl2aq:1},rate:.25,t:'Chlorine water',eq:'Cl₂ + H₂O ⇌ HCl + HOCl',why:'Some chlorine dissolves and makes an acid and a bleach. Try a dye in it.',danger:'Chlorine is a poison gas. Fume cupboard only.',stink:'swimming pool: chlorine'},
  {id:'cl2-dye',needs:{},w:{Cl2aq:.05},anyw:['litmus','univ','cabbage'],makes:{},delay:.9,strip:1,t:'The colour is wiped out',why:'Chlorine water is an acid first and a bleach second: litmus goes red, then white.',danger:'Chlorine is a poison gas. Fume cupboard only.',book:'bleached'},
  {id:'cl2-i',needs:{Cl2aq:1,I:2},makes:{I2:1,Cl:2},rate:2,t:'Iodine is pushed out',eq:'Cl₂ + 2I⁻ → I₂ + 2Cl⁻',why:'Chlorine is more reactive than iodine and takes its electrons.',danger:'Chlorine is a poison gas. Fume cupboard only.'},
  {id:'cl2-fe2',needs:{Cl2aq:1,Fe2:2},makes:{Fe3:2,Cl:2},rate:2,t:'Pale green turns yellow',why:'Chlorine takes an electron from each iron(II).',danger:'Chlorine is a poison gas. Fume cupboard only.'},
  {id:'cl2-oh',needs:{Cl2aq:1,OH:2},makes:{Cl:1,OCl:1},rate:2,t:'Household bleach',eq:'Cl₂ + 2NaOH → NaCl + NaOCl + H₂O',why:'Alkali soaks up chlorine and holds it as bleach.'},
  {id:'cl2-perox',needs:{Cl2aq:1,H2O2:1},makes:{H:2,Cl:2,O2:1},rate:1,dull:1,t:'Bubbles of oxygen',why:'Chlorine and peroxide use each other up.'},
  {id:'ocl-h',needs:{OCl:1,H:2},makes:{Cl2:1},rate:.6,t:'The chlorine comes back',why:'Acid lets chlorine out of bleach.',danger:'This is why bleach and acid toilet cleaner must never meet. The gas is poisonous.',stink:'swimming pool: chlorine'},
  {id:'bleach-h',needs:{Bleach:1,H:4},makes:{Ca:1,Cl2:2},rate:.3,t:'The chlorine comes back',why:'Acid lets chlorine out of bleaching powder.',danger:'This is why bleach and acid toilet cleaner must never meet. The gas is poisonous.',stink:'swimming pool: chlorine',eq:'Ca(OCl)₂ + 4HCl → CaCl₂ + 2Cl₂ + 2H₂O'},
  {id:'ocl-a',needs:{OCl:1,HAc:2},makes:{Cl2:1,Ac:2},rate:.4,t:'The chlorine comes back',why:'Acid lets chlorine out of bleach.',danger:'This is why bleach and acid toilet cleaner must never meet. The gas is poisonous.',stink:'swimming pool: chlorine'},
  {id:'bleach-a',needs:{Bleach:1,HAc:4},makes:{Ca:1,Cl2:2,Ac:4},rate:.2,t:'The chlorine comes back',why:'Acid lets chlorine out of bleaching powder.',danger:'This is why bleach and acid toilet cleaner must never meet. The gas is poisonous.',stink:'swimming pool: chlorine'},

  // --- strong acid
  {id:'sugar-acid',needs:{sugar:1,H2SO4c:.6},max:{H2O:.35},makes:{C:1,steam:1,SO2:.1},rate:.32,heat:90,delay:1.3,move:'snake',t:'The black snake',eq:'C₁₂H₂₂O₁₁ → 12C + 11H₂O (dehydration step only)',why:'Strong acid pulls the water out of sugar. What is left is carbon, puffed up by steam.',danger:'The fumes sting, and the acid burns skin and eyes. In a real lab only a teacher does this, in a fume cupboard, with goggles and gloves.',book:'snake'},
  {id:'salt-acid',needs:{NaCls:1,H2SO4c:1},max:{H2O:.35},makes:{Na:1,H:1,SO4:1,HClg:1},rate:.2,t:'Steamy, choking fumes',why:'Strong acid drives hydrogen chloride gas out of salt. It smokes in damp air.',danger:'It burns the nose and lungs. Fume cupboard only. Concentrated acid burns skin and eyes. Goggles and gloves. In a real lab only a teacher does this, in a fume cupboard.',stink:'sharp and choking: hydrogen chloride',book:'hcl-gas',eq:'NaCl + H₂SO₄ → NaHSO₄ + HCl'},
  {id:'blue-dry',needs:{CuSO4X:1},w:{H2SO4c:.3},max:{H2O:.35},makes:{CuSO4A:1},rate:.2,t:'Blue crystals go white',why:'The acid takes the water that was locked inside the crystals. Without it the blue is gone.'},
  {id:'conc-cuco3',needs:{CuCO3:1,H2SO4c:1},max:{H2O:.2},makes:{Cu:1,SO4:1,CO2:1,H2O:.2},rate:.2,t:'Fizz',why:'Acid breaks the carbonate and carbon dioxide comes off.',eq:'Cu₂(OH)₂CO₃ + 2H₂SO₄ → 2CuSO₄ + 3H₂O + CO₂'},
  {id:'conc-bicarb',needs:{NaHCO3s:1,H2SO4c:.5},max:{H2O:.2},makes:{Na:1,SO4:.5,CO2:1,H2O:.2},rate:.8,heat:30,t:'Furious fizz',why:'Acid breaks the bicarbonate and carbon dioxide rushes out.',eq:'2NaHCO₃ + H₂SO₄ → Na₂SO₄ + 2H₂O + 2CO₂'},
  {id:'conc-metal',needs:{CuM:1,H2SO4c:2},max:{H2O:.35},minT:90,makes:{Cu:1,SO4:1,SO2:1,H2O:.2},rate:.12,t:'Hot strong acid and copper give copper sulphate and choking sulphur dioxide',why:'',danger:'Choking gas. Fume cupboard only.',stink:'struck matches: sulphur dioxide',eq:'Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O'},
  {id:'dilute',needs:{H2SO4c:1},w:{H2O:.02},makes:{H:2,SO4:1},heat:42,t:'Strong acid into water',why:'Mixing gives out a lot of heat. Acid goes into water, never the other way round.',eq:'H₂SO₄ → 2H⁺ + SO₄²⁻'},

  // --- ethanol and friends
  {id:'ester',needs:{EtOH:1,HAcL:1},w:{H2SO4c:.1},minT:46,makes:{Ester:1.8,fruit:1.4},rate:.05,t:'A smell of pear drops',eq:'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O',why:'An acid and an alcohol join into an ester. Many fruit smells are esters. The strong acid only helps.',danger:'Warm it in a hot bath. Over a flame the ethanol vapour catches fire.',stink:'pear drops: an ester',nice:1,book:'ester',max:{Ester:1.15}},
  {id:'iodoform',needs:{I2:1,OH:1.2},w:{EtOH:.2},minT:40,makes:{CHI3:.5,I:1},rate:.1,t:'Yellow crystals that smell of hospitals',eq:'C₂H₅OH + 4I₂ + 6NaOH → CHI₃ + HCOONa + 5NaI + 5H₂O',why:'Iodine, alkali and ethanol make iodoform. Surgeons once dusted wounds with it.',stink:'old hospital: iodoform',nice:1,book:'iodoform',also:{I2:'IO3',OH:0}},
  {id:'blue-over',needs:{CuSO4A:1},dry:1,minT:660,makes:{CuOs:1,SO3:.5},rate:.1,t:'Overheated',why:'The white powder has broken down into black copper oxide.',ruin:1,eq:'CuSO₄ → CuO + SO₃',danger:'The fumes choke. Fume cupboard only.'},

  // --- neutralising (quiet)
  {id:'n2',needs:{HAc:1,OH:1},makes:{Ac:1},heat:4,t:'Vinegar meets alkali',why:'They cancel out and leave a salt called an acetate, and water.'},
  {id:'n3',needs:{H:1,NH3:1},makes:{NH4:1},heat:4,t:'Acid meets ammonia',why:'They cancel out and leave an ammonium salt. The smell goes too.'},
  {id:'n4',needs:{HAc:1,NH3:1},makes:{NH4:1,Ac:1},heat:3,t:'Vinegar meets ammonia',why:'They cancel out and leave an ammonium salt. Both smells go.'},
  {id:'n5',needs:{H:1,Ac:1},makes:{HAc:1},q:1},
  {id:'n6',needs:{NH4:1,OH:1},makes:{NH3:1},t:'Ammonia is set free',eq:'NH₄⁺ + OH⁻ → NH₃ + H₂O',why:'A strong alkali pushes ammonia out of its salts.',stink:'sharp and stinging: ammonia',danger:'It burns the eyes and throat. Fume cupboard only.'},
  {id:'c1',needs:{HCO3:1,H:1},makes:{CO2:1},rate:3,t:'Fizz',eq:'HCO₃⁻ + H⁺ → H₂O + CO₂',why:'Acid breaks up the carbonate. The bubbles are carbon dioxide.',book:'volcano'},
  {id:'c2',needs:{HCO3:1,HAc:1},makes:{Ac:1,CO2:1},rate:1.4,heat:-6,t:'Volcano',eq:'NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂',why:'Vinegar breaks up baking soda and carbon dioxide rushes out. It even gets colder.',book:'volcano'},
  {id:'c3',needs:{CO3:1,H:2},makes:{CO2:1},rate:2,t:'Fizz',why:'Acid breaks up the carbonate. The bubbles are carbon dioxide.'},
  {id:'c4',needs:{CO3:1,HAc:2},makes:{Ac:2,CO2:1},rate:1,t:'Fizz',eq:'2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂',why:'Acid breaks up the carbonate. The bubbles are carbon dioxide.'},
  {id:'c5',needs:{HCO3:1,OH:1},makes:{CO3:1},q:1},
  {id:'c6',needs:{CO2aq:1,OH:2},makes:{CO3:1},q:1},
  {id:'c7',needs:{CO2aq:1,NH3:1},makes:{NH4:1,HCO3:1},dull:1,t:'Ammonia soaks up carbon dioxide',why:'The two make ammonium hydrogencarbonate, which stays dissolved.'},
  {id:'c8',needs:{CO2aq:1,CO3:1},makes:{HCO3:2},q:1},
  {id:'lime-clear',needs:{CaCO3p:1,CO2aq:1},makes:{Ca:1,HCO3:2},rate:.03,min:{CO2aq:.06},t:'Milky turns clear again',eq:'CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂',why:'Extra carbon dioxide turns the chalk into calcium hydrogencarbonate, which dissolves. Hard water is made this way.',book:'hard-water'},
  {id:'fizz-solid',needs:{CO2aq:1},act:'shake',makes:{CO2:1},rate:1.6,t:'Shaken fizzy drink',eq:'H₂CO₃ ⇌ CO₂ + H₂O',why:'Shaking gives the gas thousands of tiny bubbles to escape into, so it all leaves at once.',book:'shake',move:'gush'},
  {id:'fizz-warm',needs:{CO2aq:1},minT:45,makes:{CO2:1},rate:.25,t:'The gas leaves',why:'Warm water holds less gas than cold water.'},
  {id:'fizz-slow',needs:{CO2aq:1},min:{CO2aq:.3},makes:{CO2:1},rate:.02,q:1},

  // --- carbonates and acid
  {id:'marble-h',needs:{CaCO3:1,H:2},makes:{Ca:1,CO2:1},rate:.16,t:'Marble fizzes',eq:'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂',why:'Acid eats marble and gives off carbon dioxide. Acid rain does this to statues.',book:'marble'},
  {id:'marble-a',needs:{CaCO3:1,HAc:2},makes:{Ca:1,Ac:2,CO2:1},rate:.04,t:'Marble fizzes slowly',eq:'CaCO₃ + 2CH₃COOH → (CH₃COO)₂Ca + H₂O + CO₂',why:'Vinegar is a weak acid, so the same reaction takes its time.',book:'marble'},
  {id:'chalk-h',needs:{CaCO3p:1,H:2},makes:{Ca:1,CO2:1},rate:.5,t:'The cloud clears',why:'Acid dissolves the fine chalk.'},
  {id:'chalk-a',needs:{CaCO3p:1,HAc:2},makes:{Ca:1,Ac:2,CO2:1},rate:.3,t:'The cloud clears',why:'Vinegar dissolves the fine chalk.'},
  {id:'cuco3-h',needs:{CuCO3:1,H:2},makes:{Cu:1,CO2:1},rate:.3,t:'Green powder, blue liquid',eq:'Cu₂(OH)₂CO₃ + 4HCl → 2CuCl₂ + 3H₂O + CO₂',why:'Acid fizzes the carbonate away and leaves copper(II) ions in the water.',book:'cuco3-acid',also:{CuCO3:'CuCO3p'}},
  {id:'cuco3-a',needs:{CuCO3:1,HAc:2},makes:{Cu:1,Ac:2,CO2:1},rate:.08,t:'Green powder, blue liquid',why:'Vinegar does it too, only slower.',book:'cuco3-acid',also:{CuCO3:'CuCO3p'}},
  {id:'fes-h',needs:{FeS:1,H:2},makes:{Fe2:1,H2S:1},rate:.13,t:'Rotten eggs',eq:'FeS + 2HCl → FeCl₂ + H₂S',why:'Acid frees hydrogen sulphide, the same gas that rotting eggs give off.',danger:'It is poisonous, and at high levels you stop smelling it. Fume cupboard only.',stink:'rotten eggs: hydrogen sulphide',book:'h2s'},

  // --- metals and acid
  {id:'mg-h',needs:{MgM:1,H:2},makes:{Mg:1,H2:1},rate:.34,heat:30,t:'Magnesium races',eq:'Mg + 2HCl → MgCl₂ + H₂',why:'Magnesium gives its electrons to the acid quickly. The bubbles are hydrogen.',book:'metal-acid',danger:'Hydrogen burns. In a real lab only a teacher lights it, from a small test tube held mouth down.'},
  {id:'zn-h',needs:{ZnM:1,H:2},makes:{Zn:1,H2:1},rate:.14,heat:12,t:'Zinc fizzes',eq:'Zn + 2HCl → ZnCl₂ + H₂',why:'The metal pushes hydrogen out of the acid.',danger:'Hydrogen burns. In a real lab only a teacher lights it, from a small test tube held mouth down.',book:'metal-acid'},
  {id:'fe-h',needs:{FeM:1,H:2},makes:{Fe2:1,H2:1},rate:.05,t:'Iron fizzes slowly',eq:'Fe + 2HCl → FeCl₂ + H₂',why:'Iron is less eager than zinc, so the bubbles come slowly and the water turns faintly green.',book:'metal-acid'},
  {id:'mg-a',needs:{MgM:1,HAc:2},makes:{Mg:1,Ac:2,H2:1},rate:.12,t:'Magnesium in vinegar',why:'Weak acid, same gas: hydrogen, a little slower.',book:'metal-acid'},
  {id:'zn-a',needs:{ZnM:1,HAc:2},makes:{Zn:1,Ac:2,H2:1},rate:.015,t:'Zinc in vinegar',why:'A few lazy bubbles of hydrogen.'},
  {id:'fe-a',needs:{FeM:1,HAc:2},makes:{Fe2:1,Ac:2,H2:1},rate:.008,t:'Iron in vinegar',why:'Barely a bubble. Leave it for days and the vinegar eats the iron.'},

  // --- one metal pushes out another
  {id:'mg-cu',needs:{MgM:1,Cu:1},makes:{Mg:1,CuM:1},rate:.16,heat:30,t:'Copper appears',why:'Magnesium pushes copper out of the water. The blue fades as copper leaves.',book:'plating',eq:'Mg + Cu²⁺ → Mg²⁺ + Cu'},
  {id:'zn-cu',needs:{ZnM:1,Cu:1},makes:{Zn:1,CuM:1},rate:.09,heat:18,t:'Copper appears',eq:'Zn + CuSO₄ → ZnSO₄ + Cu',why:'Zinc pushes copper out of the water. The blue fades as copper leaves.',book:'plating'},
  {id:'fe-cu',needs:{FeM:1,Cu:1},makes:{Fe2:1,CuM:1},rate:.09,heat:10,t:'Iron turns to copper colour',eq:'Fe + CuSO₄ → FeSO₄ + Cu',why:'Iron goes into the water and copper comes out onto the iron. Blue fades to pale green.',book:'plating'},
  {id:'mg-pb',needs:{MgM:1,Pb:1},makes:{Mg:1,PbM:1},rate:.08,t:'Grey lead appears',why:'Magnesium is more reactive, so lead is pushed out as metal.'},
  {id:'zn-pb',needs:{ZnM:1,Pb:1},makes:{Zn:1,PbM:1},rate:.05,t:'A lead tree',why:'Zinc is more reactive, so lead grows on it as grey feathers.'},
  {id:'mg-fe',needs:{MgM:1,Fe3:2},makes:{Mg:1,Fe2:2},rate:.1,eq:'Mg + 2Fe³⁺ → Mg²⁺ + 2Fe²⁺',t:'Yellow fades to pale green',why:'Magnesium gives electrons to iron(III), which becomes iron(II).'},
  {id:'zn-fe',needs:{ZnM:1,Fe3:2},makes:{Zn:1,Fe2:2},rate:.05,t:'Yellow fades to pale green',why:'The metal hands electrons to the iron and turns iron(III) into iron(II).',eq:'Zn + 2Fe³⁺ → Zn²⁺ + 2Fe²⁺'},
  {id:'fe-fe',needs:{FeM:1,Fe3:2},makes:{Fe2:3},rate:.04,t:'Yellow fades to pale green',why:'Iron metal turns iron(III) into iron(II), which is pale green.'},
  {id:'zn-i2',any:['ZnM','MgM','FeM'],needs:{I2:1},makes:{I:2},rate:.05,q:1},

  // --- copper
  {id:'cu-nh3-a',needs:{Cu:1,NH3:2},makes:{CuOH2:1,NH4:2},t:'Pale blue, then watch',why:'A little ammonia makes solid copper hydroxide. Add more.',eq:'Cu²⁺ + 2NH₃ + 2H₂O → Cu(OH)₂ + 2NH₄⁺'},
  {id:'cu-nh3',needs:{CuOH2:1,NH3:2},makes:{CuNH3:1,OH:2},rate:.6,t:'Royal blue',eq:'Cu(OH)₂ + 4NH₃ → [Cu(NH₃)₄]²⁺ + 2OH⁻',why:'Four ammonias wrap round each copper and the pale blue turns deep royal blue.',book:'royal-blue'},
  {id:'cunh3-h',needs:{CuNH3:1,H:4},makes:{Cu:1,NH4:4},rate:2,t:'Royal blue fades',why:'Acid steals the ammonia back.'},
  {id:'cu-oh',needs:{Cu:1,OH:2},makes:{CuOH2:1},t:'Pale blue jelly',eq:'Cu²⁺ + 2OH⁻ → Cu(OH)₂',why:'Copper hydroxide does not dissolve, so it falls out as a pale blue solid.',book:'cu-jelly'},
  {id:'cuoh-hot',needs:{CuOH2:1},minT:78,makes:{CuO:1},rate:.15,t:'Blue turns black',eq:'Cu(OH)₂ → CuO + H₂O',why:'Heat drives water out of copper hydroxide and leaves black copper oxide.',book:'blue-black'},
  {id:'cuoh-h',needs:{CuOH2:1,H:2},makes:{Cu:1},rate:1.5,t:'It dissolves',why:'Acid turns the solid back into blue copper(II) ions in the water.'},
  {id:'cuoh-a',needs:{CuOH2:1,HAc:2},makes:{Cu:1,Ac:2},rate:.8,t:'Pale blue solid dissolves in vinegar to give blue copper(II) acetate',why:'',dull:1},
  {id:'cuo-h',needs:{CuO:1,H:2},makes:{Cu:1},rate:.05,t:'Black powder, blue liquid',why:'Acid slowly dissolves copper oxide. Warm it to go faster.',also:{CuO:'CuOs'},eq:'CuO + 2H⁺ → Cu²⁺ + H₂O'},
  {id:'cu-co3',needs:{Cu:1,CO3:1},makes:{CuCO3p:1},t:'Blue-green cloud',why:'Basic copper carbonate does not dissolve, so it clouds the water.',eq:'2Cu²⁺ + CO₃²⁻ + 2OH⁻ → Cu₂(OH)₂CO₃'},
  {id:'cu-hco3',needs:{Cu:1,HCO3:2},makes:{CuCO3p:1,CO2:1},rate:.6,t:'Fizz and a blue-green cloud',why:'Basic copper carbonate falls out and carbon dioxide leaves.',eq:'2Cu²⁺ + 2HCO₃⁻ + H₂O → Cu₂(OH)₂CO₃ + CO₂ + 2H⁺'},
  {id:'cu-i',needs:{Cu:1,I:2},makes:{CuI:1,I2:.5},rate:2,t:'Blue turns muddy brown',why:'Iodide gives electrons to the copper. That frees brown iodine and leaves a pale solid.',book:'cu-iodide',eq:'2Cu²⁺ + 4I⁻ → 2CuI + I₂'},
  {id:'cu-scn',needs:{Cu:1,SCN:2},makes:{CuSCN2:1},t:'A white solid',why:'Copper(II) and thiocyanate give white copper(I) thiocyanate.',eq:'2Cu²⁺ + 4SCN⁻ → 2CuSCN + (SCN)₂'},
  {id:'cu-h2s',needs:{Cu:1,H2Saq:1},makes:{CuS:1,H:2},t:'Black at once',eq:'Cu²⁺ + H₂S → CuS + 2H⁺',why:'Copper grabs the sulphur and falls out as black copper sulphide.',book:'black-sulphide'},
  {id:'cu-etoh',needs:{Cu:1,SO4:1},w:{EtOH:.9},frac:{EtOH:.45},makes:{CuSO4X:1},rate:.3,t:'Blue crystals fall out',why:'Copper sulphate dissolves in water but hardly at all in ethanol.'},

  // --- iron
  {id:'fe-scn',needs:{Fe3:1,SCN:1},makes:{FeSCN:1},t:'Blood red',eq:'Fe³⁺ + SCN⁻ → [Fe(SCN)]²⁺',why:'Iron and thiocyanate make a deep red complex.',book:'blood'},
  {id:'fescn-oh',needs:{FeSCN:1,OH:3},makes:{FeOH3:1,SCN:1},t:'The red breaks',why:'Alkali takes the iron away as rust-brown solid.'},
  {id:'fescn-nh3',needs:{FeSCN:1,NH3:3},makes:{FeOH3:1,SCN:1,NH4:3},dull:1,t:'Red turns to rust brown',why:'Ammonia takes the iron and iron(III) hydroxide falls out.'},
  {id:'fe3-oh',needs:{Fe3:1,OH:3},makes:{FeOH3:1},t:'Rust, made in a second',eq:'Fe³⁺ + 3OH⁻ → Fe(OH)₃',why:'Iron(III) hydroxide does not dissolve. It is close cousin to rust.',book:'rust'},
  {id:'fe3-nh3',needs:{Fe3:1,NH3:3},makes:{FeOH3:1,NH4:3},t:'Rust, made in a second',why:'Ammonia makes the water alkaline and iron(III) hydroxide falls out.',book:'rust'},
  {id:'fe3-hco3',needs:{Fe3:1,HCO3:3},makes:{FeOH3:1,CO2:3},rate:.8,t:'Fizz and rust',why:'Iron(III) is acidic enough to fizz with baking soda, and it falls out rust brown.',book:'rust'},
  {id:'fe3-co3',needs:{Fe3:1,CO3:1.5},makes:{FeOH3:1,CO2:1.5},rate:.8,q:1},
  {id:'feoh3-h',needs:{FeOH3:1,H:3},makes:{Fe3:1},rate:.6,t:'The rust dissolves',why:'Acid is how rust removers work.'},
  {id:'fe3-i',needs:{Fe3:1,I:1},makes:{Fe2:1,I2:.5},rate:1.5,t:'Iodine is set free',why:'Iron(III) takes an electron from iodide and brown iodine appears.'},
  {id:'fe3-h2s',needs:{Fe3:2,H2Saq:1},makes:{Fe2:2,Sp:1,H:2},t:'Milky sulphur',why:'Iron(III) turns the gas into fine sulphur.'},
  {id:'fe2-perox',needs:{Fe2:2,H2O2:1,H:2},makes:{Fe3:2},rate:.5,t:'Pale green turns yellow',eq:'2Fe²⁺ + H₂O₂ + 2H⁺ → 2Fe³⁺ + 2H₂O',why:'Peroxide takes an electron from iron(II) and makes iron(III).',book:'iron-yellow'},
  {id:'fe2-perox-n',needs:{Fe2:2,H2O2:1},makes:{Fe3:1.3,FeOH3:.7},rate:.3,t:'Pale green turns rusty',why:'Peroxide takes an electron from iron(II). With no acid about, some falls out as brown iron(III) hydroxide.'},
  {id:'fe2-oh',needs:{Fe2:1,OH:2},makes:{FeOH2:1},t:'Dirty green solid',eq:'Fe²⁺ + 2OH⁻ → Fe(OH)₂',why:'Iron(II) hydroxide is green. Leave it in air and it goes rusty.'},
  {id:'fe2-nh3',needs:{Fe2:1,NH3:2},makes:{FeOH2:1,NH4:2},t:'Dirty green solid',why:'Iron(II) hydroxide is green. Leave it in air and it goes rusty.'},
  {id:'fe2-co3',needs:{Fe2:1,CO3:1},makes:{FeCO3:1},q:1},
  {id:'fe2-hco3',needs:{Fe2:1,HCO3:2},makes:{FeCO3:1,CO2:1},rate:.5,q:1},
  {id:'feoh2-air',needs:{FeOH2:1},makes:{FeOH3:1},rate:.012,q:1},
  {id:'feoh2-h',needs:{FeOH2:1,H:2},makes:{Fe2:1},q:1},

  // --- chromium
  {id:'cr-pb',needs:{CrO4:1,Pb:1},makes:{PbCrO4:1},t:'Chrome yellow',why:'Lead chromate does not dissolve. It once coloured school buses and paintings of sunflowers.',danger:'Lead and chromium are both poisonous. Gloves, and no sink.',eq:'Pb²⁺ + CrO₄²⁻ → PbCrO₄'},
  {id:'cr2-pb',needs:{Cr2O7:1,Pb:2},makes:{PbCrO4:2,H:2},t:'Chrome yellow',why:'Lead chromate does not dissolve. It once coloured school buses and paintings of sunflowers.',danger:'Lead and chromium are both poisonous. Gloves, and no sink.',eq:'2Pb²⁺ + Cr₂O₇²⁻ + H₂O → 2PbCrO₄ + 2H⁺'},
  {id:'cr-ag',needs:{CrO4:1,Ag:2},makes:{Ag2CrO4:1},t:'Brick red solid',why:'Silver chromate does not dissolve.',eq:'2Ag⁺ + CrO₄²⁻ → Ag₂CrO₄'},
  {id:'cr2-ag',needs:{Cr2O7:1,Ag:4},makes:{Ag2CrO4:2,H:2},t:'Brick red solid',why:'A red silver salt falls out.',eq:'4Ag⁺ + Cr₂O₇²⁻ + H₂O → 2Ag₂CrO₄ + 2H⁺'},
  {id:'cr-oh',needs:{Cr2O7:1,OH:2},makes:{CrO4:2},t:'Orange turns yellow',eq:'Cr₂O₇²⁻ + 2OH⁻ ⇌ 2CrO₄²⁻ + H₂O',why:'Alkali splits orange dichromate into yellow chromate. Acid turns it back.'},
  {id:'cr-h',needs:{CrO4:2,H:2},makes:{Cr2O7:1},t:'Yellow turns orange',why:'Acid joins yellow chromate back into orange dichromate.'},
  {id:'cr-fe',needs:{Cr2O7:1,Fe2:6,H:14},makes:{Cr3:2,Fe3:6},t:'Orange turns green',why:'Iron(II) hands electrons to the chromium, which goes green.',book:'orange-green'},
  {id:'cr-so2',needs:{Cr2O7:1,SO2aq:3},makes:{Cr3:2,SO4:3},t:'Orange turns green',why:'This is a test for sulphur dioxide.',book:'orange-green'},
  {id:'cr-i',needs:{Cr2O7:1,I:6,H:14},makes:{Cr3:2,I2:3},rate:1,t:'Iodine is set free',why:'Dichromate takes electrons from iodide.'},
  {id:'cr-perox',needs:{Cr2O7:1,H2O2:3,H:8},makes:{Cr3:2,O2:3},rate:.2,t:'Orange turns green',why:'Peroxide hands electrons to the chromium. A deep blue flashes past on the way.',book:'orange-green'},
  {id:'cr-etoh',needs:{Cr2O7:1,H:8},w:{EtOH:.2},makes:{Cr3:2},rate:.05,t:'Orange turns green',eq:'2Cr₂O₇²⁻ + 3C₂H₅OH + 16H⁺ → 4Cr³⁺ + 3CH₃COOH + 11H₂O',why:'Alcohol hands electrons to the chromium. The Breathalyzer worked this way.',danger:'Dichromate is poisonous and can cause cancer. Gloves, and no sink. In a real lab only a teacher handles it.',book:'orange-green'},
  {id:'cr3-oh',needs:{Cr3:1,OH:3},makes:{CrOH3:1},t:'Grey-green jelly',why:'Chromium hydroxide does not dissolve in water.'},
  {id:'cr3-nh3',needs:{Cr3:1,NH3:3},makes:{CrOH3:1,NH4:3},t:'Grey-green jelly',why:'Chromium hydroxide does not dissolve in water.'},
  {id:'croh-ex',needs:{CrOH3:1,OH:1},min:{OH:.4},makes:{CrOH4:1},rate:.3,q:1},
  {id:'croh-h',needs:{CrOH3:1,H:3},makes:{Cr3:1},q:1},

  // --- lead
  {id:'pb-i',needs:{Pb:1,I:2},makes:{PbI2:1},t:'Sudden yellow',eq:'Pb²⁺ + 2I⁻ → PbI₂',why:'Two clear liquids make bright yellow lead iodide. Heat it until it clears, then let it cool.',danger:'Lead is poisonous. Gloves, and no sink.',book:'yellow'},
  {id:'pbi2-hot',needs:{PbI2:1},minT:62,w:{H2O:1.5},makes:{PbI2aq:1},rate:.14,t:'The yellow vanishes',why:'Lead iodide dissolves in hot water and has no colour there. Now let it cool.',danger:'Lead is poisonous. Gloves, and no sink.'},
  {id:'pbi2x-hot',needs:{PbI2X:1},minT:62,w:{H2O:1.5},makes:{PbI2aq:1},rate:.14,t:'The gold plates vanish',why:'',dull:1,danger:'Lead is poisonous. Gloves, and no sink.'},
  {id:'golden',needs:{PbI2aq:1},maxT:62,makes:{PbI2X:1},rate:.05,t:'Golden rain',why:'As the water cools it cannot hold the lead iodide, which falls as glittering gold plates.',danger:'Lead is poisonous. Gloves, and no sink.',book:'golden'},
  {id:'pb-h2s',needs:{Pb:1,H2Saq:1},makes:{PbS:1,H:2},t:'Black at once',why:'Lead grabs the sulphur. Damp lead acetate paper is the old test for this gas.',danger:'Lead is poisonous. Gloves, and no sink.',book:'black-sulphide',eq:'Pb²⁺ + H₂S → PbS + 2H⁺'},
  {id:'pb-so4',needs:{Pb:1,SO4:1},makes:{PbSO4:1},t:'Dense white',why:'Lead sulphate does not dissolve. It is what coats the plates of a flat car battery.',danger:'Lead is poisonous. Gloves, and no sink.',eq:'Pb²⁺ + SO₄²⁻ → PbSO₄'},
  {id:'pb-cl',needs:{Pb:1,Cl:2},makes:{PbCl2:1},t:'White solid',why:'Lead chloride dissolves only a little in cold water, much more in hot.',danger:'Lead is poisonous. Gloves, and no sink.',eq:'Pb²⁺ + 2Cl⁻ → PbCl₂'},
  {id:'pbcl2-i',needs:{PbCl2:1,I:2},makes:{PbI2:1,Cl:2},rate:.4,t:'White turns yellow',why:'Lead iodide dissolves even less than lead chloride, so the lead changes partner.',danger:'Lead is poisonous. Gloves, and no sink.',book:'yellow',eq:'PbCl₂ + 2I⁻ → PbI₂ + 2Cl⁻'},
  {id:'pbcl2-hot',needs:{PbCl2:1},minT:82,w:{H2O:1.5},makes:{Pb:1,Cl:2},rate:.15,t:'It dissolves when hot',why:'Lead chloride dissolves in hot water and comes back as it cools.',eq:'PbCl₂ → Pb²⁺ + 2Cl⁻'},
  {id:'pb-co3',needs:{Pb:1,CO3:1},makes:{PbCO3:1},t:'White solid',why:'Lead carbonate does not dissolve. Painters once used basic lead carbonate, called white lead, as paint.',danger:'Lead is poisonous. Gloves, and no sink.'},
  {id:'pb-hco3',needs:{Pb:1,HCO3:2},makes:{PbCO3:1,CO2:1},rate:.6,t:'White solid',why:'Lead carbonate does not dissolve. Painters once used basic lead carbonate, called white lead, as paint.',danger:'Lead is poisonous. Gloves, and no sink.',eq:'Pb²⁺ + 2HCO₃⁻ → PbCO₃ + CO₂ + H₂O'},
  {id:'pb-scn',needs:{Pb:1,SCN:2},makes:{PbSCN2:1},t:'White solid',why:'Lead thiocyanate hardly dissolves.',danger:'Lead is poisonous. Gloves, and no sink.',eq:'Pb²⁺ + 2SCN⁻ → Pb(SCN)₂'},
  {id:'pboh-ex',needs:{PbOH2:1,OH:1},makes:{PbOH4:1},rate:.4,t:'It dissolves in more alkali',why:'Lead hydroxide reacts with acid and with alkali. Few hydroxides do both.',danger:'Lead is poisonous. Gloves, and no sink.',eq:'Pb(OH)₂ + OH⁻ → [Pb(OH)₃]⁻'},
  {id:'pb-oh',needs:{Pb:1,OH:2},makes:{PbOH2:1},t:'White solid',eq:'Pb²⁺ + 2OH⁻ → Pb(OH)₂',why:'Lead hydroxide falls out. More alkali dissolves it again.',danger:'Lead is poisonous. Gloves, and no sink.'},
  {id:'pb-nh3',needs:{Pb:1,NH3:2},makes:{PbOH2:1,NH4:2},t:'White solid',why:'Lead hydroxide falls out.',danger:'Lead is poisonous. Gloves, and no sink.',eq:'Pb²⁺ + 2NH₃ + 2H₂O → Pb(OH)₂ + 2NH₄⁺'},
  {id:'pboh-a',needs:{PbOH2:1,HAc:2},makes:{Pb:1,Ac:2},rate:.5,t:'White solid dissolves in vinegar, giving colourless lead acetate',why:'',eq:'Pb(OH)₂ + 2CH₃COOH → Pb(CH₃COO)₂ + 2H₂O',danger:'Lead is poisonous. Gloves, and no sink.',dull:1},
  {id:'feoh2-a',needs:{FeOH2:1,HAc:2},makes:{Fe2:1,Ac:2},rate:.5,t:'Pale green solid dissolves in vinegar to give iron(II) acetate',why:'',dull:1,eq:'Fe(OH)₂ + 2CH₃COOH → Fe(CH₃COO)₂ + 2H₂O'},
  {id:'cr-a',needs:{CrO4:2,HAc:2},makes:{Cr2O7:1,Ac:2},t:'Yellow turns orange',why:'Vinegar is acid enough, but slowly.',eq:'2CrO₄²⁻ + 2CH₃COOH → Cr₂O₇²⁻ + 2CH₃COO⁻ + H₂O',rate:.12},
  {id:'pboh-h',needs:{PbOH2:1,H:2},makes:{Pb:1},eq:'Pb(OH)₂ + 2H⁺ → Pb²⁺ + 2H₂O',t:'White solid dissolves in acid to give colourless lead(II) ions',why:'',dull:1,danger:'Lead is poisonous. Gloves, and no sink.'},
  {id:'pboh4-h',needs:{PbOH4:1,H:1},makes:{PbOH2:1},t:'Clear liquid clouds white as acid goes in: lead hydroxide falls out',why:'',dull:1,danger:'Lead is poisonous. Gloves, and no sink.'},

  // --- silver
  {id:'ag-i',needs:{Ag:1,I:1},makes:{AgI:1},t:'Pale yellow solid',eq:'Ag⁺ + I⁻ → AgI',why:'Silver iodide. Silver salts turn dark in light, which is how film photographs began.'},
  {id:'ag-cl',needs:{Ag:1,Cl:1},makes:{AgCl:1},t:'White curds',eq:'Ag⁺ + Cl⁻ → AgCl',why:'Silver chloride does not dissolve. This finds salt in water, even in tap water.',book:'curds'},
  {id:'agcl-i',needs:{AgCl:1,I:1},makes:{AgI:1,Cl:1},rate:.4,t:'White turns pale yellow',why:'Silver iodide dissolves even less than silver chloride, so the silver changes partner.'},
  {id:'agscn-i',needs:{AgSCN:1,I:1},makes:{AgI:1,SCN:1},rate:.4,t:'White turns pale yellow',why:'Silver iodide dissolves even less than silver thiocyanate, so the silver changes partner.',eq:'AgSCN + I⁻ → AgI + SCN⁻'},
  {id:'ag-scn',needs:{Ag:1,SCN:1},makes:{AgSCN:1},t:'White solid',why:'Silver thiocyanate does not dissolve.'},
  {id:'ag-h2s',needs:{Ag:2,H2Saq:1},makes:{Ag2S:1,H:2},t:'Black at once',why:'Silver sulphide. The same thing tarnishes silver spoons.',book:'black-sulphide',eq:'2Ag⁺ + H₂S → Ag₂S + 2H⁺'},
  {id:'ag-oh',needs:{Ag:2,OH:2},makes:{Ag2O:1},t:'Brown solid',eq:'2Ag⁺ + 2OH⁻ → Ag₂O + H₂O',why:'Silver hydroxide falls apart at once and leaves brown silver oxide.'},
  {id:'ag2o-h',needs:{Ag2O:1,H:2},makes:{Ag:2},rate:.5,eq:'Ag₂O + 2H⁺ → 2Ag⁺ + H₂O',t:'Brown solid dissolves in acid to give silver(I) ions',why:'',dull:1},
  {id:'ag-co3',needs:{Ag:2,CO3:1},makes:{Ag2CO3:1},t:'Pale yellow solid',why:'Silver carbonate does not dissolve.',eq:'2Ag⁺ + CO₃²⁻ → Ag₂CO₃'},
  {id:'ag-hco3',needs:{Ag:2,HCO3:2},makes:{Ag2CO3:1,CO2:1},rate:.4,t:'Pale yellow solid',why:'Silver carbonate does not dissolve.',eq:'2Ag⁺ + 2HCO₃⁻ → Ag₂CO₃ + CO₂ + H₂O'},
  {id:'ag2co3-h',needs:{Ag2CO3:1,H:2},makes:{Ag:2,CO2:1},rate:.5,eq:'Ag₂CO₃ + 2H⁺ → 2Ag⁺ + H₂O + CO₂',t:'Pale yellow solid dissolves in acid and fizzes',why:'',dull:1},
  {id:'cu-ag',needs:{CuM:1,Ag:2},makes:{Cu:1,AgM:2},rate:.05,t:'A silver tree',eq:'Cu + 2Ag⁺ → Cu²⁺ + 2Ag',why:'Copper goes into the water, which turns blue. Silver comes out as needles that grow like frost.',book:'silver-tree'},
  {id:'zn-ag',needs:{ZnM:1,Ag:2},makes:{Zn:1,AgM:2},rate:.06,t:'Silver appears',why:'Zinc is far more reactive than silver, so it pushes silver out as metal.'},
  {id:'mg-ag',needs:{MgM:1,Ag:2},makes:{Mg:1,AgM:2},rate:.06,t:'Silver appears',why:'Magnesium is far more reactive than silver, so it pushes silver out as metal.'},
  {id:'fe-ag',needs:{FeM:1,Ag:2},makes:{Fe2:1,AgM:2},rate:.05,t:'Silver appears',why:'Iron is more reactive than silver, so it pushes silver out as metal.'},

  // --- aluminium, zinc, magnesium, calcium
  {id:'aloh-ex',needs:{AlOH3:1,OH:1},makes:{AlOH4:1},rate:.5,t:'The jelly dissolves again',eq:'Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻',why:'Aluminium hydroxide reacts with acid and with alkali. Few hydroxides do both.',book:'both-ways'},
  {id:'al-oh',needs:{Al:1,OH:3},makes:{AlOH3:1},t:'White jelly',eq:'Al³⁺ + 3OH⁻ → Al(OH)₃',why:'Aluminium hydroxide forms. Waterworks use it to drag dirt out of water.'},
  {id:'al-nh3',needs:{Al:1,NH3:3},makes:{AlOH3:1,NH4:3},t:'White jelly',why:'Aluminium hydroxide forms. Waterworks use it to drag dirt out of water.',eq:'Al³⁺ + 3NH₃ + 3H₂O → Al(OH)₃ + 3NH₄⁺'},
  {id:'al-hco3',needs:{Al:1,HCO3:3},makes:{AlOH3:1,CO2:3},rate:.8,t:'Fizz and white jelly',why:'Alum is acidic in water, so it fizzes with baking soda. Old fire extinguishers used this foam.',eq:'Al³⁺ + 3HCO₃⁻ → Al(OH)₃ + 3CO₂'},
  {id:'al-co3',needs:{Al:1,CO3:1.5},makes:{AlOH3:1,CO2:1.5},rate:.8,eq:'2Al³⁺ + 3CO₃²⁻ + 3H₂O → 2Al(OH)₃ + 3CO₂',t:'White jelly and fizz: aluminium hydroxide forms and carbon dioxide leaves',why:'',dull:1},
  {id:'aloh-h',needs:{AlOH3:1,H:3},makes:{Al:1},rate:.8,eq:'Al(OH)₃ + 3H⁺ → Al³⁺ + 3H₂O',t:'White jelly dissolves in acid to give colourless aluminium ions',why:'',dull:1},
  {id:'aloh4-h',needs:{AlOH4:1,H:1},makes:{AlOH3:1},q:1},
  {id:'znoh-ex',needs:{ZnOH2:1,OH:2},makes:{ZnOH4:1},rate:.4,t:'The solid dissolves again',eq:'Zn(OH)₂ + 2OH⁻ → [Zn(OH)₄]²⁻',why:'Zinc hydroxide reacts with acid and with alkali. Few hydroxides do both.',book:'both-ways'},
  {id:'znoh-nh3',needs:{ZnOH2:1,NH3:4},makes:{ZnNH3:1,OH:2},rate:.3,eq:'Zn(OH)₂ + 4NH₃ → [Zn(NH₃)₄]²⁺ + 2OH⁻',t:'White solid dissolves in excess ammonia to form a colourless complex',why:'',dull:1},
  {id:'zn-oh',needs:{Zn:1,OH:2},makes:{ZnOH2:1},t:'White solid',eq:'Zn²⁺ + 2OH⁻ → Zn(OH)₂',why:'Zinc hydroxide falls out. More alkali dissolves it again.'},
  {id:'zn-nh3',needs:{Zn:1,NH3:2},makes:{ZnOH2:1,NH4:2},t:'White solid',why:'Zinc hydroxide falls out.',eq:'Zn²⁺ + 2NH₃ + 2H₂O → Zn(OH)₂ + 2NH₄⁺'},
  {id:'zn-co3',needs:{Zn:1,CO3:1},makes:{ZnCO3:1},t:'White solid',why:'Zinc carbonate does not dissolve.',eq:'Zn²⁺ + CO₃²⁻ → ZnCO₃'},
  {id:'zn-hco3',needs:{Zn:1,HCO3:2},makes:{ZnCO3:1,CO2:1},rate:.4,eq:'Zn²⁺ + 2HCO₃⁻ → ZnCO₃ + CO₂ + H₂O',t:'White solid fizzes as zinc carbonate forms',why:'',dull:1},
  {id:'znoh-h',needs:{ZnOH2:1,H:2},makes:{Zn:1},eq:'Zn(OH)₂ + 2H⁺ → Zn²⁺ + 2H₂O',t:'White solid dissolves in acid to give colourless zinc ions',why:'',dull:1},
  {id:'znoh4-h',needs:{ZnOH4:1,H:2},makes:{ZnOH2:1},q:1},
  {id:'znco3-h',needs:{ZnCO3:1,H:2},makes:{Zn:1,CO2:1},rate:.5,eq:'ZnCO₃ + 2H⁺ → Zn²⁺ + H₂O + CO₂',t:'White solid fizzes and dissolves in acid',why:'',dull:1},
  {id:'mg-oh',needs:{Mg:1,OH:2},makes:{MgOH2:1},t:'White solid',eq:'Mg²⁺ + 2OH⁻ → Mg(OH)₂',why:'Magnesium hydroxide: in water it is sold as milk of magnesia.'},
  {id:'mg-co3',needs:{Mg:1,CO3:1},makes:{MgCO3:1},t:'White solid',why:'Magnesium carbonate does not dissolve. Climbers use it as chalk.',eq:'Mg²⁺ + CO₃²⁻ → MgCO₃'},
  {id:'mgoh-h',needs:{MgOH2:1,H:2},makes:{Mg:1},eq:'Mg(OH)₂ + 2H⁺ → Mg²⁺ + 2H₂O',t:'White solid dissolves in acid, with no colour',why:'',dull:1},
  {id:'mgco3-h',needs:{MgCO3:1,H:2},makes:{Mg:1,CO2:1},rate:.5,eq:'MgCO₃ + 2H⁺ → Mg²⁺ + H₂O + CO₂',t:'White solid fizzes and dissolves in acid',why:'',dull:1},
  {id:'ca-soda',needs:{Ca:1,CO3:1},gassed:0,makes:{CaCO3p:1},t:'Chalk, from two clear liquids',eq:'CaCl₂ + Na₂CO₃ → CaCO₃ + 2NaCl',why:'Calcium meets carbonate and makes chalk, which does not dissolve. Kettle scale is the same stuff.',book:'chalk'},
  {id:'ca-co3',needs:{Ca:1,CO3:1},gassed:1,makes:{CaCO3p:1},t:'Milky',eq:'Ca(OH)₂ + CO₂ → CaCO₃ + H₂O',why:'Calcium carbonate does not dissolve. It is chalk, made in front of you. This is the test for carbon dioxide.',book:'milky'},
  {id:'ca-hco3',needs:{Ca:1,HCO3:2},un:{CO2aq:.03},makes:{CaCO3p:1,CO2:1},rate:.3,t:'Fizz and a white cloud',why:'Calcium carbonate, which is chalk, falls out and carbon dioxide leaves.',eq:'Ca²⁺ + 2HCO₃⁻ → CaCO₃ + CO₂ + H₂O'},
  {id:'ca-so4',needs:{Ca:1,SO4:1},conc:.14,makes:{CaSO4:1},rate:.2,t:'White cloud',why:'Calcium sulphate barely dissolves. Its crystals are gypsum, used for plaster.',eq:'Ca²⁺ + SO₄²⁻ → CaSO₄'},
  {id:'ca-oh',needs:{Ca:1,OH:2},conc:.16,makes:{CaOH2:1},rate:.6,t:'White cloud',why:'Slaked lime barely dissolves, so the extra falls out.',eq:'Ca²⁺ + 2OH⁻ → Ca(OH)₂'},

  // --- iodine, peroxide, permanganate
  {id:'i-perox-acid',needs:{H2O2:1,I:2,H:2},makes:{I2:1},rate:.5,t:'Iodine is set free',why:'In acid, peroxide turns iodide into brown iodine. Add starch and see.'},
  {id:'i-perox-vin',needs:{H2O2:1,I:2,HAc:2},makes:{I2:1,Ac:2},rate:.2,t:'Iodine is set free',why:'In acid, peroxide turns iodide into brown iodine. Add starch and see.'},
  {id:'paste',needs:{H2O2:1},w:{I:.1,soap:.3},makes:{O2:1,steam:.2},rate:.34,heat:45,move:'foam',t:'Elephant toothpaste',eq:'2H₂O₂ → 2H₂O + O₂',why:'Iodide makes peroxide fall apart in seconds. The soap catches the oxygen as foam, and the foam is warm.',danger:'Use weak peroxide and wear goggles. The strong kind burns skin.',book:'paste'},
  {id:'perox-i',needs:{H2O2:1},w:{I:.1},makes:{O2:1},rate:.4,heat:40,trace:{I2:.02},t:'Peroxide falls apart',eq:'2H₂O₂ → 2H₂O + O₂',why:'Iodide speeds it up without being used up. The bubbles are oxygen. Try a glowing splint.',book:'catalyst',un:{H:.02,soap:.3}},
  {id:'perox-mn',needs:{H2O2:1},anyw:['MnO2','MnO2s'],makes:{O2:1},rate:.5,heat:40,t:'Peroxide falls apart',why:'Manganese dioxide speeds it up and is still there at the end. That is a catalyst.',book:'catalyst'},
  {id:'perox-fe',needs:{H2O2:1},w:{Fe3:.05},makes:{O2:1},rate:.14,heat:30,t:'Peroxide falls apart',why:'Iron(III) speeds it up and is still there at the end. That is a catalyst.',book:'catalyst'},
  {id:'perox-hot',needs:{H2O2:1},minT:70,makes:{O2:1},rate:.08,t:'Peroxide falls apart',why:'Heat splits it into water and oxygen.'},
  {id:'mn-perox-h',needs:{MnO4:2,H2O2:5,H:6},makes:{Mn:2,O2:5},rate:.3,t:'Purple vanishes',why:'Peroxide hands electrons to the permanganate. Purple turns to nothing, with a rush of oxygen.',book:'purple-gone'},
  {id:'mn-perox',needs:{MnO4:2,H2O2:3},makes:{MnO2:2,O2:3,OH:2},rate:.3,t:'Purple turns brown and fizzes',why:'Without acid the permanganate stops at brown manganese dioxide, which then splits the rest of the peroxide.'},
  {id:'mn-fe2',needs:{MnO4:1,Fe2:5,H:8},makes:{Mn:1,Fe3:5},t:'Purple vanishes',eq:'MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O',why:'Iron(II) hands over electrons and the purple is gone. Labs measure iron this way.',book:'purple-gone'},
  {id:'mn-so2',needs:{MnO4:2,SO2aq:5},makes:{Mn:2,SO4:5,H:4},t:'Purple vanishes',why:'This is a test for sulphur dioxide: it turns purple permanganate colourless.',book:'purple-gone'},
  {id:'mn-h2s',needs:{MnO4:2,H2Saq:5,H:6},makes:{Mn:2,Sp:5},dull:1,t:'Purple vanishes',why:'Hydrogen sulphide turns into fine sulphur.'},
  {id:'mn-i-h',needs:{MnO4:1,I:5,H:8},makes:{Mn:1,I2:2.5},t:'Purple turns brown',why:'Permanganate takes electrons from iodide and sets brown iodine free.'},
  {id:'mn-i',needs:{MnO4:2,I:6},makes:{MnO2:2,I2:3,OH:8},rate:.3,t:'Purple turns brown',why:'Permanganate takes electrons from iodide and sets brown iodine free.'},
  {id:'mn-cl',needs:{MnO4:2,Cl:10,H:16},min:{H:.3,Cl:.3},w:{H2O:.4},un:{Fe2:.02,H2O2:.02,I:.02,SO2aq:.02,H2Saq:.02,NH3:.01,NH4:.01,SCN:.01,FeSCN:.01},makes:{Mn:2,Cl2:5},rate:.03,t:'A little chlorine leaves',eq:'2MnO₄⁻ + 10Cl⁻ + 16H⁺ → 2Mn²⁺ + 5Cl₂ + 8H₂O',why:'Permanganate takes electrons from the chloride in the acid.',danger:'Chlorine is a poison gas. In a real lab only a teacher does this, in a fume cupboard, with goggles on.',stink:'swimming pool: chlorine'},
  {id:'mn-heat',needs:{KMnO4s:2},dry:1,minT:200,makes:{O2:1,MnO2s:1,K2MnO4s:1},rate:.08,t:'Crackling oxygen',eq:'2KMnO₄ → K₂MnO₄ + MnO₂ + O₂',why:'Hot permanganate breaks up, crackles and gives off oxygen. Try a splint.',book:'o2-made',danger:'Hot permanganate can set fire to anything that burns. In a real lab only a teacher heats it, behind a screen.'},
  {id:'i2-starch',needs:{I2:1},w:{starch:.1},maxT:75,makes:{I2st:1},t:'Blue-black',why:'Iodine slips inside the coils of the starch. This is how you find starch in a potato.',book:'starch'},
  {id:'i2st-hot',needs:{I2st:1},minT:75,makes:{I2:1},rate:.3,t:'The blue fades when hot',why:'Heat uncoils the starch and lets the iodine go. Cool it and the blue comes back.'},
  {id:'i2-oh',needs:{I2:3,OH:6},makes:{I:5,IO3:1},rate:1,t:'The brown vanishes',why:'Alkali turns iodine into colourless iodide and iodate.',un:{EtOH:.1},sayT:40,eq:'3I₂ + 6OH⁻ → 5I⁻ + IO₃⁻ + 3H₂O'},
  {id:'i2st-oh',needs:{I2st:1,OH:2},makes:{I:1,IO3:1},rate:1,q:1},
  {id:'i2-h2s',needs:{I2:1,H2Saq:1},makes:{I:2,H:2,Sp:1},dull:1,t:'The brown vanishes',why:'Hydrogen sulphide turns into fine sulphur.'},
  {id:'i2-so2',needs:{I2:1,SO2aq:1},makes:{I:2,H:4,SO4:1},t:'The brown vanishes',why:'Sulphur dioxide turns iodine back into colourless iodide.'},
  {id:'i2-vapour',needs:{I2:1},minT:70,makes:{I2g:1},rate:.04,t:'Violet vapour',why:'Warm iodine leaves the water as a violet gas.',danger:'Iodine vapour irritates the eyes and lungs. Breathe none of it. Fume cupboard only.',book:'violet'},

  // --- current through a liquid (needs the battery)
  {id:'el-i',power:1,needs:{I:2},min:{I:.1},makes:{I2:1,H2:1,OH:2},rate:.03,t:'Brown streams from one rod',why:'The current pulls electrons off iodide and sets iodine free.'},
  {id:'el-cu',power:1,needs:{Cu:1},min:{Cu:.08},makes:{CuM:1,Cu:1},rate:.03,t:'Copper grows on one rod',eq:'Cu²⁺ + 2e⁻ → Cu',why:'The current pushes electrons onto copper in the water, and it settles as metal. Copper is refined this way.'},
  {id:'el-ag',power:1,needs:{Ag:1},min:{Ag:.08},makes:{AgM:1,Ag:1},rate:.04,t:'Silver grows on one rod',why:'Silver plating is done this way.'},
  {id:'el-hcl',power:1,needs:{H:1,Cl:1},min:{H:.2,Cl:.35},w:{H2O:.4},un:{Cu:.08,Ag:.08,Fe3:.05,I:.1},makes:{H2:.5,Cl2:.5},rate:.06,t:'The acid comes apart',eq:'2HCl → H₂ + Cl₂',why:'Hydrogen leaves at one rod and chlorine at the other. The longer it runs, the less acid is left.',danger:'Chlorine is a poison gas. Fume cupboard only. Hydrogen can catch fire. Goggles on. Battery only, never mains power.',stink:'swimming pool: chlorine'},
  {id:'el-cl',power:1,needs:{Cl:2},min:{Cl:.35},w:{H2O:.4},anyw:['K','Li','Ca'],un:{Na:.1,H:.05,Cu:.08,Ag:.08,Fe3:.05,I:.1},makes:{Cl2:1,H2:1,OH:2},rate:.05,t:'Chlorine at one rod, hydrogen at the other',why:'The water that is left turns alkaline.',danger:'Chlorine is a poison gas. The alkali in the water burns skin and eyes. Fume cupboard only. Goggles on. Battery only, never mains power.',stink:'swimming pool: chlorine'},
  {id:'el-salt',power:1,needs:{Cl:2},min:{Cl:.35},w:{H2O:.4,Na:.1},un:{H:.05,Cu:.08,Ag:.08,Fe3:.05,I:.1},makes:{Cl2:1,H2:1,OH:2},rate:.05,t:'Salt water comes apart',eq:'2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂',why:'Chlorine leaves at one rod, hydrogen at the other, and caustic soda stays in the water.',danger:'Chlorine is a poison gas. The caustic soda in the water burns skin and eyes. Fume cupboard only. Goggles on.',stink:'swimming pool: chlorine',book:'electro'},
  {id:'el-water',power:1,needs:{H2O:1},w:{H2O:.4},un:{Cl:.05,I:.1,Cu:.08,Ag:.08,Pb:.05,Zn:.05,Fe2:.05,Fe3:.05},ions:1,makes:{H2:1,O2:.5},rate:.05,t:'Water comes apart',eq:'2H₂O → 2H₂ + O₂',why:'With ions in it, water carries current. Hydrogen leaves at one rod and oxygen at the other.',danger:'Battery only, never mains power. The two gases make a bang if they mix and meet a flame. Keep flames away.'},
  {id:'el-none',power:1,needs:{},w:{H2O:.4},un:{HAc:.02,HAcL:.02,NH3:.02},noions:1,makes:{},delay:.5,t:'Hardly any current',why:'Pure water has almost no charged particles to carry it. Add salt. Sweaty skin carries current for the same reason.'},

  // --- food and living things
  {id:'benedict',needs:{Bened:1,glucose:.5},minT:58,makes:{Cu2O:.6},rate:.05,t:'Blue, green, yellow, brick red',why:'Glucose hands electrons to the copper and a brick-red copper oxide forms. Labs used this to find sugar in urine.',danger:'Copper salts are harmful. Hot bath, never a flame.',book:'benedict'},
  {id:'benedict-sugar',needs:{},w:{Bened:.05,sugarAq:.1},un:{glucose:.02},minT:62,makes:{},delay:2,t:'Still blue',why:'Table sugar does not give this test. Its reactive end is locked up. Try glucose.',dull:1},
  {id:'bened-h',needs:{Bened:1,H:2},makes:{Cu:1},t:'Blue reagent gives blue copper(II) ions in acid',why:'',dull:1},
  {id:'biuret-h',needs:{Biuret:1,H:2},makes:{Cu:1},t:'Blue reagent gives blue copper(II) ions in acid',why:'',dull:1},
  {id:'biuret',needs:{Biuret:1,protein:.5},makes:{BiuP:1},rate:.4,t:'Blue turns violet',why:'Copper holds on to the links that join a protein together. Violet means protein.',danger:'The reagent holds caustic soda, which burns skin and eyes. Goggles on.',book:'biuret'},
  {id:'ferment',needs:{sugarAq:1},w:{yeast:.1,H2O:.4},minT:20,maxT:48,makes:{EtOH:.4,CO2:1.6},rate:.035,delay:1.2,t:'Yeast wakes up',eq:'C₁₂H₂₂O₁₁ + H₂O → 4C₂H₅OH + 4CO₂',why:'Yeast eats sugar and gives out alcohol and carbon dioxide. Bread rises on that gas. This is hours, sped up.',stink:'bread and beer',nice:1,book:'ferment'},
  {id:'ferment-g',needs:{glucose:1},w:{yeast:.1,H2O:.4},minT:20,maxT:48,makes:{EtOH:.4,CO2:1.6},rate:.035,delay:1.2,t:'Yeast wakes up',why:'Yeast eats sugar and gives out alcohol and carbon dioxide. Bread rises on that gas. This is hours, sped up.',stink:'bread and beer',nice:1,book:'ferment'},
  {id:'potato',needs:{H2O2:1},w:{Potato:.1},makes:{O2:1},rate:.16,move:'froth',t:'The potato foams',eq:'2H₂O₂ → 2H₂O + O₂',why:'An enzyme in the potato, catalase, breaks peroxide into water and oxygen. Your blood has it too.',book:'catalase'},

  // --- plaster
  {id:'plaster-set',needs:{Plaster:1},w:{H2O:.2},makes:{Gypsum:1},rate:.14,delay:1.5,heat:9,t:'It sets hard',eq:'2CaSO₄·½H₂O + 3H₂O → 2CaSO₄·2H₂O',why:'Water goes back into the crystals and they lock together. It warms a little as it sets.',danger:'A thick lump gets hot enough to burn skin. Never put your hand in setting plaster.',book:'plaster'},
  {id:'gypsum-heat',needs:{Gypsum:1},dry:1,minT:130,makes:{Plaster:1,steam:.8},rate:.12,t:'Back to plaster',eq:'2CaSO₄·2H₂O → 2CaSO₄·½H₂O + 3H₂O',why:'Gentle heat drives out part of the water locked in the crystals.',danger:'The dish gets hot and the steam scalds. In a real lab only a teacher heats it, with tongs and a heat-proof mat.'},

  // --- salt to baking soda to washing soda
  {id:'solvay',needs:{Na:1,HCO3:1},w:{NH4:.2,Cl:.3},conc:.07,notPoured:'bicarb',makes:{NaHCO3s:1},rate:.12,t:'Baking soda from salt',eq:'NaCl + NH₃ + CO₂ + H₂O → NaHCO₃ + NH₄Cl',why:'Salt, ammonia and carbon dioxide in cold water. Baking soda is the first to fall out. Factories still do this.',danger:'Ammonia burns the eyes and throat. In a real lab only a teacher runs this one.',book:'solvay'},
  {id:'bicarb-heat',needs:{NaHCO3s:2},dry:1,minT:110,makes:{Na2CO3s:1,CO2:1,steam:1},rate:.16,t:'Soda ash',eq:'2NaHCO₃ → Na₂CO₃ + H₂O + CO₂',why:'Heat drives water and carbon dioxide out of baking soda.',book:'washing-soda'},

  // --- the lime circle
  {id:'lime-burn',needs:{CaCO3:1},dry:1,minT:800,makes:{CaO:1,CO2:1},rate:.05,t:'Quicklime',eq:'CaCO₃ → CaO + CO₂',why:'Fierce heat shakes carbon dioxide out of limestone and leaves quicklime. Cement works do this in kilns.',danger:'Very hot; quicklime burns wet skin.',book:'quicklime'},
  {id:'lime-slake',needs:{CaO:1},w:{H2O:.1},makes:{CaOH2:1,steam:.8},rate:.35,heat:70,t:'It hisses and steams',eq:'CaO + H₂O → Ca(OH)₂',why:'Quicklime grabs water and gives out enough heat to boil some of it. Now it is slaked lime.',danger:'It burns skin and eyes.',book:'slaked'},
  {id:'caoh-h',needs:{CaOH2:1,H:2},makes:{Ca:1},rate:.5,heat:8,t:'White solid dissolves in acid to give colourless calcium ions',why:'',dull:1},
  {id:'caoh-a',needs:{CaOH2:1,HAc:2},makes:{Ca:1,Ac:2},rate:.3,t:'White solid dissolves in vinegar to give calcium acetate',why:'',dull:1},
  {id:'mgo-h',needs:{MgO:1,H:2},makes:{Mg:1},rate:.2,eq:'MgO + 2H⁺ → Mg²⁺ + H₂O',t:'White powder dissolves in acid',why:'',dull:1},

  // --- dry heat and fire
  {id:'cuco3-heat',needs:{CuCO3:1},dry:1,minT:200,makes:{CuOs:1,CO2:1},rate:.2,t:'Green turns black',eq:'Cu₂(OH)₂CO₃ → 2CuO + H₂O + CO₂',why:'Heat drives out carbon dioxide and leaves black copper oxide.',book:'green-black'},
  {id:'fe-s',needs:{FeM:1,S:1},dry:1,minT:230,makes:{FeS:1},rate:.25,glow:1,heat:120,t:'It glows by itself',eq:'Fe + S → FeS',why:'Iron and sulphur give out heat as they join, so the glow keeps going. A magnet no longer picks it up. Now add acid: it gives off hydrogen sulphide, a poison gas.',book:'fes',danger:'The lump is hot enough to burn. Fume cupboard only.'},
  {id:'s-melt',needs:{S:1},un:{FeM:.05,ZnM:.05,MgM:.05},dry:1,minT:115,makes:{Smelt:1},rate:.3,t:'Sulphur melts',why:'Yellow powder melts to amber liquid at 115 °C.'},
  {id:'s-light',needs:{},w:{Smelt:.01},dry:1,minT:240,makes:{},burn:'S',t:'Burning sulphur',eq:'S + O₂ → SO₂',why:'Sulphur burns with a ghostly blue flame and makes sulphur dioxide.',danger:'The gas chokes, and it can set off asthma. Fume cupboard only.',stink:'struck matches: sulphur dioxide',book:'so2',lit:{S:.01}},
  {id:'s-burn',fire:'S',needs:{S:1},makes:{SO2:1},rate:.1,heat:40,dull:1,t:'Sulphur burns',why:''},
  {id:'s-burn2',fire:'S',needs:{Smelt:1},makes:{SO2:1},rate:.1,heat:40,dull:1,t:'Sulphur burns',why:''},
  {id:'mg-lit',act:'lit',needs:{},w:{MgM:.01},dry:1,makes:{},burn:'Mg',t:'Blinding white',eq:'2Mg + O₂ → 2MgO',why:'Magnesium joins with oxygen so hotly that the ash glows white. Early camera flashes used it.',danger:'Never look straight at it. The light can harm your eyes.',book:'mg',flame:1},
  {id:'mg-burn',fire:'Mg',needs:{MgM:1},makes:{MgO:1,white:.6},rate:.22,heat:200,q:1},
  {id:'sugar-melt',needs:{sugar:1},dry:1,minT:160,makes:{caramel:1,sweet:.4},rate:.2,t:'Caramel',why:'Heat breaks sugar into hundreds of new molecules. Some are brown, and some smell of toffee.',stink:'toffee',nice:1,book:'caramel',danger:'Hot caramel sticks to skin and burns badly. Let it cool before touching.'},
  {id:'sugar-char',needs:{caramel:1},dry:1,minT:250,makes:{C:.7,smoke:.8},rate:.12,t:'Burnt to carbon',eq:'C₁₂H₂₂O₁₁ → 12C + 11H₂O',why:'Too hot. The water is driven out and black carbon is left.',ruin:1},
  {id:'etoh-lit',act:'lit',needs:{},w:{EtOH:.05},frac:{EtOH:.5},makes:{},burn:'EtOH',t:'Blue flame',eq:'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O',why:'Ethanol burns clean, so the flame is blue and hard to see.',danger:'The flame burns, and you can miss it in daylight. Never pour ethanol near one.',book:'blue-flame'},
  {id:'etoh-hot',needs:{},w:{EtOH:.05},minT:13,burner:1,frac:{EtOH:.22},makes:{},burn:'EtOH',whoosh:1,delay:3,also:{EtOH:'Ester'},t:'Whoosh',why:'Ethanol gives off vapour, and above 13 C the vapour is enough to burn. The vapour found the burner.',danger:'The vapour catches fire. This is why a lab warms ethanol in a water bath, never over a flame.'},
  {id:'etoh-burn',fire:'EtOH',needs:{EtOH:1},also:{EtOH:'Ester'},frac:{EtOH:.15},makes:{},rate:.075,heat:12,eq:'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O',t:'Blue flame',why:'Ethanol burns to carbon dioxide and water.',dull:1},
  {id:'lime-nh4',needs:{CaOH2:1,NH4Cls:2},dry:1,minT:60,makes:{Ca:1,Cl:2,NH3g:2},rate:.12,t:'Sharp and stinging',eq:'2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃ + 2H₂O',why:'Lime takes the acid part away from ammonium, so ammonia gas escapes.',danger:'It burns the eyes and throat. Fume cupboard only.',stink:'sharp and stinging: ammonia',book:'ammonia'},
  {id:'nh4cl',needs:{NH4Cls:1},dry:1,minT:338,makes:{white:1},rate:.16,t:'A solid turns to smoke',eq:'NH₄Cl ⇌ NH₃ + HCl',why:'Heat splits it into two gases. Higher up, where it is cool, they join again as white dust.',danger:'The fumes sting. Fume cupboard only.',book:'smoke'},
  {id:'x-nh4cl',minT:90,needs:{NH4:1,Cl:1},max:{H2O:.12},makes:{NH4Cls:1},rate:.5,q:1},
  {id:'cu-hot',needs:{CuM:1},dry:1,minT:320,makes:{CuOs:1},rate:.07,t:'Copper goes black',eq:'2Cu + O₂ → 2CuO',why:'Hot copper takes oxygen from the air and grows a black skin.'},
  {id:'smoke-meet',needs:{HClaq:1,NH3:1},makes:{NH4:1,Cl:1,white:3},t:'Smoke from two clear gases',eq:'NH₃ + HCl → NH₄Cl',why:'Ammonia and hydrogen chloride meet in the air and make a solid so fine that it looks like smoke.',danger:'Ammonia burns the eyes and throat, and hydrogen chloride burns the nose and lungs. Fume cupboard only.',book:'white-smoke'},
  {id:'hcl-in',needs:{HClaq:1},w:{H2O:.1},makes:{H:1,Cl:1},dull:1,t:'The fumes dissolve',why:'Hydrogen chloride and water make hydrochloric acid.'},
  {id:'nh3-warm',needs:{NH3:1},minT:48,makes:{NH3g:1},rate:.12,t:'Sharp and stinging',why:'Warm ammonia water holds less gas, so ammonia leaves it.',danger:'It burns the eyes and throat. Fume cupboard only.',stink:'sharp and stinging: ammonia',book:'ammonia'},

  // --- crystals and dissolving
  {id:'blue-heat',needs:{CuSO4X:1},dry:1,minT:250,makes:{CuSO4A:1,steam:1},rate:.14,t:'Blue crystals go white',eq:'CuSO₄·5H₂O → CuSO₄ + 5H₂O',why:'The blue needs the water locked in the crystal. Drive it out and the crystal turns to white powder.',book:'white-blue'},
  {id:'white-wet',needs:{CuSO4A:1},w:{H2O:.05},makes:{Cu:1,SO4:1},rate:.5,heat:16,t:'White turns blue',eq:'CuSO₄ + 5H₂O → CuSO₄·5H₂O',why:'This is a test for water: add a drop and the blue comes back, with some heat.',book:'white-blue'},
  {id:'d-blue',needs:{CuSO4X:1},w:{H2O:.3},cap:{Cu:[.32,.9]},makes:{Cu:1,SO4:1},rate:.12,t:'Blue crystals dissolve in water to give blue copper(II) ions',why:'',dull:1},
  {id:'d-salt',needs:{NaCls:1},w:{H2O:.3},cap:{Na:[1.1,1.3]},makes:{Na:1,Cl:1},rate:.7,t:'Salt dissolves',why:'Water pulls the salt apart into sodium and chloride. Nothing new is made.',dull:1},
  {id:'d-bicarb',needs:{NaHCO3s:1},w:{H2O:.3},un:{NH4:.2},pouredAnyway:'bicarb',cap:{HCO3:[.8,1.2]},makes:{Na:1,HCO3:1},rate:1.2,t:'Baking soda dissolves',why:'It is now sodium and hydrogencarbonate in water. Give it an acid.',dull:1},
  {id:'d-soda',needs:{Na2CO3s:1},w:{H2O:.3},cap:{CO3:[.33,1.6]},makes:{Na:2,CO3:1},rate:.7,t:'Soda ash dissolves',why:'It makes the water alkaline. Try an indicator.',dull:1,also:{Na2CO3s:'Na2CO3X'}},
  {id:'d-nh4cl',needs:{NH4Cls:1},w:{H2O:.3},makes:{NH4:1,Cl:1},rate:.6,q:1},
  {id:'d-kcl',needs:{KCls:1},w:{H2O:.3},makes:{K:1,Cl:1},rate:.6,heat:-15,t:'It gets cold',eq:'KCl(s) → K⁺ + Cl⁻',why:'Pulling this salt apart takes in heat from the water, so the glass turns cold.',book:'cold'},
  {id:'d-sugar',needs:{sugar:1},w:{H2O:.3},makes:{sugarAq:1},rate:.7,t:'Sugar dissolves',why:'The molecules spread out in the water, but they are still sugar.',dull:1},
  {id:'d-kmno4',needs:{KMnO4s:1},w:{H2O:.3},makes:{K:1,MnO4:1},rate:.14,t:'Purple threads',why:'A few grains colour a whole beaker. Give it peroxide.',dull:1},
  {id:'d-lime',needs:{CaOH2:1},w:{H2O:.3},cap:{Ca:[.07,.05]},makes:{Ca:1,OH:2},rate:.05,t:'Limewater',eq:'Ca(OH)₂ ⇌ Ca²⁺ + 2OH⁻',why:'Only a little slaked lime dissolves. That clear liquid is limewater. Blow into it.',dull:1},
  {id:'d-alum',needs:{alum:1},w:{H2O:.3},cap:{Al:[.3,2.2]},makes:{K:1,Al:1,SO4:2},rate:.22,t:'Alum dissolves',why:'Hot water holds far more of it than cold. Heat it, add more, then let it cool.',dull:1},
  {id:'d-alumx',needs:{alumX:1},w:{H2O:.3},cap:{Al:[.28,2.2]},minT:45,makes:{K:1,Al:1,SO4:2},rate:.18,t:'Alum crystals dissolve in warm water to give a clear solution',why:'',dull:1},
  {id:'x-alum',needs:{K:1,Al:1,SO4:2},over:{Al:[.38,2.4]},grow:1,makes:{alumX:1},rate:.09,t:'Crystals grow',why:'Cool water cannot hold the extra alum. The particles stack in order, and that order is the shape you see.',book:'crystals'},
  {id:'x-soda',needs:{Na:2,CO3:1},over:{CO3:[.42,1.75]},grow:1,makes:{Na2CO3X:1},rate:.08,t:'Washing soda crystals',eq:'Na₂CO₃ + 10H₂O → Na₂CO₃·10H₂O',why:'Cool water holds less of it, so clear crystals grow and lock water inside themselves.',book:'soda-crystals'},
  {id:'x-blue',needs:{Cu:1,SO4:1},over:{Cu:[.62,1.5]},grow:1,makes:{CuSO4X:1},rate:.16,t:'Blue crystals grow',eq:'CuSO₄ + 5H₂O → CuSO₄·5H₂O',why:'There is more copper sulphate than the water can hold, so it stacks up into slanted blue blocks.',book:'blue-crystals'},
  {id:'x-alum-dry',minT:90,needs:{K:1,Al:1,SO4:2},max:{H2O:.12},makes:{alumX:1},rate:.4,q:1},
  {id:'x-salt',minT:90,needs:{Na:1,Cl:1},max:{H2O:.12},makes:{NaCls:1},rate:.5,t:'Salt is left behind',why:'Water boils away and salt cannot. Salt pans by the sea work the same way.',book:'salt-pan'},

  // --- a flame at the mouth
  {id:'h2-pop',act:'lit',head:{H2:.12},needs:{},makes:{},pop:1,t:'Squeaky pop',eq:'2H₂ + O₂ → 2H₂O',why:'Hydrogen burns so fast that you hear it. All it makes is water.',danger:'A test tube of it pops. A closed bottle of hydrogen mixed with air is a bomb. In a real lab only a teacher lights it, from a small test tube held mouth down.',book:'pop'},
  {id:'o2-relight',act:'lit',head:{O2:.12},needs:{},makes:{},relight:1,t:'The splint bursts back to life',why:'More oxygen, faster burning. This is the test for oxygen.',book:'relight'},
  {id:'h2s-lit',act:'lit',head:{H2S:.12},needs:{},makes:{SO2:.3},puff:'#4d7dff',t:'The stink burns blue',why:'Hydrogen sulphide burns and turns into another bad smell, sulphur dioxide.',stink:'struck matches: sulphur dioxide',danger:'Hydrogen sulphide is poisonous, and at high levels it stops you smelling it. Burnt, it makes sulphur dioxide, which chokes. Fume cupboard only.'},
  {id:'co2-out',act:'lit',head:{CO2:.12},needs:{},makes:{},out:1,t:'The flame goes out',why:'Carbon dioxide is heavier than air, sits in the glass and keeps oxygen away. Some fire extinguishers use it.',book:'co2-out'},
];

// Flame test: first match wins, because sodium's yellow hides the rest.
export const FLAMES = [
  {id:'fl-iron',any:['FeM'],col:'#ffc46b',sparks:1,book:'f-iron',t:'Iron sparks',why:'Tiny specks of iron burn in the air. That is what a sparkler is.'},
  {id:'fl-sodium',any:['Na','NaM','NaCls','NaHCO3s','Na2CO3s','Na2CO3X'],col:'#ffb01f',book:'f-na',t:'Yellow-orange: sodium',why:'Hot sodium gives off yellow-orange light. Old street lamps used it, and it hides other colours.'},
  {id:'fl-lithium',any:['Li','LiM'],col:'#ff1f3d',book:'f-li',t:'Crimson: lithium',why:'Heat lifts the electrons in lithium. As they fall back, they give off red light.'},
  {id:'fl-copper',any:['Cu','CuCO3','CuSO4X','CuSO4A','CuNH3','CuOH2','CuCO3p','CuM','CuO','CuOs'],col:'#1fe0a4',book:'f-cu',t:'Blue-green: copper',why:'Copper compounds in a flame give green and blue light. Fireworks use them.'},
  {id:'fl-calcium',any:['Ca','CaCO3','CaCO3p','CaO','CaOH2','Bleach','Plaster','Gypsum','CaSO4'],min:.04,col:'#ff5a2a',book:'f-ca',t:'Brick red: calcium',why:'Hot calcium gives off orange-red light. It is duller than the red of lithium.'},
  {id:'fl-potassium',any:['K','KM','KCls','KMnO4s','K2MnO4s','alum','alumX'],col:'#c79bff',book:'f-k',t:'Lilac: potassium',why:'Hot potassium gives off pale lilac light. Blue glass helps to see it.'},
];

// The notebook, in page order. hint is what a locked line says; mix is the pair on the DO NOT MIX card.
export const BOOK = [
  {g:'Bang and burn',e:[
    ['na-water','Sodium meets water','A soft silvery metal hates water',['sodium','water'],'Sodium makes hydrogen that can catch fire, and it spits. In a real lab only a teacher does this, behind a screen, with eye protection.'],
    ['k-water','Potassium meets water','Its bigger cousin is worse',['potassium','water'],'Potassium makes hydrogen that catches fire at once and throws out potassium hydroxide, which burns skin and eyes. In a real lab only a teacher does this, behind a screen, with eye protection.'],
    ['li-water','Lithium meets water','The calm one of the family',['lithium','water'],'The liquid left behind is caustic and burns skin and eyes. In a real lab only a teacher does this, behind a screen, with eye protection.'],
    ['pop','Squeaky pop','Metal in acid, then a flame',['zinc','hcl','splint'],'Hydrogen burns. In a real lab only a teacher lights it, from a small test tube held mouth down.'],
    ['mg','Blinding white','A shiny ribbon and a flame',['magnesium','splint'],'Burning magnesium is very bright. In a real lab only a teacher does this, with eye protection. Do not look straight at it.'],
    ['blue-flame','The flame you can miss','A flame you can barely see',['ethanol','splint'],'Ethanol burns with a nearly invisible flame. In a real lab only a teacher does this, with a small amount in a glass.'],
    ['spit','The spit','Acid goes into water, never the other way round.',['h2so4','water'],'Concentrated acid burns skin and eyes, gets very hot and spits. In a real lab only a teacher does this, with goggles and gloves.']]},
  {g:'Stinks',e:[
    ['h2s','Rotten eggs','A black lump and a dilute acid.',['fes','hcl'],'Rotten-egg gas is poisonous. Fume cupboard only.'],
    ['so2','Struck matches','Something yellow that burns with a blue flame',['sulphur','splint'],'Sulphur dioxide chokes. Fume cupboard only.'],
    ['ammonia','Sharp and stinging','Warm an ammonia solution gently',['ammonia','burner'],'Ammonia burns the eyes and throat. Fume cupboard only.'],
    ['hcl-gas','Choking fumes','Table salt and a strong acid that does not evaporate easily.',['salt','h2so4'],'Hydrogen chloride burns the nose and lungs. Fume cupboard only. Concentrated acid burns skin and eyes. Goggles and gloves. In a real lab only a teacher does this, in a fume cupboard.'],
    ['white-smoke','Smoke from two clear gases','Where do two clear gases meet?',['salt','h2so4','ammonia','tube'],'Ammonia burns the eyes and throat, and hydrogen chloride burns the nose and lungs. Fume cupboard only.'],
    ['smoke','The solid that turns to smoke','Heat a white powder that never melts',['nh4cl','burner'],'The fumes sting. Fume cupboard only.'],
    ['ester','Pear drops','An alcohol, an acid, a helper and gentle warmth',['ethanol','ethanoic','h2so4','bath'],'Concentrated acid burns skin and eyes. Goggles and gloves. Warm it in a hot bath, never over a flame: the ethanol vapour catches fire.'],
    ['caramel','Burnt toffee','Heat something sweet',['sugar','burner'],'Hot caramel sticks to skin and burns badly. Let it cool before touching.']]},
  {g:'Colour',e:[
    ['pink','Hot pink','A clear dye and an alkali',['phph','naoh']],
    ['litmus','Red and blue','Show one dye an acid, then an alkali',['litmus','vinegar','naoh']],
    ['rainbow','The rainbow','One dye, six colours.',['univ','hcl','naoh']],
    ['cabbage','Kitchen rainbow','Cabbage juice, an acid, an alkali',['cabbage','vinegar','naoh']],
    ['iron-yellow','Green iron goes yellow','Pale green iron, acid, peroxide',['feso4','hcl','peroxide']],
    ['bleached','The colour is wiped out','A dye and a green gas',['water','litmus','chlorine'],'Chlorine is a poison gas. Fume cupboard only.'],
    ['orange-green','Orange turns green','How the Breathalyzer worked',['dichromate','h2so4d','ethanol'],'Dichromate is poisonous and can cause cancer. Gloves, and no sink. In a real lab only a teacher handles it.'],
    ['benedict','Is there sugar?','A blue reagent, a sugar, a hot bath',['benedict','glucose','bath'],'Copper salts are harmful. Hot bath, never a flame.'],
    ['biuret','Is there protein?','A pale blue reagent and an egg.',['biuret','egg'],'The reagent holds caustic soda, which burns skin and eyes. Goggles on.'],
    ['iodoform','The hospital smell','Free the iodine, then alkali and alcohol',['ki','hcl','peroxide','naoh','ethanol','bath'],'Warm it in a bath, never over a flame: the ethanol vapour catches fire. Sodium hydroxide burns the eyes. Goggles on.'],
    ['blood','Blood red','Yellow iron and a clear liquid',['fecl3','kscn']],
    ['royal-blue','Royal blue','Keep adding ammonia to blue',['cuso4','ammonia']],
    ['starch','Blue-black','Free the iodine, then find the starch',['ki','peroxide','hcl','starch']],
    ['yellow','Sudden yellow','Two clear liquids',['pbno3','ki'],'Lead is poisonous. Gloves, and no sink.'],
    ['purple-gone','Purple vanishes','Purple, acid and pale green iron',['kmno4','water','h2so4d','feso4']],
    ['cu-iodide','Blue turns muddy','Blue copper meets an iodide',['cuso4','ki']],
    ['endpoint','The exact drop','Stop at the first faint pink that stays after swirling.',['hcl','naoh','phph','burette'],'Sodium hydroxide burns the eyes. Goggles on.']]},
  {g:'Fizz and foam',e:[
    ['paste','Elephant toothpaste','Peroxide, soap, iodide',['peroxide','soap','ki'],'Use weak peroxide and wear goggles. The strong kind burns skin.'],
    ['volcano','Volcano','From the kitchen: a powder and a sour liquid',['bicarb','vinegar']],
    ['shake','Shaken fizzy drink','You already know this one',['fizzy','shake']],
    ['snake','The black snake','Sugar and a strong dehydrating acid.',['sugar','h2so4'],'The fumes sting, and the acid burns skin and eyes. Fume cupboard only. Goggles and gloves.'],
    ['marble','Marble fizzes','Acid rain on a statue',['marble','hcl']],
    ['metal-acid','Metal in acid','A reactive metal, like magnesium or zinc.',['magnesium','hcl'],'Hydrogen burns. Keep flames away.'],
    ['catalyst','Helper that is never used up','Make peroxide fall apart',['peroxide','ki']],
    ['ferment','Yeast wakes up','Something alive, something sweet',['yeast','sugar','water']],
    ['catalase','The potato foams','A vegetable and a weak bleach',['potato','peroxide']],
    ['co2-out','The flame goes out','A flame above fizzing marble',['marble','hcl','splint']],
    ['relight','The splint bursts to life','A glowing splint above fizzing peroxide.',['peroxide','ki','splint']],
    ['o2-made','Crackling oxygen','Heat the purple powder dry',['kmno4','burner'],'Never heat permanganate with anything that burns. In a real lab only a teacher heats it, behind a screen.']]},
  {g:'Balloons',e:[
    ['balloon-co2','A balloon nobody blew','Catch the fizz of a kitchen volcano',['vinegar','bicarb','balloon']],
    ['balloon-h2','The balloon that will not stay','Metal, acid and a balloon',['zinc','hcl','balloon'],'Hydrogen burns. In a real lab only a teacher handles this balloon, far from any flame.']]},
  {g:'Solids from nowhere',e:[
    ['cu-jelly','Pale blue jelly','Blue copper and an alkali',['cuso4','naoh']],
    ['blue-black','Blue turns black','Heat the pale blue jelly',['cuso4','naoh','burner']],
    ['rust','Rust in a second','Yellow iron and an alkali',['fecl3','naoh']],
    ['both-ways','There and back','Alum and alkali, then more alkali',['alum','water','naoh']],
    ['cuco3-acid','Green powder, blue liquid','Acid on a green powder',['cuco3','hcl']],
    ['green-black','Green turns black','Heat a green powder',['cuco3','burner']],
    ['curds','White curds','Salt meets silver',['salt','water','agno3']],
    ['silver-tree','The silver tree','Leave copper in silver nitrate',['copper','agno3']],
    ['plating','Copper from the blue','Put iron in the blue.',['iron','cuso4']],
    ['plaster','Plaster sets','A white powder and water, then wait',['plaster','water'],'A thick lump gets hot enough to burn skin. Never put your hand in setting plaster.'],
    ['bleaching','Bleaching powder','Slaked lime soaks up a green gas',['quicklime','water','chlorine'],'Chlorine is a poison gas. Fume cupboard only.'],
    ['black-sulphide','Black at once','Pipe the rotten-egg gas into blue',['fes','hcl','cuso4','tube'],'Hydrogen sulphide is poisonous. Fume cupboard only.']]},
  {g:'Crystals and heat',e:[
    ['crystals','Alum crystals','Dissolve plenty hot, then cool it slowly',['alum','water','burner']],
    ['snow','Crystal snow','The same, but on ice',['alum','water','burner','ice']],
    ['golden','Golden rain','Heat the sudden yellow until it clears, then cool',['pbno3','ki','burner'],'Lead is poisonous. Gloves, and no sink.'],
    ['blue-crystals','Blue crystals','Boil some water off the blue, then cool',['cuso4','burner']],
    ['white-blue','White and blue','Bake blue crystals, then add a drop of water',['bluex','burner']],
    ['cold','It gets cold','A white salt that chills water',['kcl','water']],
    ['salt-pan','The salt pan','Boil salt water dry',['salt','water','burner']],
    ['violet','Violet vapour','Free the iodine, then warm it',['ki','peroxide','hcl','burner'],'Iodine vapour irritates the eyes and lungs. Breathe none of it. Fume cupboard only.'],
    ['distil','Clean water from copper sulphate solution','Boil it, and catch the drips from the cold tube',['cuso4','still']],
    ['magnet','Unmix the mixture','Grey powder, yellow powder, one magnet',['iron','sulphur','magnet']]]},
  {g:'What one thing becomes',e:[
    ['fes','Iron takes sulphur','Heat a grey powder with a yellow one',['iron','sulphur','burner'],'Sulphur burns to choking gas. Fume cupboard only.'],
    ['salt-made','Table salt, the hard way','A metal that burns bright, and a poison gas',['sodium','chlorine','burner'],'Chlorine is a poison gas and burning sodium spits. In a real lab only a teacher does this, in a fume cupboard.'],
    ['electro','Salt water comes apart','Put a battery across it.',['salt','water','battery'],'Chlorine forms at one rod and hydrogen at the other. Chlorine is a poison gas. The caustic soda in the water burns skin and eyes. Fume cupboard only. Goggles on. Battery only, never mains power from a socket.'],
    ['solvay','Baking soda from salt','Salt water, ammonia, and gas from marble',['salt','water','ammonia','co2gas','tube'],'Ammonia burns the eyes and throat. In a real lab only a teacher runs this one.'],
    ['washing-soda','Soda ash','Heat baking soda dry',['bicarb','burner']],
    ['quicklime','Quicklime','Roast marble, very hot',['marble','burner'],'Very hot; quicklime burns wet skin.'],
    ['slaked','Slaked lime','Give quicklime a drink',['quicklime','water']],
    ['soda-crystals','Washing soda crystals','Dissolve plenty hot, then cool',['soda','water','burner']],
    ['chalk','Chalk from two clear liquids','Soda ash meets calcium',['soda','water','cacl2']],
    ['milky','Milky breath','Blow into limewater',['limewater','straw']],
    ['hard-water','Milky turns clear','Keep blowing',['limewater','straw']]]},
  {g:'Flame colours',e:[
    ['f-na','Sodium yellow','Loop: common salt',['salt','loop']],
    ['f-li','Lithium crimson','Loop: the red one',['licl','loop']],
    ['f-k','Potassium lilac','Loop: a pale one',['kcl','loop']],
    ['f-ca','Calcium brick red','Loop: the metal in chalk',['cacl2','loop']],
    ['f-cu','Copper blue-green','Loop: the firework one',['cuso4','loop']],
    ['f-iron','Iron sparks','Loop: a grey powder',['iron','loop']]]},
];
BOOK.push({g:'The wet floor',e:[
    ['w-dry','Rubber only helps while everything stays dry: a wet floor, a second wire at a different voltage such as the neutral, or a metal tap whose pipes are earthed, changes that','Chappals on, everything dry.',[]],['w-bird','The bird on the wire','Look out of the window',[]],['w-wetsole','Wet chappals','Same chappals, one puddle',[]],['w-barewet','A very dangerous way to stand','No chappals, one puddle',[]],
    ['w-tap','Chappals did not help','A metal tap can be another road to earth, if its pipes are earthed.',[]],['w-both','Nothing trips','A breaker cannot stop this one.',[]],['w-fuse','The fuse did nothing','A fuse guards the wire, not you.',[]],['w-rccb','A jolt, then off','Fit the box that counts what comes back',[]],['w-earth','You felt little or nothing, because the fault took the earth wire','Give the fault an easier road to earth than your body is.',[]]]});
export const BOOK_IDS = BOOK.flatMap(g=>g.e.map(e=>e[0]));

// What the DO NOT MIX card dares you to do, in order. Every one ends in something worth seeing.
export const DARES = ['k-water','pink','h2s','paste','blood','snake','volcano','royal-blue','salt-made','mg','golden','pop','silver-tree','ester','shake','starch','crystals','cabbage','bleached','milky','plating','solvay'];

export const TOOLS = [
  {id:'burner',name:'Burner'},{id:'bath',name:'Hot bath'},{id:'splint',name:'Flame'},{id:'shake',name:'Shake'},{id:'loop',name:'Flame test'},{id:'ice',name:'Ice bath'},{id:'burette',name:'Burette'},
  {id:'straw',name:'Blow'},{id:'tube',name:'Gas tube'},{id:'battery',name:'Battery'},{id:'filter',name:'Filter'},{id:'still',name:'Distil'},{id:'magnet',name:'Magnet',say:'magnetFe'},{id:'balloon',name:'Balloon',say:'balloon'},{id:'keep',name:'Bottle it'},{id:'empty',name:'Empty'},
];

export const MYSTERY = ['water','hcl','naoh','ammonia','vinegar','limewater','peroxide','ki','licl','agno3','cacl2','pbno3']; // kcl is a powder here, so it cannot hide among clear liquids

// Rank rule (content file 2): steps from the shelf, plus one for each ingredient past two, plus one for heat, plus one for
// precision. Making an ingredient yourself adds its steps. The names live here and nowhere else.
export const RANKS = [
  {name:'Curious',from:1,line:'Two things, one glass.'},{name:'Nerd',from:3,line:'You planned that.'},{name:'Super nerd',from:4,line:'Several steps and no slips.'},
  {name:'Bookworm',from:5,line:'Do you ever go outside?'},{name:'Walking encyclopaedia',from:6,line:'Please teach the class.'}];
export const rankOf = score => RANKS.reduce((a,r,i)=>score>=r.from?i:a,0);
const STEPS={'w-wetsole':2,'w-barewet':2,'w-tap':3,'w-both':3,'w-fuse':3,'w-rccb':3,'w-earth':4,golden:2,crystals:2,snow:2,'soda-crystals':2,'blue-crystals':2,'blue-black':2,starch:2,violet:2,iodoform:2,solvay:2,'black-sulphide':2,'white-smoke':2,bleaching:2,'white-blue':2,'hard-water':2,'both-ways':2,relight:2,'co2-out':2,pop:2};
const PRECISE=new Set(['endpoint','golden','crystals','ester','both-ways','royal-blue','snow']), HEAT=new Set(['burner','bath','still']), TOOL=new Set(TOOLS.map(x=>x.id));
// Other things on the shelf that reach the same page by the same chemistry.
const ALT={volcano:['hcl','soda'],'balloon-co2':['hcl','soda','marble'],'balloon-h2':['magnesium','iron','vinegar'],litmus:['hcl','vinegar','ammonia','naoh','limewater'],rainbow:['vinegar','ammonia'],cabbage:['hcl','ammonia'],pink:['ammonia','limewater','sodium','lithium','potassium'],marble:['vinegar'],'metal-acid':['zinc','iron','vinegar'],pop:['magnesium','iron'],catalyst:['kmno4','fecl3'],relight:['fecl3','potato'],rust:['ammonia','bicarb','soda'],plating:['zinc','magnesium'],'cuco3-acid':['vinegar'],h2s:['h2so4'],'purple-gone':['peroxide','hcl'],'black-sulphide':['pbno3','agno3'],'co2-out':['vinegar','bicarb','fizzy'],curds:['kcl','cacl2','licl','hcl','nh4cl'],bleached:['univ','cabbage'],chalk:['bicarb'],blood:['iron'],ferment:['glucose'],'orange-green':['feso4','peroxide'],milky:['marble','co2gas'],'hard-water':['marble','co2gas'],solvay:['marble','hcl','bicarb','co2gas'],ammonia:['nh4cl','quicklime','naoh'],electro:['hcl','kcl'],endpoint:['hcl','naoh','vinegar','h2so4d'],'both-ways':['zinc','hcl'],'white-blue':['cuso4'],distil:['salt','water','fecl3','feso4','bluex','dichromate','fizzy','litmus','kcl'],'na-water':['hcl']};
export const PAGE = Object.fromEntries(BOOK.flatMap(g=>g.e.map(([id,name,hint,mix,warn])=>{ const chem=mix.filter(x=>!TOOL.has(x)), need=chem.filter(x=>x!=='water').length;
  const score=(STEPS[id]||1)+Math.max(0,chem.length-2)+(mix.some(x=>HEAT.has(x))?1:0)+(PRECISE.has(id)?1:0);
  return [id,{id,name,hint,mix,warn,group:g.g,score,rank:rankOf(score),need:Math.max(need,1)+(id==='rainbow'||id==='litmus'?1:0),allow:new Set([...chem,...(ALT[id]||[])])}]; })));

// Pairs this bench refuses. has: what is in the glass; the bottle never gets to pour.
// a glass holding any of a refuses the bottles in b; a2 and b2 are the same pair the other way round.
export const REFUSE = [
  {id:'x-alkali-acid',a:['H2SO4c'],b:['sodium','potassium','lithium'],a2:['NaM','KM','LiM'],b2:['h2so4'],why:'Concentrated sulphuric acid and sodium, potassium or lithium react violently and give off poisonous gases.'},
  {id:'x-k-cl2',a:['Cl2'],b:['potassium','lithium'],a2:['KM','LiM'],b2:['chlorine'],why:'Potassium and lithium burn fiercely in chlorine, which is a poison gas.'},
  {id:'x-cl2-nh3',a:['Cl2','Cl2aq'],b:['ammonia','nh4cl'],a2:['NH3','NH4','NH4Cls','CuNH3','ZnNH3'],b2:['chlorine'],why:'With excess ammonia, chloramine forms. With excess chlorine, nitrogen trichloride forms, which can explode.'},
  {id:'ocl-nh3',a:['OCl','Bleach'],b:['ammonia','nh4cl'],a2:['NH3','NH4','NH4Cls','CuNH3','ZnNH3'],b2:[],why:'Not on this bench: bleach and ammonia make chloramine, a choking gas.'},
  {id:'x-metal-conc',dry:1,a:['H2SO4c'],b:['zinc','magnesium','iron','fes'],a2:['ZnM','MgM','FeM','FeS'],b2:['h2so4'],why:'Concentrated sulphuric acid on zinc, magnesium, iron sulphide or hot iron gives off choking gas and spits. Acid goes into water, never the other way round.'},
  {id:'x-zn-s',dry:1,a:['ZnM','MgM'],b:['sulphur'],a2:['S','Smelt'],b2:['zinc','magnesium'],why:'Zinc and magnesium react fiercely with sulphur when heated, and magnesium burns.'},
  {id:'x-ag-nh3',a:['Ag','AgCl','Ag2O','Ag2CO3','AgI','AgSCN','Ag2CrO4'],b:['ammonia','nh4cl'],a2:['NH3','CuNH3','ZnNH3','NH4','NH4Cls'],b2:['agno3'],why:'Silver and ammonia can dry into something that explodes at a touch. Not on this bench.'},
  {id:'x-mn-fuel',a:['KMnO4s','MnO4'],b:['magnesium','zinc','iron','sugar','glucose','sulphur','h2so4','ethanol'],a2:['MgM','ZnM','FeM','sugar','sugarAq','glucose','S','Smelt','H2SO4c','EtOH'],b2:['kmno4'],why:'Permanganate is an oxidiser. With fuel or concentrated sulphuric acid, it can catch fire or explode.'},
];

// What happens when you push it. why is what the caption says; the engine decides when.
export const SLIPS = {
  over:{t:'It overflowed',why:'A glass filled to the brim has no room for the bubbles. Stop at half.'},
  splash:{t:'Splash',why:'Poured too fast. Tilt slowly and let it run down the side.'},
  boil:{t:'It boiled over',why:'Too full and too hot. Turn the flame down, or start with less.'},
  bump:{t:'It spat',why:'Steam bubbles burst through the last of the liquid. Turn the flame down before it dries.'},
  foam:{t:'It foamed over',why:'The gas came faster than it could leave. Add a little at a time.'},
  shake:{t:'It slopped out',why:'Swirl, do not shake. Half of it is on the bench.'},
  broken:{t:'The crystals broke up',why:'Crystals want to be left alone. Shaking snaps them and starts hundreds of tiny ones.'},
  hot:{t:'It spat',why:'The reaction made more heat than the glass could lose. Add it slowly and let it cool between.'},
  acid:{t:'The spit',why:'Water hit strong acid, boiled at once and threw acid out of the glass. Acid goes into water, never the other way round.'},
  acid2:{t:'It spat and charred',why:'Ethanol went into strong acid. Add the acid slowly to cool ethanol, never the reverse.'},
  muddy:{t:'Muddy',why:'Two indicators at once, and the colours hide each other. One indicator for each test.'},
  strong:{t:'Too much indicator',why:'The dye is so strong that you cannot read the change. A drop or two is enough.'},
  crackCold:{t:'The glass cracked',why:'Red-hot glass met something cold. One side shrank faster than the other. Let it cool first.'},
  crackDry:{t:'The glass cracked',why:'There was nothing in it to carry the heat away. Never heat an empty glass.'},
  fuel:{t:'Worse',why:'That was fuel. Never pour anything that burns onto a fire: the flame can run up into the bottle.'},
  drop:{t:'Dropped it',why:'Broken glass is swept up with a brush, never picked up with fingers, and it goes in a bin of its own.'},
  bang:{t:'Bang',why:''},
};

// Fires. For each way of fighting one: ok 1 puts it out, 0 does nothing, -1 makes it worse.
export const FIRES = {
  EtOH:{name:'Ethanol is on fire',flame:'blue',col:'#4f8dff',tip:'#a9ccff',faint:.62,lid:[1,'No air, no fire. Covering is the first thing to try on a small fire in a glass.'],sand:[1,'Sand shuts out the air.'],co2:[1,'Carbon dioxide pushes the air away and leaves nothing behind.'],water:[-1,'The water spread the burning ethanol, so now the bench is on fire too. Cover it instead.'],wait:'It has nearly run out of fuel. Do not leave it: cover the glass, and keep everyone back.'},
  Pool:{name:'The bench is on fire',flame:'blue',col:'#4f8dff',tip:'#a9ccff',faint:.8,lid:[1,'A fire blanket: no air, no fire.'],lidName:'fire blanket',sand:[1,'Sand soaks up the liquid and shuts out the air.'],co2:[1,'Carbon dioxide pushes the air away and leaves nothing behind.'],water:[-1,'Burning liquid rides on the water and spreads. Smother it instead.'],wait:'A bench fire does not stop by itself. Cover it and keep back.'},
  S:{name:'Sulphur is on fire',flame:'blue',col:'#3f5cff',tip:'#7f8dff',faint:.85,lid:[1,'No air, no fire. The lid also stops the choking gas.'],sand:[1,'It is covered, so the air cannot reach it.'],co2:[1,'Carbon dioxide pushes the air away. The choking gas is still about, so keep back.'],water:[-1,'A hard jet of water scatters burning sulphur and spreads it. Cover it instead.'],wait:'It burned away. The gas it made is the bigger problem.'},
  Mg:{name:'Magnesium is on fire',flame:'white',col:'#ffffff',tip:'#ffffff',faint:1,lid:[0,'A lid is no match for a metal this hot. Dry sand.'],sand:[1,'Dry sand is right for a burning metal.'],co2:[-1,'Magnesium keeps burning in carbon dioxide. It tears the oxygen out of it.'],water:[-2,'Burning magnesium tears water apart, and the hydrogen flares up. Dry sand, always.'],wait:'It burned away to white ash.'},
};

// Emptying a glass. The first line whose substances are in the glass decides. to: where it goes; away: only a teacher clears it. DRAIN: the acidity a drain takes, as pH.
// The words show when a glass is held over the wrong place: t is the card's title, why its one line.
export const DRAIN=[4.5,10.5];
// The only things a sink or a bin may take, in small amounts. Allowed is not harmless: acid and alkali stand here because the acidity line and the boiled-dry line catch them first. Whatever is not named here, or above, goes in the jar.
export const ALLOWED=['H2O','H','OH','Na','K','Ca','Cl','SO4','NO3','HCO3','CO3','Ac','HAc','CO2aq','CaCO3p','CaCO3','CaSO4','Gypsum','Plaster','NaCls','KCls','NaHCO3s','Na2CO3s','Na2CO3X','sugar','sugarAq','caramel','C','glucose','syrup','protein','starch','soap','yeast','Potato','cabbage','phph','litmus','univ','CO2v','yeastX','PotatoX'];
// Boiled dry, a thing is judged by what it is and not by being dry: an alkali still burns, a nitrate still feeds a fire.
export const NOT_DRY=['OH','H','HAc','NO3','phph','univ','litmus']; // the three indicators are drops in alcohol or water, and bare drops are not for a bin
export const BITS=['CaCO3','Potato','PotatoX','C','Gypsum','Plaster'];
export const WASTE=[
  {id:'Pb',to:'jar',sp:['Pb','PbOH4','PbI2aq','PbOH2','PbCl2','PbSO4','PbCO3','PbSCN2','PbI2','PbS','PbCrO4','PbM','PbI2X'],t:'Lead goes in the waste jar',why:'Lead is poisonous and builds up in living things. None of it may go down a drain or into a bin.'},
  {id:'Cr',to:'jar',sp:['Cr2O7','CrO4','Cr3','CrOH4','CrOH3'],t:'Chromium goes in the waste jar',why:'Orange dichromate can cause cancer, and chromium harms life in water. It never goes down a drain.'},
  {id:'Ag',to:'jar',sp:['Ag','Ag2CrO4','AgCl','AgI','AgSCN','Ag2O','Ag2CO3','Ag2S','AgM'],t:'Silver goes in the waste jar',why:'Silver is deadly to small water life, and it is worth saving.'},
  {id:'Cu',to:'jar',sp:['Cu','CuNH3','CuOH2','CuCO3p','CuI','CuSCN2','CuO','Cu2O','CuS','CuM','CuCO3','CuOs','CuSO4X','CuSO4A','Bened','Biuret','BiuP'],t:'Copper goes in the waste jar',why:'Copper is very poisonous to fish and other water life, so it is kept out of the drain and the bin.'},
  {id:'Zn',to:'jar',sp:['Zn','ZnOH4','ZnNH3','ZnOH2','ZnCO3','ZnM','ZnS'],t:'Zinc goes in the waste jar',why:'Zinc is very poisonous to life in water.'},
  {id:'Mn',to:'jar',sp:['MnO4','Mn','MnO2','KMnO4s','MnO2s','K2MnO4s'],t:'Manganese goes in the waste jar',why:'Purple permanganate can set things in a bin on fire, and it poisons life in water.'},
  {id:'bleach',to:'jar',sp:['OCl','Cl2aq','Bleach'],t:'Bleach goes in a waste jar of its own',why:'With an acid, in a drain or in a jar, it gives off chlorine, a poison gas.'},
  {id:'sulphide',to:'jar',sp:['H2Saq','FeS','MgS'],t:'Sulphides go in a waste jar of their own',why:'With an acid, in a drain or in a jar, they give off hydrogen sulphide, a poison gas.'},
  {id:'iodine',to:'jar',sp:['I2','I2st','IO3','I','CHI3'],t:'Iodine and iodide go in the waste jar',why:'Iodine is very poisonous to life in water, and a drain does not break iodide down.'},
  {id:'SCN',to:'jar',sp:['SCN','FeSCN'],t:'Thiocyanate goes in a waste jar of its own',why:'It harms life in water, and strong acid can make it give off a poison gas.'},
  {id:'strong',to:'jar',sp:['H2SO4c'],t:'Strong acid goes in a dry waste jar of its own',why:'Concentrated sulphuric acid can boil and spit when it meets water, in a sink or in a jar. In a real lab a teacher does this.'},
  {id:'chlorine',to:'away',sp:['Cl2'],t:'Not in any of these',why:'Chlorine is a poison gas. In a real lab only a teacher clears it, in a fume cupboard.'},
  {id:'lime',to:'jar',sp:['CaO','CaOH2'],t:'Lime goes in a waste jar of its own, kept dry',why:'Quicklime gets very hot when it meets water, and slaked lime burns the eyes.'},
  {id:'burns',to:'jar',sp:['MgM','S','Smelt','Sp'],t:'This one burns',why:'Magnesium and sulphur can catch fire, so this lab keeps them out of the bin, each in a dry waste jar of its own.'},
  {id:'alkali',to:'away',t:'Not in any of these',why:'Any water in a bin or a sink sets these metals fizzing, and they can catch fire. In a real lab only a teacher uses up the scraps.'},
  {id:'wait',to:'wait',t:'Hands off',why:'It is still at work. Leave it until it has finished.'},
  {id:'hot',to:'wait',t:'Let it cool first',why:'Hot glass burns skin and can crack in cold water, and something still glowing can set a bin on fire.'},
  {id:'unknown',to:'jar',t:'Unknown goes in a waste jar of its own',why:'When nobody knows what it is, it is treated as harmful and mixed with nothing.'},
  {id:'gas',to:'away',t:'Not in any of these',why:'This mix can give off a poison gas. In a real lab only a teacher clears it, in a fume cupboard.'},
  {id:'pair',to:'away',t:'Not in any of these',why:'Shut up in a jar, this mix can heat up, catch fire or burst it. In a real lab only a teacher clears it.'},
  {id:'fuel',to:'jar',t:'Fuel goes in a waste jar of its own',why:'Ethanol catches fire easily, so this lab keeps it out of the drain, even thinned with water.'},
  {id:'caustic',to:'jar',t:'Caustic goes in a dry waste jar of its own',why:'An alkali boiled dry still burns skin and eyes.'},
  {id:'ask',to:'jar',t:'When in doubt, a waste jar of its own',why:'Schools differ on this one. Nobody guesses with a drain: it is kept until someone who knows has looked.'},
  {id:'acid',to:'jar',t:'Too acid for the sink',why:'School drains take only what is close to neutral. Neutralise it first, with a teacher, or use a waste jar for acids.'},
  {id:'base',to:'jar',t:'Too alkaline for the sink',why:'School drains take only what is close to neutral. Neutralise it first, with a teacher, or use a waste jar for alkalis.'},
  {id:'dry',to:'bin',t:'Solids, safe for the bin in small amounts once any liquid is poured off',why:'They can block a sink.'}, {id:'dryJar',to:'bin',t:'Solids, safe for the bin in small amounts once any liquid is poured off',why:'The waste jar is for what can do harm.'},
  {id:'wet',to:'sink',t:'Safe for the sink in small amounts',why:'Wash it away with plenty of water. A bin is for dry things.'}, {id:'wetJar',to:'sink',t:'Safe for the sink in small amounts',why:'Wash it away with plenty of water. The waste jar is for what can do harm.'},
];

// Awards. test gets the save: pages {id:{clean}}, and counts of things done.
// Every way a clean run can end, in the words the award uses. mishap() in chem.js reads this list, so the sentence and the code cannot differ.
export const MISHAPS = [['spill','over','splash','boil','foam','shake','fuel'],['spit','bump','hot','acid','acid2'],['crack','crackCold','crackDry','drop'],['broken crystals','broken'],['too much or muddy indicator','strong','muddy'],['bang','bang'],['flash','flash'],['burst balloon','burst'],['electric shock','shock'],['a fire nobody meant to light','pool','ignite']];

// An award says only what the pupil really did. pages: earned by clean pages; n: the number its line may name (tests hold both to the table).
const byPages=(...pages)=>({pages,test:s=>pages.every(p=>s.pages[p]?.clean)});
export const AWARDS = [
  {id:'first',name:'Hello, chemistry',line:'Your first clean result.',test:s=>Object.keys(s.pages).some(id=>s.pages[id].clean&&id!=='spit')},
  {id:'bang',name:'Eyebrows optional',line:'Survived three bangs.',n:3,test:(s,a)=>s.n.bang>=a.n},
  {id:'glass',name:'Smashing time',line:'Broke ten glasses and swept up after yourself.',n:10,when:'ten glasses broken, by a bang, by heat or by dropping them, and the bench swept at least once by the player',test:(s,a)=>s.n.glass>=a.n&&s.n.swept>=1},
  {id:'sorted',name:'Sink, jar or bin',line:'Emptied ten glasses in the right place, first try.',n:10,test:(s,a)=>s.n.sorted>=a.n},
  {id:'spotless',name:'Spotless',line:'Found five pages, then left every glass empty and the bench clean.',n:5,when:'five clean pages since the game was opened, then all three glasses emptied and nothing left on the bench',test:s=>s.n.spotless>=1},
  {id:'streak',name:'Quiet bench',line:'Ten clean pages in a row. Any mishap in between starts the count again.',n:10,when:'ten clean pages in a row; a mishap is any '+MISHAPS.map(m=>m[0]).join(', ').replace(/, (?=a fire)/,', or ')+', and each one starts the count again',test:(s,a)=>s.streak>=a.n},
  {id:'fire',name:'Fire marshal',line:'Covered a spirit fire and never touched the water.',test:s=>s.n.covered>=1},
  {id:'flames',name:'Flame detective',line:'All five flame colours.',n:5,...byPages(...FLAMES.filter(f=>!f.sparks).map(f=>f.book))},
  {id:'salt',name:'Salt of the earth',line:'Salt and baking soda made, then heated baking soda to soda ash yourself.',...byPages('salt-made','solvay','washing-soda')},
  {id:'lime',name:'Full circle',line:'Marble to quicklime to slaked lime, then back to chalk with carbon dioxide.',...byPages('quicklime','slaked','milky')},
  {id:'crystal',name:'Crystal keeper',line:'Grew alum crystals and blue crystals, and left them alone.',...byPages('crystals','blue-crystals')},
  {id:'chain',name:'Clean chain',line:'Soda ash to chalk with calcium chloride, chalk to gas with acid, gas to milky limewater.',when:'done as one chain: the chalk just made in a glass meets acid there, and the gas tube carries that gas into limewater until it turns milky',test:s=>s.n.chain>=1},
  {id:'drop',name:'Steady hand',line:'Stopped a titration on the very drop.',test:s=>!!s.pages.endpoint?.clean},
  {id:'mystery',name:'Label maker',line:'Named three mystery bottles.',n:3,test:(s,a)=>s.n.mystery>=a.n},
  {id:'week',name:'Seven labels',line:'Named the mystery bottle seven days in a row.',n:7,test:(s,a)=>(s.best||0)>=a.n},
  {id:'one',name:'One look',line:'Named the mystery bottle of the day with a single test and no wrong guess.',test:s=>Object.values(s.days||{}).some(d=>d.t===1&&!d.w)},
  {id:'air',name:'Party supplies',line:'Filled a balloon that sinks and a balloon that floats.',...byPages('balloon-co2','balloon-h2')},
];

// Everything else the game says about chemistry, kept here so that the reviewers read it too.
export const SAYS = {
  pink:{t:'Hot pink',why:'Phenolphthalein is colourless in acid, pink from about pH 8.2, and colourless again in very strong alkali.'},
  lred:{t:'Litmus turns red',why:'Red means acid. The dye comes from a lichen.'}, lblue:{t:'Litmus turns blue',why:'Blue means alkali. The dye comes from a lichen.'},
  cred:{t:'Cabbage juice goes red',why:'The purple dye in the leaves turns red in acid.'}, cgreen:{t:'Cabbage juice goes green',why:'The same dye goes blue, green, then yellow as the alkali gets stronger.'},
  ured:{t:'Universal indicator: red',why:'Far on the acid side.'}, uorange:{t:'Universal indicator: orange',why:'On the acid side.'}, uyellow:{t:'Universal indicator: yellow',why:'Just on the acid side.'}, ugreen:{t:'Universal indicator: green',why:'Neutral: neither acid nor alkali.'}, ublue:{t:'Universal indicator: blue',why:'On the alkali side.'}, uviolet:{t:'Universal indicator: violet',why:'Far on the alkali side.'},
  snow:{t:'Crystal snow',why:'Chilled fast, thousands of crystals start at once, so none of them has time to grow big.'},
  end:{t:'The exact drop',why:'That is the end point: the acid and the alkali have cancelled out, and one more drop would tip it over.'},
  late:{t:'Past the end point',why:'You went too far, so the reading is too high. Slow down as the pink first shows and fades when you swirl.'},
  distil:{t:'Clean water comes over',why:'Mostly water boils and comes over clean. What was dissolved stays behind.'}, distilE:{t:'Ethanol comes over first',why:'Ethanol boils at a lower temperature than water, so it leaves first.'},
  magnet:{t:'The iron jumps out',why:'A magnet pulls iron and leaves sulphur behind. They were only mixed, so nothing new was made.'},
  magnetFe:{t:'The magnet takes the iron',why:'Iron is one of the few metals that a magnet pulls.'},
  magnetFeS:{t:'Nothing jumps',why:'The iron is joined to the sulphur now. Iron sulphide is a new substance, and this magnet does not pull the iron back out.'},
  magnetNo:{t:'Nothing jumps',why:'A magnet pulls iron. It does not pull copper, zinc, magnesium or most other metals.'},
  balloon:{t:'It blew up the balloon',why:'The fizz is a gas, and a gas takes up room. The balloon is the only room left.'},
  balloonUp:{t:'Up it goes',why:'Hydrogen is the lightest gas there is, so this balloon floats away.',danger:'Hydrogen burns. In a real lab only a teacher handles this balloon, far from any flame.'},
  balloonDown:{t:'Down it drops',why:'Carbon dioxide is heavier than air, so this balloon sinks to the bench.'},
  balloonPop:{t:'The balloon burst',why:'The glass made more gas than one balloon can hold.'},
  tube:{t:'Gas tube on',why:'Gas made in this glass now bubbles through the next one.'},
  still:{t:'Distilling',why:'Steam leaves, the cold tube turns it back into liquid, and it drips into the next glass.'},
  noFilter:{t:'Nothing to filter',why:'Filter paper holds back a solid and lets the liquid through. This glass does not have both.'},
  filter:{t:'The solid stays, the liquid runs through',why:'Filter paper has holes that let water pass and hold back solid grains.'},
  noflame:{t:'No colour',why:'Nothing in here colours a flame.'}, noburn:{t:'It does not burn',why:'The flame changes nothing here.'},
  alkali:{t:'Not on this bench',why:'Heated in open air, this metal catches fire.'},
};
// What gives each mystery bottle away. Shown after three wrong guesses, and with the answer.
export const CLUES = {water:'Clear and colourless. Neutral: universal indicator stays green.',hcl:'Universal indicator goes red, and marble fizzes hard.',naoh:'Pink with phenolphthalein, and a yellow-orange flame.',ammonia:'Pink with phenolphthalein, and plenty of it turns copper sulphate royal blue.',vinegar:'An acid, but a weak one: marble fizzes slowly.',limewater:'An alkali that goes milky when you blow into it.',peroxide:'Potassium iodide makes it fizz.',ki:'Lead nitrate turns it bright yellow.',licl:'The flame is crimson.',agno3:'A pinch of salt turns it into white curds. WARNING: Silver nitrate stains skin black and irritates the eyes. Gloves on.',cacl2:'The flame is brick red, and soda ash turns it white.',pbno3:'Potassium iodide turns it bright yellow.'};

// Safety lines that come from the chemical or the gas, never from the row, so two reactions of one chemical cannot warn differently.
// who: what is in it. gas: the harmful gases, used or made. has: the harm, as a row may already say it. say: what is added when it does not.
// light: a lesser harm, left out when the row already warns of something worse.
const named=re=>Object.keys(SPECIES).filter(s=>re.test(SPECIES[s].name||''));
export const CARE = [
  {id:'hydrogen sulphide',gas:['H2S','H2Saq'],has:/hydrogen sulphide is poisonous|it is poisonous/i,say:'Hydrogen sulphide is poisonous. Fume cupboard only.'},
  {id:'chlorine',gas:['Cl2','Cl2aq'],has:/chlorine is a poison gas|the gas is poisonous/i,say:'Chlorine is a poison gas. Fume cupboard only.'},
  {id:'sulphur dioxide',gas:['SO2','SO2aq'],has:/chokes|choking gas|fumes sting/i,say:'Sulphur dioxide chokes. Fume cupboard only.'},
  {id:'hydrogen chloride',gas:['HClg','HClaq'],has:/burns the nose and lungs/i,say:'Hydrogen chloride burns the nose and lungs. Fume cupboard only.'},
  {id:'ammonia gas',gas:['NH3g'],has:/burns the eyes and throat/i,say:'Ammonia burns the eyes and throat. Fume cupboard only.'},
  {id:'lead',who:named(/\blead\b/i),has:/lead (is|and chromium are both) poisonous.*gloves, and no sink/i,say:'Lead is poisonous. Gloves, and no sink.'},
  {id:'chromate',who:['Cr2O7','CrO4',...named(/chromate$/i)],has:/poisonous.*gloves, and no sink/i,say:'Chromates are poisonous and can cause cancer. Gloves, and no sink.'},
  {id:'strong acid',who:['H2SO4c'],has:/acid burns skin and eyes/i,say:'Concentrated acid burns skin and eyes. Goggles and gloves.'},
  {id:'alkali metal',who:['NaM','KM','LiM'],with:['H2O','EtOH'],has:/eye protection/i,say:'In a real lab only a teacher does this, behind a screen, with eye protection.'},
  {id:'hydrogen',who:['MgM','ZnM','FeM'],makes:['H2'],has:/hydrogen/i,say:'Hydrogen burns. In a real lab only a teacher lights it, from a small test tube held mouth down.'},
  {id:'ammonia',who:['NH3'],has:/ammonia burns|burns the eyes and throat/i,say:'Ammonia burns the eyes. Goggles on.'},
  {id:'silver nitrate',light:1,who:named(/silver/i),has:/stains skin black/i,say:'Silver nitrate stains skin black and irritates the eyes. Gloves on.'},
  {id:'quicklime',page:1,who:['CaO'],has:/burns (wet )?skin/i,say:'Quicklime burns skin and eyes.'},
  {id:'sodium hydroxide',page:1,light:1,who:['OH'],only:'naoh',has:/sodium hydroxide burns|caustic soda.*burns/i,say:'Sodium hydroxide burns the eyes. Goggles on.'},
];
export const careFor=(uses,makes,danger='',ids=null)=>{ const out=[]; for(const k of CARE){ if(k.page&&!ids||k.only&&!ids?.includes(k.only)) continue; if(k.gas){ if(!k.gas.some(s=>uses.has(s)||makes.has(s))) continue; } else if(!k.who.some(s=>uses.has(s)||!k.makes&&k.id!=='ammonia'&&makes.has(s))) continue; if(k.with&&!k.with.some(s=>uses.has(s))||k.makes&&!k.makes.some(s=>makes.has(s))||k.has.test(danger)||k.light&&(danger||out.length)) continue; out.push(k); } return out; };
const usesOf=r=>new Set([...Object.keys(r.needs||{}),...Object.keys(r.w||{}),...(r.any||[]),...(r.anyw||[])]);
const add=(ks,danger)=>[danger,...ks.map(k=>k.say)].filter(Boolean).join(' ')||undefined;
for (const r of ROWS) if (r.t) { const d=add(careFor(usesOf(r),new Set(Object.keys(r.makes||{})),r.danger),r.danger); if (d) r.danger=d; }
for (const p of Object.values(PAGE)) { const uses=new Set(p.mix.flatMap(id=>Object.keys(CHEMICALS.find(c=>c.id===id)?.give||{}))); p.warn=add(careFor(uses,new Set(),p.warn,p.mix),p.warn); }

// Words on the screen that are not chemistry: labels, headings, hints. [where it shows, the words, the second line of a caption]. Reviewers read these too, and word() in ui.js shows nothing that has not passed.
export const WORDS = {
  bin:['name of the tool that empties the glass in hand into the waste bin','Bin'], undo:['button, five seconds after a glass is emptied: puts the contents back','Undo'],
  heat:['heading over the tools Burner, Hot bath, Ice bath and Flame','Heat and cool'], mix:['heading over the tools Shake, Blow, Gas tube and Battery','Mix, move and power'], test:['heading over the tools Flame test and Burette','Test'], collect:['heading over the tools Filter, Distil, Magnet, Balloon and Bottle it','Collect'],
  yours:['heading over the bottles the player has made and kept','Yours'], mystery:['name under the button that opens the mystery bottle of the day','Mystery'], sound:['name under the button that turns the sound on and off','Sound'], notebook:['name on the button that opens the notebook','Notebook'], pages:['top bar, before the count of pages found, as in: Pages 4 of 84','Pages found'],
  thisGlass:['label over the glass that the next bottle will go into','This glass'], firstPour:['one line under the bench until the first bottle is poured','Tap a bottle to fill this glass.'], again:['button on a notebook page: shows its card once more','Read again'], diamond:['shown once, the first time the red diamond on a bottle is touched','Red diamond: read the warning before you pour.'],
  dontMix:['red tile in the top bar, above two bottle names such as Potassium and Water; a tap lights up both bottles','Do not mix'],
  dared:['caption after the first tap on the red tile','The red tile says do not mix','Their bottles are lit up in yellow below.'], lit:['caption after a tap on a page not found yet','Not found yet','Its bottles are lit up on the shelf.'], bench:['caption when an empty glass is emptied','Clean bench','Everything is wiped down.'],
  nothing:['caption when a second thing is poured in and this lab has no reaction written for the two. It must be true for every such pair, those that do react in life included','Not in this lab\'s book','That does not mean safe: it knows many mixes, not every one. Open the Notebook for an idea.'],
  noPull:['caption: the magnet over an empty glass','Nothing to pull','The glass is empty.'], noFuel:['caption: a flame to an empty glass','Nothing to burn','The glass is empty.'], loopClean:['caption: a flame test on an empty glass','No colour','The loop is clean. Put something in the glass first.'], noTitre:['caption: the burette over an empty glass','Nothing to measure','Put an acid and an indicator in the glass first.'],
  keepNot:['caption: bottling the mystery liquid','Not this one','Bottling it would print the name on the label. Test it instead.'], keepNone:['caption: bottling an empty glass','Nothing to bottle','Make something first.'], kept:['caption after bottling a product; its name comes first','bottled','It is on your own shelf now. Pour it into a clean glass to use it.'],
  bigger:['caption, shown once, after the player\'s second bang: how the size of a bang follows the amount of metal. The size in the game does follow it','More metal, a bigger bang','That is why the real piece is tiny. In a real lab only a teacher does this, behind a screen.'],
  wrecked:['heading in the notebook over a count of what has been broken','Wrecked'], wBangs:['under a number there','bangs'], wGlass:['under a number there','glasses broken'], wTiles:['under a number there','tiles cracked'], wClock:['under a number there: the wall clock, blown off the wall','clocks'], wSwept:['under a number there: times the player swept the bench','times swept up'], wBest:['under a number there: the biggest bang so far, where 1 is one piece of sodium','biggest bang (one piece of sodium is 1)'],
  sink:['name of the sink, on the place that lights up in the tray while a full glass is carried','Sink'], jar:['name of the jar for harmful waste, in the same place','Waste jar'], drop:['the same, for the bin','Bin'], oneJar:['caption the first time the waste jar is named or used; it also stands in the notebook','One jar stands in for many here','A real lab keeps a separate, labelled jar for each kind of waste, because some wastes make poison gas or fire when they mix.'],
  onFire:['caption: emptying a glass or leaving the bench during a fire','Something is on fire','Deal with that first. Never walk away from a fire.'], burnedOut:['caption when a fire ends by itself','It burned out','The gas it made is still there and can choke. Keep back.'], given:['caption when the mystery bottle is handed over','It is on your shelf','Pour it into a glass and test it. When you know, press Name the mystery.'], name:['button over the tray while the mystery bottle is out: opens the list of names to choose from','Name the mystery'],
  share:['button with a share picture, on a result card, a found notebook page and an award','Share'], shareFound:['the words that leave with a shared picture start so; then the title of the page in quotes','I found'], shareWon:['the same, for an award','I earned'], shareIn:['after that title; then the frozen line of that page, with its warning if it has one','in Do Not Mix.'], sharePlay:['last words of a shared caption, before the link to the game','Play it:'],
  copied:['small sign that fades after a tap on Share on a laptop: the words are copied and the picture is saved','Copied'], noCopy:['caption when the browser refuses to copy','It would not copy','Take a screenshot instead.'],
  copy:['button on the share card: puts the picture and its words, with the link, on the clipboard','Copy'],
  postX:['button beside Share: opens the post box on X with the caption and the link already in it; the player presses Post there','Post on X'], postThreads:['the same, for Threads','Post on Threads'],
  shareWarn:['stands in a caption for X in place of the warning, only when the whole caption is over 280 characters. The rule: whole caption if it fits; if not, the title, the whole line and these words; if that is still too long, the title, the first sentence and these words. Never a cut sentence. Also on the preview picture of a page that carries a warning','Read the warning in the game.'],
  goPlay:['the one button on the small page behind a shared link, seen only when a browser does not go on into the game by itself','Play it'],
  doneSoFar:['heading in the notebook over the pages already found, newest first','Done so far'], stillToFind:['heading in the notebook over the pages not found yet','Still to find'],
  countHow:['notebook, first lines: how a page gets in (on screen since the first version, now two lines)','A page counts when you make it cleanly: only what it needs, sensible amounts, nothing spilled.'], tapLit:['notebook, over the pages still to find (the second half of the same old sentence)','Tap a page and its bottles light up.'],
  seenHow:['notebook, under a page that was only seen (on screen since the first version)','Seen by accident. Make it cleanly and it counts.'],
  all:['button at the end of the shelf names: opens a sheet with every bottle; also the heading of that sheet','All'], search:['faint word in the box at the top of that sheet: finds a bottle by name or formula','Search'],
};

// What the air does to the assistant. Amounts are game measures: from is a whiff, green is the middle amount, dizzy is too much. Only where the source says so. says: what he does, read by the reviewers.
export const AIR = [
  {id:'H2S',kind:'rotten',from:.05,green:.25,dizzy:.75,says:'A whiff: he pinches his nose. More of it: he turns green, as if about to be sick, and never is. Too much: he lets go of his nose, puzzled, then goes dizzy, steps back and calls the teacher. For as long as the gas is there he keeps his nose pinched, or, when there is too much, keeps a hand up for the teacher. He does not smile.'},
  {id:'Cl2',kind:'cough',from:.05,dizzy:1.2,tears:1,says:'He coughs, his eyes water and he steps back. Too much: he feels sick and goes dizzy, then steps back and calls the teacher. For as long as the gas is there he keeps his hand over his mouth, coughs now and then and does not smile. Never green.'},
  {id:'SO2',kind:'cough',from:.05,says:'He coughs, waves it away and steps back. For as long as the gas is there he keeps his hand over his mouth, coughs now and then and does not smile. No tears. Never green, never dizzy.'},
  {id:'HClg',kind:'cough',from:.05,says:'He coughs, waves it away and steps back. For as long as the gas is there he keeps his hand over his mouth, coughs now and then and does not smile. No tears. Never green, never dizzy.'},
  {id:'NH3g',kind:'sting',from:.05,says:'His head snaps back, his eyes squeeze shut and he pulls away. For as long as the gas is there he stays turned away with his eyes narrowed and does not smile. No cough, no tears. Never green, never dizzy.'},
  {id:'I2g',kind:'tears',from:.05,tears:1,says:'His eyes water, he winces, steps back and puts a hand to his chest. For as long as the gas is there his eyes go on watering and he does not smile. No cough. Never green, never dizzy.'},
  {id:'white',kind:'dust',from:.1,says:'White smoke is a fine dust. One cough, and he waves it away. In a thick cloud of it he keeps his hand over his mouth and coughs now and then. No smell face, no tears. Never green, never dizzy.'},
];
// What a thing on the bench makes him do. when: the fact that starts it. says: what he does, read by the reviewers
export const HOT=44, COOL=40;
// made in a reaction, these are worth shining eyes: complex blue, blood red, blue-black, silver, golden plates
export const LOVELY=['CuNH3','FeSCN','I2st','AgM','PbI2X'];
export const DOES={
  pop:{when:'hydrogen goes off with a small pop at a lit splint',says:'He jumps, then grins. No soot.'},
  fire:{when:'something catches fire, or a glowing splint relights',says:'He leans back with wide eyes and both hands up. He does not cheer.'},
  phew:{when:'the fire is out: covered, or put out the right way',says:'He wipes his forehead and breathes out. Never when water has made the fire worse, and never while a harmful gas is still in the air.'},
  flare:{when:'magnesium burns, or a metal glows as it reacts',says:'He turns away with his arm across his eyes, then blinks at the spots.'},
  cold:{when:'a glass is put in ice, or a mixture that takes in heat',says:'He hugs himself and shivers slowly, his face goes a little blue and his breath shows.'},
  hot:{when:`while the burner or the hot bath is on and the glass has reached ${HOT} °C`,says:'He leans back, tugs at his collar and sweats. No fan.'},
  steam:{when:'steam comes off a glass',says:'He flinches back, his glasses fog up, and he wipes them. No smell face.'},
  spill:{when:'something overflows, splashes, boils over, foams over, slops out or spits, or a balloon bursts',says:'He winces, puts a hand over his eyes and peeks through his fingers.'},
  crack:{when:'a glass cracks',says:'He winces, hides behind his hand, peeks through his fingers, then puts a hand up for the teacher.'},
  oops:{when:'crystals are shaken to bits, a dye is too strong or two dyes are mixed, or a reaction is spoiled',says:'He pulls a face and shakes his head a little.'},
  marvel:{when:'a deep colour or bright metal appears: golden rain, a silver tree, royal blue, blood red, blue-black, or a flame test',says:'His eyes shine and he smiles with his hands together. He does not lean in, and his mouth stays shut.'},
  clap:{when:'crystals grow',says:'His eyes shine and he claps slowly, from where he stands.'},
  laugh:{when:'a mixture foams or gushes and the only gas is carbon dioxide or oxygen, the volcano too',says:'He jerks back, then laughs.'},
  recoil:{when:'an alkali metal is dropped into water or ethanol, or a mixture swells up and gives off anything besides carbon dioxide or oxygen',says:'He jerks back and stays wary. He does not laugh.'},
  shrug:{when:'two things are mixed and nothing can be seen to happen',says:'He looks at the glass, looks at the player and shrugs.'},
  stare:{when:'that happens a third time in the same glass',says:'He gives the player a flat stare.'},
  fold:{when:'it happens again after that, or three refused mixes come in a row',says:'He folds his arms and slowly shakes his head.'},
  thumb:{when:'a page is made cleanly',says:'A thumb up.'},
  hooray:{when:'a clean page brings a higher rank',says:'Both arms up.'},
  dance:{when:'an award is won',says:'A short dance.'},
  wary:{when:'a bottle from the teacher\'s cupboard is picked up, once for each bottle',says:'He gulps, pulls his goggles down and moves half a step back.'},
  scratch:{when:'the mystery bottle is poured, or a guess at it is wrong',says:'He scratches his head.'},
  fizz:{when:'bubbles of a gas with no smell come off',says:'His eyes follow the bubbles up, with a small smile.'},
  peer:{when:'a solid or a cloud appears in the glass',says:'He tilts his head and peers over his glasses.'},
  turn:{when:'what is in the glass changes colour',says:'His eyes widen and he points at the glass.'},
  know:{when:'an indicator changes colour',says:'He nods and puts one finger up.'},
  nod:{when:'a glass is emptied in the right place',says:'One short nod. No smile.'},
  gone:{when:'a solid dissolves, or a cloud clears',says:'He watches it go and gives a short nod.'},
  coat:{when:'a metal is eaten away or gets a coating',says:'His head goes to one side, his eyebrows go up, and he looks at the player.'},
  look:{when:'anything else is seen to change in a glass',says:'He looks at the glass, raises his eyebrows and nods.'},
  yawn:{when:'nobody touches anything for half a minute',says:'He drums his fingers, then yawns, at most once a minute.'},
};
// Smells that no harmful gas stands behind, by the word the smell line begins with. held: no source yet, so he does not act it
const GOOD='A good smell drifts to him: one small sniff, a nod and a slow smile. He does not lean in.';
export const SMELLS = [
  {smell:'pear drops',kind:'sweet',says:GOOD}, {smell:'toffee',kind:'sweet',says:GOOD}, {smell:'bread and beer',kind:'sweet',says:GOOD},
  {smell:'old hospital',kind:'odd',held:1,says:'A strange smell: he sniffs twice and looks puzzled.'},
];

// How a gas looks. Only a gas with a colour of its own is drawn as a cloud. A gas with none is seen as bubbles, and its smell as a sign: thin wavy lines.
const NONE='It has no colour, so no cloud is drawn.';
export const GAS_LOOK = {
  Cl2:{col:'#e6eda0',says:'A pale yellow-green cloud.'}, I2g:{col:'#8d50c6',says:'A purple cloud.'},
  H2S:{says:NONE}, SO2:{says:NONE}, NH3g:{says:NONE}, HClg:{says:NONE}, CO2:{says:NONE}, H2:{says:NONE}, O2:{says:NONE}, fruit:{says:NONE}, sweet:{says:NONE},
};
// Not gases: drops or fine solids hanging in the air, which can be seen
export const IN_AIR=['steam','white','smoke','rust'];
