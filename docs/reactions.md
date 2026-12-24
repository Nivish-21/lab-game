# Every line of chemistry and electricity in the game

Made by tools/table.mjs. checked-and-ok: 104, fixed-in-round-1: 155, new: 266.

| id | state | kind | what happens | what the game says | source |
|---|---|---|---|---|---|
| na-water | checked-and-ok | reaction | sodium -> sodium ions + hydroxide ions + hydrogen (with water; lit) BANG · 2Na + 2H₂O → 2NaOH + H₂ | Sodium meets water. Sodium rips water apart. The heat sets off the hydrogen it makes. WARNING: Behind a screen, with a speck of metal, or not at all. | S02 |
| k-water | checked-and-ok | reaction | potassium -> potassium ions + hydroxide ions + hydrogen (with water; lit) BANG · 2K + 2H₂O → 2KOH + H₂ | Potassium meets water. Potassium holds its outer electron more loosely than sodium, so it lights at once, with a lilac flame. WARNING: A real lab never does this. | W54 |
| li-water | checked-and-ok | reaction | lithium -> lithium ions + hydroxide ions + hydrogen (with water) · 2Li + 2H₂O → 2LiOH + H₂ | Lithium meets water. Same family as sodium, calmer: it floats and fizzes but does not catch fire. |  |
| na-etoh | fixed-in-round-1 | reaction | sodium + ethanol -> sodium ethoxide + hydrogen (with ethanol) · 2Na + 2C₂H₅OH → 2C₂H₅ONa + H₂ | Sodium in ethanol. Ethanol gives up hydrogen far more slowly than water, so sodium only fizzes. WARNING: Sodium can light its own hydrogen. Dry sand if it does, never water. | O10 |
| k-etoh | fixed-in-round-1 | reaction | potassium + ethanol -> potassium ethoxide + hydrogen (with ethanol) · 2K + 2C₂H₅OH → 2C₂H₅OK + H₂ | Potassium in ethanol. It fizzes faster than sodium does, but ethanol is still much gentler than water. WARNING: Potassium can light its own hydrogen. Dry sand if it does, never water. |  |
| li-etoh | fixed-in-round-1 | reaction | lithium + ethanol -> lithium ethoxide + hydrogen (with ethanol) · 2Li + 2C₂H₅OH → 2C₂H₅OLi + H₂ | Lithium in ethanol. A slow stream of hydrogen bubbles. |  |
| na-cl2 | fixed-in-round-1 | reaction | sodium + chlorine -> salt + white smoke (when heated) · 2Na + Cl₂ → 2NaCl | Metal and poison gas make table salt. Each sodium atom hands one electron to a chlorine atom, and the two cling together as salt. WARNING: Chlorine is a poison gas and burning sodium spits. A teacher does this in a fume cupboard. | S01 |
| na-cl2-lit | fixed-in-round-1 | reaction | sodium + chlorine -> (nothing new) (with sodium + chlorine; lit) | The sodium catches. Now it is warm enough to burn in the chlorine. WARNING: Chlorine is a poison gas. Fume cupboard only. | S01 |
| fe-cl2 | checked-and-ok | reaction | iron filings + chlorine -> iron(III) ions + chloride + brown smoke (above 200 C; dry) · 2Fe + 3Cl₂ → 2FeCl₃ | Iron glows in chlorine. Hot iron burns in chlorine to brown iron(III) chloride. WARNING: Chlorine is a poison gas. Fume cupboard only. |  |
| mg-cl2 | fixed-in-round-1 | reaction | magnesium + chlorine -> magnesium chloride + white smoke (dry; when heated) · Mg + Cl₂ → MgCl₂ | Magnesium burns in chlorine. Hot magnesium gives its electrons to chlorine and leaves white magnesium chloride. WARNING: Chlorine is a poison gas. Fume cupboard only. |  |
| cl2-lime | checked-and-ok | reaction | slaked lime + chlorine -> bleaching powder · 2Cl₂ + 2Ca(OH)₂ → CaCl₂ + Ca(OCl)₂ + 2H₂O | Bleaching powder. Slaked lime soaks up chlorine. The powder it makes whitens cloth and cleans drinking water. WARNING: Chlorine is a poison gas. Fume cupboard only. | S09 |
| cl2-in | fixed-in-round-1 | reaction | chlorine -> chlorine water (with water) · Cl₂ + H₂O ⇌ HCl + HOCl | Chlorine water. Some chlorine dissolves and makes an acid and a bleach. Try a dye in it. WARNING: Chlorine is a poison gas. Fume cupboard only. SMELL: swimming pool: chlorine | G06 |
| cl2-dye | fixed-in-round-1 | reaction | chlorine water -> (nothing new) (with chlorine water; with any of litmus, universal indicator, red cabbage juice) | The colour is wiped out. Chlorine water is an acid first and a bleach second: litmus goes red, then white. WARNING: Chlorine is a poison gas. Fume cupboard only. | G06 |
| cl2-i | fixed-in-round-1 | reaction | chlorine water + iodide -> iodine + chloride · Cl₂ + 2I⁻ → I₂ + 2Cl⁻ | Iodine is pushed out. Chlorine is more reactive than iodine and takes its electrons. WARNING: Chlorine is a poison gas. Fume cupboard only. | W30 |
| cl2-fe2 | fixed-in-round-1 | reaction | chlorine water + iron(II) ions -> iron(III) ions + chloride | Pale green turns yellow. Chlorine takes an electron from each iron(II). WARNING: Chlorine is a poison gas. Fume cupboard only. |  |
| cl2-oh | checked-and-ok | reaction | chlorine water + hydroxide ions -> chloride + bleach · Cl₂ + 2NaOH → NaCl + NaOCl + H₂O | Household bleach. Alkali soaks up chlorine and holds it as bleach. |  |
| cl2-perox | checked-and-ok | reaction | chlorine water + hydrogen peroxide -> hydrogen ions + chloride + oxygen | (silent) |  |
| ocl-h | checked-and-ok | reaction | bleach + hydrogen ions -> chlorine | The chlorine comes back. Acid lets chlorine out of bleach. WARNING: This is why bleach and acid toilet cleaner must never meet. The gas is poisonous. SMELL: swimming pool: chlorine |  |
| ocl-nh3 | fixed-in-round-1 | reaction | bleach + ammonia -> chloramine + alkali · NaOCl + NH₃ → NH₂Cl + NaOH | A gas you must not make. Bleach and ammonia make chloramine, a choking gas. Never mix them. WARNING: Never let bleach meet ammonia at home. The gas harms your lungs. SMELL: choking: chloramine |  |
| bleach-h | fixed-in-round-1 | reaction | bleaching powder + hydrochloric acid -> calcium chloride + chlorine · Ca(OCl)₂ + 4HCl → CaCl₂ + 2Cl₂ + 2H₂O | The chlorine comes back. Acid lets chlorine out of bleaching powder. WARNING: This is why bleach and acid toilet cleaner must never meet. The gas is poisonous. SMELL: swimming pool: chlorine |  |
| sugar-acid | checked-and-ok | reaction | sugar + concentrated sulphuric acid -> carbon + steam + sulphur dioxide · C₁₂H₂₂O₁₁ → 12C + 11H₂O | The black snake. Strong acid pulls the water out of sugar. What is left is carbon, puffed up by steam. WARNING: The fumes sting and the acid burns skin. Teachers do this in a fume cupboard. | W57 |
| salt-acid | fixed-in-round-1 | reaction | salt + concentrated sulphuric acid -> sodium hydrogensulphate + hydrogen chloride · NaCl + H₂SO₄ → NaHSO₄ + HCl | Steamy, choking fumes. Strong acid drives hydrogen chloride gas out of salt. It smokes in damp air. WARNING: It burns the nose and lungs. Fume cupboard only. SMELL: sharp and choking: hydrogen chloride |  |
| blue-dry | checked-and-ok | reaction | copper sulphate crystals -> dry copper sulphate (with concentrated sulphuric acid) | Blue crystals go white. The acid takes the water that was locked inside the crystals. Without it the blue is gone. | W31 |
| conc-carb | checked-and-ok | reaction | marble + concentrated sulphuric acid -> calcium sulphate + carbon dioxide | It fizzes, then stops. A skin of calcium sulphate grows over the marble and shuts the acid out. |  |
| conc-cuco3 | fixed-in-round-1 | reaction | copper carbonate + concentrated sulphuric acid -> copper(II) sulphate + carbon dioxide + water · CuCO₃ + H₂SO₄ → CuSO₄ + H₂O + CO₂ | Fizz. Acid breaks the carbonate and carbon dioxide comes off. |  |
| conc-bicarb | fixed-in-round-1 | reaction | baking soda + concentrated sulphuric acid -> sodium sulphate + carbon dioxide + water · 2NaHCO₃ + H₂SO₄ → Na₂SO₄ + 2H₂O + 2CO₂ | Furious fizz. Acid breaks the carbonate and carbon dioxide rushes out. |  |
| conc-metal | fixed-in-round-1 | reaction | copper metal + concentrated sulphuric acid -> copper sulphate + sulphur dioxide + water (hot) · Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O | Hot strong acid and copper. Hot strong acid and copper give copper sulphate and choking sulphur dioxide. WARNING: Choking gas. Fume cupboard only. SMELL: struck matches: sulphur dioxide |  |
| dilute | fixed-in-round-1 | reaction | concentrated sulphuric acid -> hydrogen ions + sulphate ions (heat) (with water) · H₂SO₄ → 2H⁺ + SO₄²⁻ | Strong acid into water. Mixing gives out a lot of heat. Acid goes into water, never the other way round. | P01 |
| ester | fixed-in-round-1 | reaction | ethanol + ethanoic acid -> ethyl ethanoate + water (with concentrated sulphuric acid; warmed in a hot bath) · CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O | A smell of pear drops. An acid and an alcohol join into an ester. Esters are why fruit smells of fruit. The strong acid only helps. WARNING: Warm it in a hot bath. Over a flame the ethanol vapour catches fire. SMELL: pear drops: an ester | W65 |
| iodoform | fixed-in-round-1 | reaction | ethanol + iodine + alkali -> iodoform (warmed) · C₂H₅OH + 4I₂ + 6NaOH → CHI₃ + HCOONa + 5NaI + 5H₂O | Yellow crystals that smell of hospitals. Iodine, alkali and ethanol make iodoform. Surgeons once dusted wounds with it. SMELL: old hospital: iodoform | O09 |
| blue-over | fixed-in-round-1 | reaction | dry copper sulphate -> copper(II) oxide + sulphur trioxide (dry; above 660 C) · CuSO₄ → CuO + SO₃ | Overheated. The white powder has broken down into black copper oxide. Stop heating as soon as the blue has gone. | H05 |
| n1 | fixed-in-round-1 | reaction | acid + alkali -> salt + water · H⁺ + OH⁻ → H₂O | Acid meets alkali. They cancel out and leave a salt and water, a little warmer than before. | A01 |
| n2 | fixed-in-round-1 | reaction | vinegar + alkali -> acetate + water | Vinegar meets alkali. They cancel out and leave a salt called an acetate, and water. | A02 |
| n3 | checked-and-ok | reaction | hydrogen ions + ammonia -> ammonium ions | Acid meets ammonia. They cancel out and leave an ammonium salt. The smell goes too. |  |
| n4 | checked-and-ok | reaction | vinegar + ammonia -> ammonium ions + acetate | Vinegar meets ammonia. They cancel out and leave an ammonium salt. Both smells go. |  |
| n5 | checked-and-ok | reaction | hydrogen ions + acetate -> vinegar | (silent) |  |
| n6 | fixed-in-round-1 | reaction | ammonium ions + hydroxide ions -> ammonia · NH₄⁺ + OH⁻ → NH₃ + H₂O | Ammonia is set free. A strong alkali pushes ammonia out of its salts. SMELL: sharp and stinging: ammonia | W18 |
| c1 | checked-and-ok | reaction | hydrogencarbonate + hydrogen ions -> carbon dioxide · HCO₃⁻ + H⁺ → H₂O + CO₂ | Fizz. Acid breaks up the carbonate. The bubbles are carbon dioxide. |  |
| c2 | checked-and-ok | reaction | hydrogencarbonate + vinegar -> acetate + carbon dioxide · NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂ | Volcano. Vinegar breaks up baking soda and carbon dioxide rushes out. It even gets colder. | W66 |
| c3 | checked-and-ok | reaction | carbonate + hydrogen ions -> carbon dioxide | Fizz. Acid breaks up the carbonate. The bubbles are carbon dioxide. |  |
| c4 | fixed-in-round-1 | reaction | carbonate + vinegar -> acetate + carbon dioxide · 2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂ | Fizz. Acid breaks up the carbonate. The bubbles are carbon dioxide. | O30 |
| c5 | checked-and-ok | reaction | hydrogencarbonate + hydroxide ions -> carbonate | (silent) |  |
| c6 | checked-and-ok | reaction | dissolved carbon dioxide + hydroxide ions -> carbonate | (silent) |  |
| c7 | checked-and-ok | reaction | dissolved carbon dioxide + ammonia -> ammonium ions + hydrogencarbonate | (silent) |  |
| c8 | checked-and-ok | reaction | dissolved carbon dioxide + carbonate -> hydrogencarbonate | (silent) |  |
| lime-clear | fixed-in-round-1 | reaction | calcium carbonate + dissolved carbon dioxide -> calcium(II) ions + hydrogencarbonate · CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂ | Milky turns clear again. Extra carbon dioxide turns the chalk into calcium hydrogencarbonate, which dissolves. Hard water is made this way. | L05 |
| fizz-solid | fixed-in-round-1 | reaction | dissolved carbon dioxide -> carbon dioxide (shaken) · H₂CO₃ ⇌ CO₂ + H₂O | Shaken fizzy drink. Shaking gives the gas thousands of tiny bubbles to escape into, so it all leaves at once. | X02 |
| fizz-warm | fixed-in-round-1 | reaction | dissolved carbon dioxide -> carbon dioxide (warmed) | The gas leaves. Warm water holds less gas than cold water. |  |
| fizz-slow | checked-and-ok | reaction | dissolved carbon dioxide -> carbon dioxide | (silent) |  |
| marble-h | fixed-in-round-1 | reaction | marble + hydrochloric acid -> calcium chloride + carbon dioxide · CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂ | Marble fizzes. Acid eats marble and gives off carbon dioxide. Acid rain does this to statues. | L06 |
| marble-a | fixed-in-round-1 | reaction | marble + vinegar -> calcium acetate + carbon dioxide · CaCO₃ + 2CH₃COOH → (CH₃COO)₂Ca + H₂O + CO₂ | Marble fizzes slowly. Vinegar is a weak acid, so the same reaction takes its time. | O20 |
| chalk-h | fixed-in-round-1 | reaction | calcium carbonate + hydrochloric acid -> calcium chloride + carbon dioxide | The cloud clears. Acid dissolves the fine chalk. |  |
| chalk-a | fixed-in-round-1 | reaction | calcium carbonate + vinegar -> calcium acetate + carbon dioxide | The cloud clears. Vinegar dissolves the fine chalk. |  |
| cuco3-h | fixed-in-round-1 | reaction | copper carbonate + hydrogen ions -> copper(II) ions + carbon dioxide · Cu₂(OH)₂CO₃ + 4HCl → 2CuCl₂ + 3H₂O + CO₂ | Green powder, blue liquid. Acid fizzes the carbonate away and leaves copper(II) ions in the water. | C02 |
| cuco3-a | fixed-in-round-1 | reaction | copper carbonate + vinegar -> copper(II) acetate + carbon dioxide | Green powder, blue liquid. Vinegar does it too, only slower. |  |
| pbco3-h | fixed-in-round-1 | reaction | lead carbonate + dilute acid -> lead(II) ions + carbon dioxide · PbCO₃ + 2H⁺ → Pb²⁺ + H₂O + CO₂ | (silent) |  |
| fes-h | checked-and-ok | reaction | iron sulphide + hydrogen ions -> iron(II) ions + hydrogen sulphide · FeS + 2HCl → FeCl₂ + H₂S | Rotten eggs. Acid frees hydrogen sulphide, the same gas that rotting eggs give off. WARNING: It is poisonous, and at high levels you stop smelling it. Fume cupboard only. SMELL: rotten eggs: hydrogen sulphide |  |
| mg-h | fixed-in-round-1 | reaction | magnesium + hydrogen ions -> magnesium chloride + hydrogen · Mg + 2HCl → MgCl₂ + H₂ | Magnesium races. Magnesium gives its electrons to the acid quickly. The bubbles are hydrogen. Try a flame. | M01 |
| zn-h | fixed-in-round-1 | reaction | zinc + hydrogen ions -> zinc chloride + hydrogen · Zn + 2HCl → ZnCl₂ + H₂ | Zinc fizzes. The metal pushes hydrogen out of the acid. Try a flame at the mouth. WARNING: Hydrogen burns. A teacher lights it, a little at a time. | M02 |
| fe-h | fixed-in-round-1 | reaction | iron filings + hydrogen ions -> iron(II) ions + hydrogen · Fe + 2HCl → FeCl₂ + H₂ | Iron fizzes slowly. Iron is less eager than zinc, so the bubbles come slowly and the water turns faintly green. | M03 |
| mg-a | fixed-in-round-1 | reaction | magnesium + vinegar -> magnesium acetate + hydrogen | Magnesium in vinegar. Weak acid, same gas: hydrogen, a little slower. |  |
| zn-a | fixed-in-round-1 | reaction | zinc + vinegar -> zinc acetate + hydrogen | Zinc in vinegar. A few lazy bubbles of hydrogen. |  |
| fe-a | checked-and-ok | reaction | iron filings + vinegar -> iron(II) ions + acetate + hydrogen | Iron in vinegar. Barely a bubble. Leave it for days and the vinegar eats the iron. |  |
| mg-cu | fixed-in-round-1 | reaction | magnesium + copper(II) ions -> magnesium(II) ions + copper metal · Mg + Cu²⁺ → Mg²⁺ + Cu | Copper appears. Magnesium pushes copper out of the water. The blue fades as copper leaves. |  |
| zn-cu | fixed-in-round-1 | reaction | zinc + copper(II) ions -> zinc(II) ions + copper metal · Zn + CuSO₄ → ZnSO₄ + Cu | Copper appears. Zinc pushes copper out of the water. The blue fades as copper leaves. | M11 |
| fe-cu | fixed-in-round-1 | reaction | iron filings + copper(II) ions -> iron(II) ions + copper metal · Fe + CuSO₄ → FeSO₄ + Cu | Iron turns to copper colour. Iron goes into the water and copper comes out onto the iron. Blue fades to pale green. | M10 |
| mg-pb | fixed-in-round-1 | reaction | magnesium + lead(II) ions -> magnesium(II) ions + lead metal | Grey lead appears. Magnesium is more reactive, so lead is pushed out as metal. |  |
| zn-pb | fixed-in-round-1 | reaction | zinc + lead(II) ions -> zinc(II) ions + lead metal | A lead tree. Zinc is more reactive, so lead grows on it as grey feathers. |  |
| mg-fe | fixed-in-round-1 | reaction | magnesium + iron(III) ions -> magnesium(II) ions + iron(II) ions · Mg + 2Fe³⁺ → Mg²⁺ + 2Fe²⁺ | (silent) |  |
| zn-fe | fixed-in-round-1 | reaction | zinc + iron(III) ions -> zinc(II) ions + iron(II) ions · Zn + 2Fe³⁺ → Zn²⁺ + 2Fe²⁺ | Yellow fades to pale green. The metal hands electrons to the iron and turns iron(III) into iron(II). |  |
| fe-fe | checked-and-ok | reaction | iron filings + iron(III) ions -> iron(II) ions | Yellow fades to pale green. Iron metal turns iron(III) into iron(II), which is pale green. |  |
| zn-i2 | checked-and-ok | reaction | iodine -> iodide (with any of zinc, magnesium, iron filings) | (silent) |  |
| cu-nh3-a | fixed-in-round-1 | reaction | copper(II) ions + a little ammonia -> copper hydroxide + ammonium ions · Cu²⁺ + 2NH₃ + 2H₂O → Cu(OH)₂ + 2NH₄⁺ | Pale blue, then watch. A little ammonia makes solid copper hydroxide. Add more. | W10 |
| cu-nh3 | fixed-in-round-1 | reaction | copper hydroxide + ammonia -> copper-ammonia complex + hydroxide ions (excess ammonia) · Cu(OH)₂ + 4NH₃ → [Cu(NH₃)₄]²⁺ + 2OH⁻ | Royal blue. Four ammonias wrap round each copper and the pale blue turns deep royal blue. | W10 |
| cunh3-h | fixed-in-round-1 | reaction | copper-ammonia complex + hydrogen ions -> copper(II) ions + ammonium ions | Royal blue fades. Acid steals the ammonia back. |  |
| cu-oh | fixed-in-round-1 | reaction | copper(II) ions + hydroxide ions -> copper hydroxide · Cu²⁺ + 2OH⁻ → Cu(OH)₂ | Pale blue jelly. Copper hydroxide does not dissolve, so it falls out as a pale blue solid. | C03 |
| cuoh-hot | checked-and-ok | reaction | copper hydroxide -> copper oxide (above 78 C) · Cu(OH)₂ → CuO + H₂O | Blue turns black. Heat drives water out of copper hydroxide and leaves black copper oxide. | E04 |
| cuoh-h | fixed-in-round-1 | reaction | copper hydroxide + hydrogen ions -> copper(II) ions | It dissolves. Acid turns the solid back into blue copper(II) ions in the water. |  |
| cuoh-a | fixed-in-round-1 | reaction | copper hydroxide + vinegar -> copper(II) acetate | (silent) |  |
| cuo-h | fixed-in-round-1 | reaction | copper oxide + hydrogen ions -> copper(II) ions · CuO + 2H⁺ → Cu²⁺ + H₂O | Black powder, blue liquid. Acid slowly dissolves copper oxide. Warm it to go faster. |  |
| cu-co3 | fixed-in-round-1 | reaction | copper(II) ions + carbonate -> basic copper carbonate · 2Cu²⁺ + CO₃²⁻ + 2OH⁻ → Cu₂(OH)₂CO₃ | Blue-green cloud. Copper carbonate does not dissolve, so it clouds the water. |  |
| cu-hco3 | fixed-in-round-1 | reaction | copper(II) ions + hydrogencarbonate -> basic copper carbonate + carbon dioxide · 2Cu²⁺ + 2HCO₃⁻ + H₂O → Cu₂(OH)₂CO₃ + CO₂ + 2H⁺ | Fizz and a blue-green cloud. Copper carbonate falls out and carbon dioxide leaves. |  |
| cu-i | fixed-in-round-1 | reaction | copper(II) ions + iodide -> copper(I) iodide + iodine · 2Cu²⁺ + 4I⁻ → 2CuI + I₂ | Blue turns muddy brown. Copper takes electrons from iodide. That frees brown iodine and leaves a pale solid. |  |
| cu-scn | fixed-in-round-1 | reaction | copper(II) ions + thiocyanate -> copper(I) thiocyanate · 2Cu²⁺ + 4SCN⁻ → 2CuSCN + (SCN)₂ | A white solid. Copper(II) and thiocyanate give white copper(I) thiocyanate. |  |
| cu-h2s | fixed-in-round-1 | reaction | copper(II) ions + hydrogen sulphide -> copper sulphide + hydrogen ions · Cu²⁺ + H₂S → CuS + 2H⁺ | Black at once. Copper grabs the sulphur and falls out as black copper sulphide. |  |
| cu-etoh | fixed-in-round-1 | reaction | copper(II) sulphate solution -> copper sulphate crystals (with ethanol) | Blue crystals fall out. Copper sulphate dissolves in water but hardly at all in ethanol. |  |
| fe-scn | fixed-in-round-1 | reaction | iron(III) ions + thiocyanate -> iron thiocyanate · Fe³⁺ + SCN⁻ → [Fe(SCN)]²⁺ | Blood red. Iron and thiocyanate make a deep red complex. | C05 |
| fescn-oh | checked-and-ok | reaction | iron thiocyanate + hydroxide ions -> iron(III) hydroxide + thiocyanate | The red breaks. Alkali takes the iron away as rust-brown solid. |  |
| fescn-nh3 | checked-and-ok | reaction | iron thiocyanate + ammonia -> iron(III) hydroxide + thiocyanate + ammonium ions | (silent) |  |
| fe3-oh | checked-and-ok | reaction | iron(III) ions + hydroxide ions -> iron(III) hydroxide · Fe³⁺ + 3OH⁻ → Fe(OH)₃ | Rust, made in a second. Iron(III) hydroxide does not dissolve. It is close cousin to rust. | C04 |
| fe3-nh3 | checked-and-ok | reaction | iron(III) ions + ammonia -> iron(III) hydroxide + ammonium ions | Rust, made in a second. Ammonia makes the water alkaline and iron(III) hydroxide falls out. |  |
| fe3-hco3 | checked-and-ok | reaction | iron(III) ions + hydrogencarbonate -> iron(III) hydroxide + carbon dioxide | Fizz and rust. Iron(III) is acidic enough to fizz with baking soda, and it falls out rust brown. |  |
| fe3-co3 | checked-and-ok | reaction | iron(III) ions + carbonate -> iron(III) hydroxide + carbon dioxide | (silent) |  |
| feoh3-h | checked-and-ok | reaction | iron(III) hydroxide + hydrogen ions -> iron(III) ions | The rust dissolves. Acid is how rust removers work. |  |
| fe3-i | checked-and-ok | reaction | iron(III) ions + iodide -> iron(II) ions + iodine | Iodine is set free. Iron(III) takes an electron from iodide and brown iodine appears. |  |
| fe3-h2s | checked-and-ok | reaction | iron(III) ions + hydrogen sulphide -> iron(II) ions + fine sulphur + hydrogen ions | Milky sulphur. Iron(III) turns the gas into fine sulphur. |  |
| fe2-perox | checked-and-ok | reaction | iron(II) ions + hydrogen peroxide + hydrogen ions -> iron(III) ions · 2Fe²⁺ + H₂O₂ + 2H⁺ → 2Fe³⁺ + 2H₂O | Pale green turns yellow. Peroxide takes an electron from iron(II) and makes iron(III). | W29 |
| fe2-perox-n | checked-and-ok | reaction | iron(II) ions + hydrogen peroxide -> iron(III) ions + iron(III) hydroxide | Pale green turns rusty. Peroxide takes an electron from iron(II). With no acid about, some falls out as brown iron(III) hydroxide. |  |
| fe2-oh | checked-and-ok | reaction | iron(II) ions + hydroxide ions -> iron(II) hydroxide · Fe²⁺ + 2OH⁻ → Fe(OH)₂ | Dirty green solid. Iron(II) hydroxide is green. Leave it in air and it goes rusty. | W11 |
| fe2-nh3 | checked-and-ok | reaction | iron(II) ions + ammonia -> iron(II) hydroxide + ammonium ions | Dirty green solid. Iron(II) hydroxide is green. Leave it in air and it goes rusty. |  |
| fe2-co3 | checked-and-ok | reaction | iron(II) ions + carbonate -> iron(II) carbonate | (silent) |  |
| fe2-hco3 | checked-and-ok | reaction | iron(II) ions + hydrogencarbonate -> iron(II) carbonate + carbon dioxide | (silent) |  |
| feoh2-air | checked-and-ok | reaction | iron(II) hydroxide -> iron(III) hydroxide | (silent) | W11 |
| feoh2-h | checked-and-ok | reaction | iron(II) hydroxide + hydrogen ions -> iron(II) ions | (silent) |  |
| cr-pb | fixed-in-round-1 | reaction | chromate + lead(II) ions -> chrome yellow · Pb²⁺ + CrO₄²⁻ → PbCrO₄ | Chrome yellow. Lead chromate does not dissolve. It once coloured school buses and paintings of sunflowers. WARNING: Lead and chromium are both poisonous. Gloves, and no sink. |  |
| cr2-pb | fixed-in-round-1 | reaction | dichromate + lead(II) ions -> chrome yellow + hydrogen ions · 2Pb²⁺ + Cr₂O₇²⁻ + H₂O → 2PbCrO₄ + 2H⁺ | Chrome yellow. Lead chromate does not dissolve. It once coloured school buses and paintings of sunflowers. WARNING: Lead and chromium are both poisonous. Gloves, and no sink. |  |
| cr-ag | fixed-in-round-1 | reaction | chromate + silver(I) ions -> silver chromate · 2Ag⁺ + CrO₄²⁻ → Ag₂CrO₄ | Brick red solid. Silver chromate does not dissolve. |  |
| cr2-ag | fixed-in-round-1 | reaction | dichromate + silver(I) ions -> silver chromate + hydrogen ions · 4Ag⁺ + Cr₂O₇²⁻ + H₂O → 2Ag₂CrO₄ + 2H⁺ | Brick red solid. A red silver salt falls out. |  |
| cr-oh | checked-and-ok | reaction | dichromate + hydroxide ions -> chromate · Cr₂O₇²⁻ + 2OH⁻ ⇌ 2CrO₄²⁻ + H₂O | Orange turns yellow. Alkali splits orange dichromate into yellow chromate. Acid turns it back. |  |
| cr-h | checked-and-ok | reaction | chromate + hydrogen ions -> dichromate | Yellow turns orange. Acid joins yellow chromate back into orange dichromate. |  |
| cr-fe | checked-and-ok | reaction | dichromate + iron(II) ions + hydrogen ions -> chromium(III) ions + iron(III) ions | Orange turns green. Iron(II) hands electrons to the chromium, which goes green. |  |
| cr-so2 | checked-and-ok | reaction | dichromate + sulphurous acid -> chromium(III) ions + sulphate | Orange turns green. This is a test for sulphur dioxide. |  |
| cr-i | checked-and-ok | reaction | dichromate + iodide + hydrogen ions -> chromium(III) ions + iodine | Iodine is set free. Dichromate takes electrons from iodide. |  |
| cr-perox | checked-and-ok | reaction | dichromate + hydrogen peroxide + hydrogen ions -> chromium(III) ions + oxygen | Orange turns green. Peroxide hands electrons to the chromium. A deep blue flashes past on the way. |  |
| cr-etoh | fixed-in-round-1 | reaction | dichromate + hydrogen ions -> chromium(III) ions + acetic acid (with ethanol; near room temperature) · 2Cr₂O₇²⁻ + 3C₂H₅OH + 16H⁺ → 4Cr³⁺ + 3CH₃COOH + 11H₂O | Orange turns green. Alcohol hands electrons to the chromium. The first breath testers worked this way. WARNING: Dichromate is poisonous and can cause cancer. A teacher handles it. | W27 |
| cr3-oh | checked-and-ok | reaction | chromium(III) ions + hydroxide ions -> chromium hydroxide | Grey-green jelly. Chromium hydroxide does not dissolve in water. |  |
| cr3-nh3 | checked-and-ok | reaction | chromium(III) ions + ammonia -> chromium hydroxide + ammonium ions | Grey-green jelly. Chromium hydroxide does not dissolve in water. |  |
| croh-ex | checked-and-ok | reaction | chromium hydroxide + hydroxide ions -> chromite | (silent) |  |
| croh-h | checked-and-ok | reaction | chromium hydroxide + hydrogen ions -> chromium(III) ions | (silent) |  |
| pb-i | fixed-in-round-1 | reaction | lead(II) ions + iodide -> lead iodide (below 75 C) · Pb²⁺ + 2I⁻ → PbI₂ | Sudden yellow. Two clear liquids make bright yellow lead iodide. Heat it until it clears, then let it cool. WARNING: Lead is poisonous. Gloves, and no sink. | W24 |
| pbi2-hot | fixed-in-round-1 | reaction | lead iodide (solid, yellow) -> lead iodide (dissolved, colourless) (with water; above 62 C) | The yellow vanishes. Lead iodide dissolves in hot water and has no colour there. Now let it cool. WARNING: Lead is poisonous. Gloves, and no sink. | W24 |
| pbi2x-hot | fixed-in-round-1 | reaction | golden lead iodide -> lead iodide (dissolved) (with water; above 62 C) | (silent) | W24 |
| golden | fixed-in-round-1 | reaction | lead iodide (dissolved) -> golden lead iodide (below 62 C) | Golden rain. As the water cools it cannot hold the lead iodide, which falls as glittering gold plates. WARNING: Lead is poisonous. Gloves, and no sink. | W24 |
| pb-h2s | fixed-in-round-1 | reaction | lead(II) ions + hydrogen sulphide -> lead sulphide + hydrogen ions · Pb²⁺ + H₂S → PbS + 2H⁺ | Black at once. Lead grabs the sulphur. Damp lead paper is the old test for this gas. WARNING: Lead is poisonous. Gloves, and no sink. | G08 |
| pb-so4 | fixed-in-round-1 | reaction | lead(II) ions + sulphate -> lead sulphate · Pb²⁺ + SO₄²⁻ → PbSO₄ | Dense white. Lead sulphate does not dissolve. It is what coats the plates of a flat car battery. WARNING: Lead is poisonous. Gloves, and no sink. |  |
| pb-cl | fixed-in-round-1 | reaction | lead(II) ions + chloride -> lead chloride (below 75 C) · Pb²⁺ + 2Cl⁻ → PbCl₂ | White solid. Lead chloride hardly dissolves in cold water, though it does in hot. WARNING: Lead is poisonous. Gloves, and no sink. |  |
| pbcl2-i | new | reaction | lead chloride + iodide -> lead iodide + chloride (below 75 C) | White turns yellow. Lead iodide dissolves even less than lead chloride, so the lead changes partner. WARNING: Lead is poisonous. Gloves, and no sink. |  |
| pbcl2-hot | fixed-in-round-1 | reaction | lead chloride -> lead(II) ions + chloride (with water; above 82 C) · PbCl₂ → Pb²⁺ + 2Cl⁻ | It dissolves when hot. Lead chloride dissolves in hot water and comes back as it cools. |  |
| pb-co3 | fixed-in-round-1 | reaction | lead(II) ions + carbonate -> lead carbonate | White solid. Lead carbonate does not dissolve. Painters once used it as white paint. WARNING: Lead is poisonous. Gloves, and no sink. |  |
| pb-hco3 | fixed-in-round-1 | reaction | lead(II) ions + hydrogencarbonate -> lead carbonate + carbon dioxide · Pb²⁺ + 2HCO₃⁻ → PbCO₃ + CO₂ + H₂O | White solid. Lead carbonate does not dissolve. Painters once used it as white paint. WARNING: Lead is poisonous. Gloves, and no sink. |  |
| pb-scn | fixed-in-round-1 | reaction | lead(II) ions + thiocyanate -> lead thiocyanate · Pb²⁺ + 2SCN⁻ → Pb(SCN)₂ | White solid. Lead thiocyanate hardly dissolves. WARNING: Lead is poisonous. Gloves, and no sink. |  |
| pboh-ex | fixed-in-round-1 | reaction | lead hydroxide + hydroxide ions -> plumbite · Pb(OH)₂ + OH⁻ → [Pb(OH)₃]⁻ | It dissolves in more alkali. Lead hydroxide reacts with acid and with alkali. Few hydroxides do both. WARNING: Lead is poisonous. Gloves, and no sink. | W16 |
| pb-oh | fixed-in-round-1 | reaction | lead(II) ions + hydroxide ions -> lead hydroxide · Pb²⁺ + 2OH⁻ → Pb(OH)₂ | White solid. Lead hydroxide falls out. More alkali dissolves it again. WARNING: Lead is poisonous. Gloves, and no sink. | W16 |
| pb-nh3 | fixed-in-round-1 | reaction | lead(II) ions + ammonia -> lead hydroxide + ammonium ions · Pb²⁺ + 2NH₃ + 2H₂O → Pb(OH)₂ + 2NH₄⁺ | White solid. Lead hydroxide falls out. WARNING: Lead is poisonous. Gloves, and no sink. |  |
| pboh-a | new | reaction | lead hydroxide + vinegar -> lead(II) ions + acetate | (silent) |  |
| feoh2-a | new | reaction | iron(II) hydroxide + vinegar -> iron(II) ions + acetate | (silent) |  |
| cr-a | new | reaction | chromate + vinegar -> dichromate + acetate | Yellow turns orange. Acid joins yellow chromate back into orange dichromate. |  |
| pboh-h | fixed-in-round-1 | reaction | lead hydroxide + hydrogen ions -> lead(II) ions · Pb(OH)₂ + 2H⁺ → Pb²⁺ + 2H₂O | (silent) |  |
| pboh4-h | fixed-in-round-1 | reaction | plumbite + hydrogen ions -> lead hydroxide | (silent) |  |
| ag-i | fixed-in-round-1 | reaction | silver(I) ions + iodide -> silver iodide · Ag⁺ + I⁻ → AgI | Pale yellow solid. Silver iodide. Silver salts turn dark in light, which is how film photographs began. | W21 |
| ag-cl | fixed-in-round-1 | reaction | silver(I) ions + chloride -> silver chloride · Ag⁺ + Cl⁻ → AgCl | White curds. Silver chloride does not dissolve. This finds salt in water, even in tap water. | S10 W19 |
| agcl-i | new | reaction | silver chloride + iodide -> silver iodide + chloride | White turns pale yellow. Silver iodide dissolves even less than silver chloride, so the silver changes partner. |  |
| agscn-i | new | reaction | silver thiocyanate + iodide -> silver iodide + thiocyanate | (silent) |  |
| ag-scn | fixed-in-round-1 | reaction | silver(I) ions + thiocyanate -> silver thiocyanate | White solid. Silver thiocyanate does not dissolve. |  |
| ag-h2s | fixed-in-round-1 | reaction | silver(I) ions + hydrogen sulphide -> silver sulphide + hydrogen ions · 2Ag⁺ + H₂S → Ag₂S + 2H⁺ | Black at once. Silver sulphide. The same thing tarnishes silver spoons. |  |
| ag-oh | fixed-in-round-1 | reaction | silver(I) ions + hydroxide ions -> silver oxide · 2Ag⁺ + 2OH⁻ → Ag₂O + H₂O | Brown solid. Silver hydroxide falls apart at once and leaves brown silver oxide. |  |
| ag2o-h | fixed-in-round-1 | reaction | silver oxide + hydrogen ions -> silver(I) ions · Ag₂O + 2H⁺ → 2Ag⁺ + H₂O | (silent) |  |
| ag-co3 | fixed-in-round-1 | reaction | silver(I) ions + carbonate -> silver carbonate · 2Ag⁺ + CO₃²⁻ → Ag₂CO₃ | Pale yellow solid. Silver carbonate does not dissolve. |  |
| ag-hco3 | fixed-in-round-1 | reaction | silver(I) ions + hydrogencarbonate -> silver carbonate + carbon dioxide · 2Ag⁺ + 2HCO₃⁻ → Ag₂CO₃ + CO₂ + H₂O | Pale yellow solid. Silver carbonate does not dissolve. |  |
| ag2co3-h | fixed-in-round-1 | reaction | silver carbonate + hydrogen ions -> silver(I) ions + carbon dioxide · Ag₂CO₃ + 2H⁺ → 2Ag⁺ + H₂O + CO₂ | (silent) |  |
| cu-ag | fixed-in-round-1 | reaction | copper metal + silver(I) ions -> copper(II) ions + silver crystals · Cu + 2Ag⁺ → Cu²⁺ + 2Ag | A silver tree. Copper goes into the water, which turns blue. Silver comes out as needles that grow like frost. | M12 |
| zn-ag | fixed-in-round-1 | reaction | zinc + silver(I) ions -> zinc(II) ions + silver crystals | Silver appears. Zinc is far more reactive than silver, so it pushes silver out as metal. |  |
| mg-ag | fixed-in-round-1 | reaction | magnesium + silver(I) ions -> magnesium(II) ions + silver crystals | Silver appears. Magnesium is far more reactive than silver, so it pushes silver out as metal. |  |
| fe-ag | fixed-in-round-1 | reaction | iron filings + silver(I) ions -> iron(II) ions + silver crystals | Silver appears. Iron is more reactive than silver, so it pushes silver out as metal. |  |
| aloh-ex | fixed-in-round-1 | reaction | aluminium hydroxide + hydroxide ions -> aluminate · Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻ | The jelly dissolves again. Aluminium hydroxide reacts with acid and with alkali. Few hydroxides do both. | W13 |
| al-oh | fixed-in-round-1 | reaction | aluminium(III) ions + hydroxide ions -> aluminium hydroxide · Al³⁺ + 3OH⁻ → Al(OH)₃ | White jelly. Aluminium hydroxide forms. Waterworks use it to drag dirt out of water. | W13 |
| al-nh3 | fixed-in-round-1 | reaction | aluminium(III) ions + ammonia -> aluminium hydroxide + ammonium ions · Al³⁺ + 3NH₃ + 3H₂O → Al(OH)₃ + 3NH₄⁺ | White jelly. Aluminium hydroxide forms. Waterworks use it to drag dirt out of water. |  |
| al-hco3 | fixed-in-round-1 | reaction | aluminium(III) ions + hydrogencarbonate -> aluminium hydroxide + carbon dioxide · Al³⁺ + 3HCO₃⁻ → Al(OH)₃ + 3CO₂ | Fizz and white jelly. Alum is acidic in water, so it fizzes with baking soda. Old fire extinguishers used this foam. |  |
| al-co3 | fixed-in-round-1 | reaction | aluminium(III) ions + carbonate -> aluminium hydroxide + carbon dioxide · 2Al³⁺ + 3CO₃²⁻ + 3H₂O → 2Al(OH)₃ + 3CO₂ | (silent) |  |
| aloh-h | fixed-in-round-1 | reaction | aluminium hydroxide + hydrogen ions -> aluminium(III) ions · Al(OH)₃ + 3H⁺ → Al³⁺ + 3H₂O | (silent) |  |
| aloh4-h | checked-and-ok | reaction | aluminate + hydrogen ions -> aluminium hydroxide | (silent) |  |
| znoh-ex | fixed-in-round-1 | reaction | zinc hydroxide + hydroxide ions -> zincate · Zn(OH)₂ + 2OH⁻ → [Zn(OH)₄]²⁻ | The solid dissolves again. Zinc hydroxide reacts with acid and with alkali. Few hydroxides do both. | W14 |
| znoh-nh3 | fixed-in-round-1 | reaction | zinc hydroxide + ammonia -> tetraamminezinc(II) complex + hydroxide ions (excess ammonia) · Zn(OH)₂ + 4NH₃ → [Zn(NH₃)₄]²⁺ + 2OH⁻ | (silent) |  |
| zn-oh | fixed-in-round-1 | reaction | zinc(II) ions + hydroxide ions -> zinc hydroxide · Zn²⁺ + 2OH⁻ → Zn(OH)₂ | White solid. Zinc hydroxide falls out. More alkali dissolves it again. | W14 |
| zn-nh3 | fixed-in-round-1 | reaction | zinc(II) ions + a little ammonia -> zinc hydroxide + ammonium ions · Zn²⁺ + 2NH₃ + 2H₂O → Zn(OH)₂ + 2NH₄⁺ | White solid. Zinc hydroxide falls out. |  |
| zn-co3 | fixed-in-round-1 | reaction | zinc(II) ions + carbonate -> zinc carbonate · Zn²⁺ + CO₃²⁻ → ZnCO₃ | White solid. Zinc carbonate does not dissolve. |  |
| zn-hco3 | fixed-in-round-1 | reaction | zinc(II) ions + hydrogencarbonate -> zinc carbonate + carbon dioxide · Zn²⁺ + 2HCO₃⁻ → ZnCO₃ + CO₂ + H₂O | (silent) |  |
| znoh-h | fixed-in-round-1 | reaction | zinc hydroxide + hydrogen ions -> zinc(II) ions · Zn(OH)₂ + 2H⁺ → Zn²⁺ + 2H₂O | (silent) |  |
| znoh4-h | checked-and-ok | reaction | zincate + hydrogen ions -> zinc hydroxide | (silent) |  |
| znco3-h | fixed-in-round-1 | reaction | zinc carbonate + hydrogen ions -> zinc(II) ions + carbon dioxide · ZnCO₃ + 2H⁺ → Zn²⁺ + H₂O + CO₂ | (silent) |  |
| mg-oh | fixed-in-round-1 | reaction | magnesium(II) ions + hydroxide ions -> magnesium hydroxide · Mg²⁺ + 2OH⁻ → Mg(OH)₂ | White solid. Magnesium hydroxide: in water it is sold as milk of magnesia. | W15 |
| mg-co3 | fixed-in-round-1 | reaction | magnesium(II) ions + carbonate -> magnesium carbonate · Mg²⁺ + CO₃²⁻ → MgCO₃ | White solid. Magnesium carbonate does not dissolve. Climbers use it as chalk. |  |
| mgoh-h | fixed-in-round-1 | reaction | magnesium hydroxide + hydrogen ions -> magnesium(II) ions · Mg(OH)₂ + 2H⁺ → Mg²⁺ + 2H₂O | (silent) |  |
| mgco3-h | fixed-in-round-1 | reaction | magnesium carbonate + hydrogen ions -> magnesium(II) ions + carbon dioxide · MgCO₃ + 2H⁺ → Mg²⁺ + H₂O + CO₂ | (silent) |  |
| ca-soda | fixed-in-round-1 | reaction | calcium chloride + sodium carbonate -> calcium carbonate · CaCl₂ + Na₂CO₃ → CaCO₃ + 2NaCl | Chalk, from two clear liquids. Calcium meets carbonate and makes chalk, which does not dissolve. Kettle scale is the same stuff. | S14 |
| ca-co3 | fixed-in-round-1 | reaction | limewater (calcium hydroxide) + carbon dioxide -> calcium carbonate · Ca(OH)₂ + CO₂ → CaCO₃ + H₂O | Milky. Calcium carbonate does not dissolve. It is chalk, made in front of you. This is the test for carbon dioxide. | L04 |
| ca-hco3 | fixed-in-round-1 | reaction | calcium(II) ions + hydrogencarbonate -> calcium carbonate + carbon dioxide (not with dissolved carbon dioxide) · Ca²⁺ + 2HCO₃⁻ → CaCO₃ + CO₂ + H₂O | Fizz and a white cloud. Calcium carbonate, which is chalk, falls out and carbon dioxide leaves. |  |
| ca-so4 | fixed-in-round-1 | reaction | calcium(II) ions + sulphate -> calcium sulphate · Ca²⁺ + SO₄²⁻ → CaSO₄ | White cloud. Calcium sulphate barely dissolves. Its crystals are gypsum, used for plaster. |  |
| ca-oh | fixed-in-round-1 | reaction | calcium(II) ions + hydroxide ions -> calcium hydroxide (slaked lime) · Ca²⁺ + 2OH⁻ → Ca(OH)₂ | White cloud. Slaked lime barely dissolves, so the extra falls out. |  |
| i-perox-acid | checked-and-ok | reaction | hydrogen peroxide + iodide + hydrogen ions -> iodine | Iodine is set free. In acid, peroxide turns iodide into brown iodine. Add starch and see. |  |
| i-perox-vin | checked-and-ok | reaction | hydrogen peroxide + iodide + vinegar -> iodine + acetate | Iodine is set free. In acid, peroxide turns iodide into brown iodine. Add starch and see. |  |
| paste | fixed-in-round-1 | reaction | hydrogen peroxide -> oxygen + water (warm foam) (with iodide + washing-up liquid) · 2H₂O₂ → 2H₂O + O₂ | Elephant toothpaste. Iodide makes peroxide fall apart in seconds. The soap catches the oxygen as foam, and the foam is warm. WARNING: Weak peroxide and goggles in school. The strong kind burns skin. | C06 |
| perox-i | fixed-in-round-1 | reaction | hydrogen peroxide -> oxygen (with iodide, no acid, no soap) · 2H₂O₂ → 2H₂O + O₂ | Peroxide falls apart. Iodide speeds it up without being used up. The bubbles are oxygen. Try a glowing splint, or start again with soap. | C06 |
| perox-mn | checked-and-ok | reaction | hydrogen peroxide -> oxygen (with any of manganese dioxide, manganese dioxide) | Peroxide falls apart. Manganese dioxide speeds it up and is still there at the end. That is a catalyst. |  |
| perox-fe | checked-and-ok | reaction | hydrogen peroxide -> oxygen (with iron(III) ions) | Peroxide falls apart. Iron(III) speeds it up and is still there at the end. That is a catalyst. |  |
| perox-hot | fixed-in-round-1 | reaction | hydrogen peroxide -> oxygen (warmed) | Peroxide falls apart. Heat splits it into water and oxygen. | H11 |
| mn-perox-h | checked-and-ok | reaction | permanganate + hydrogen peroxide + hydrogen ions -> manganese(II) ions + oxygen | Purple vanishes. Peroxide hands electrons to the permanganate. Purple turns to nothing, with a rush of oxygen. |  |
| mn-perox | checked-and-ok | reaction | permanganate + hydrogen peroxide -> manganese dioxide + oxygen + hydroxide ions | Purple turns brown and fizzes. Without acid the permanganate stops at brown manganese dioxide, which then splits the rest of the peroxide. |  |
| mn-fe2 | fixed-in-round-1 | reaction | permanganate + iron(II) ions + hydrogen ions -> manganese(II) ions + iron(III) ions · MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O | Purple vanishes. Iron(II) hands over electrons and the purple is gone. Labs measure iron this way. | W26 |
| mn-so2 | checked-and-ok | reaction | permanganate + sulphurous acid -> manganese(II) ions + sulphate + hydrogen ions | Purple vanishes. This is the test for sulphur dioxide: it turns purple permanganate colourless. |  |
| mn-h2s | checked-and-ok | reaction | permanganate + hydrogen sulphide + hydrogen ions -> manganese(II) ions + fine sulphur | (silent) |  |
| mn-i-h | checked-and-ok | reaction | permanganate + iodide + hydrogen ions -> manganese(II) ions + iodine | Purple turns brown. Permanganate takes electrons from iodide and sets brown iodine free. |  |
| mn-i | checked-and-ok | reaction | permanganate + iodide -> manganese dioxide + iodine + hydroxide ions | Purple turns brown. Permanganate takes electrons from iodide and sets brown iodine free. |  |
| mn-heat | fixed-in-round-1 | reaction | potassium permanganate -> oxygen + manganese dioxide + potassium manganate (dry; strongly heated) · 2KMnO₄ → K₂MnO₄ + MnO₂ + O₂ | Crackling oxygen. Hot permanganate breaks up, crackles and gives off oxygen. Try a splint. |  |
| i2-starch | fixed-in-round-1 | reaction | iodine -> starch-iodine (with starch; below 75 C) | Blue-black. Iodine slips inside the coils of the starch. This is how you find starch in a potato. | W28 |
| i2st-hot | fixed-in-round-1 | reaction | starch-iodine -> iodine (above 75 C) | The blue fades when hot. Heat uncoils the starch and lets the iodine go. Cool it and the blue comes back. |  |
| i2-oh | fixed-in-round-1 | reaction | iodine + hydroxide ions -> iodide + iodate (not with ethanol) | The brown vanishes. Alkali turns iodine into colourless iodide and iodate. |  |
| i2st-oh | checked-and-ok | reaction | starch-iodine + hydroxide ions -> iodide + iodate | (silent) |  |
| i2-h2s | checked-and-ok | reaction | iodine + hydrogen sulphide -> iodide + hydrogen ions + fine sulphur | (silent) |  |
| i2-so2 | checked-and-ok | reaction | iodine + sulphurous acid -> iodide + hydrogen ions + sulphate | The brown vanishes. Sulphur dioxide turns iodine back into colourless iodide. |  |
| i2-vapour | checked-and-ok | reaction | iodine -> iodine vapour (above 70 C) | Violet vapour. Warm iodine leaves the water as a violet gas. WARNING: Breathe none of it. Fume cupboard only. | W37 |
| el-i | checked-and-ok | reaction | iodide -> iodine + hydrogen + hydroxide ions (with a battery) | Brown streams from one rod. The current pulls electrons off iodide and sets iodine free. |  |
| el-cu | fixed-in-round-1 | reaction | copper(II) sulphate solution -> copper metal on the cathode (with a battery and a copper anode) · Cu²⁺ + 2e⁻ → Cu | Copper grows on one rod. The current pushes electrons onto copper in the water, and it settles as metal. Copper is refined this way. |  |
| el-ag | fixed-in-round-1 | reaction | silver nitrate solution -> silver metal (with a battery and a silver anode) | Silver grows on one rod. Silver plating is done this way. |  |
| el-salt | checked-and-ok | reaction | chloride -> chlorine + hydrogen + hydroxide ions (with water; with a battery) · 2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂ | Salt water comes apart. Chlorine leaves at one rod, hydrogen at the other, and caustic soda stays in the water. WARNING: Chlorine is a poison gas and the liquid is caustic. Tiny amounts, windows open. SMELL: swimming pool: chlorine | S03 |
| el-water | checked-and-ok | reaction | water -> hydrogen + oxygen (with water; with a battery) · 2H₂O → 2H₂ + O₂ | Water comes apart. With ions in it, water carries current. Hydrogen leaves at one rod and oxygen at the other. |  |
| el-none | checked-and-ok | reaction | water -> (nothing new) (with water; with a battery) | Hardly any current. Pure water has almost no charged particles to carry it. Add salt. Sweaty skin carries current for the same reason. |  |
| benedict | fixed-in-round-1 | reaction | Benedict's reagent + glucose -> copper(I) oxide (in a hot water bath, near boiling) | Blue, green, yellow, brick red. Glucose hands electrons to the copper and a brick-red copper oxide forms. Labs used this to find sugar in urine. WARNING: Copper salts are harmful. Hot bath, never a flame. | O14 |
| benedict-sugar | fixed-in-round-1 | reaction | Benedict's reagent + sugar -> (nothing new) (in a hot water bath) | Still blue. Table sugar does not give this test. Its reactive end is locked up. Try glucose. | O14 |
| bened-h | fixed-in-round-1 | reaction | Benedict's reagent + hydrogen ions -> copper(II) ions | (silent) |  |
| biuret-h | fixed-in-round-1 | reaction | biuret reagent + hydrogen ions -> copper(II) ions | (silent) |  |
| biuret | checked-and-ok | reaction | biuret reagent + egg white -> protein-copper complex | Blue turns violet. Copper holds on to the links that join a protein together. Violet means protein. WARNING: The reagent holds caustic soda. | O15 |
| ferment | checked-and-ok | reaction | sugar -> ethanol + carbon dioxide (with yeast + water; above 20 C; below 48 C) · C₁₂H₂₂O₁₁ + H₂O → 4C₂H₅OH + 4CO₂ | Yeast wakes up. Yeast eats sugar and gives out alcohol and carbon dioxide. Bread rises on that gas. This is hours, sped up. SMELL: bread and beer | O11 |
| ferment-g | checked-and-ok | reaction | glucose -> ethanol + carbon dioxide (with yeast + water; above 20 C; below 48 C) | Yeast wakes up. Yeast eats sugar and gives out alcohol and carbon dioxide. Bread rises on that gas. This is hours, sped up. SMELL: bread and beer |  |
| slime | checked-and-ok | reaction | PVA glue + borax -> slime | Slime. Borate ties the long chains of the glue into a net that holds water. WARNING: Borax is harmful if swallowed. A teacher handles it. | O28 |
| potato | checked-and-ok | reaction | hydrogen peroxide -> oxygen (with potato) · 2H₂O₂ → 2H₂O + O₂ | The potato foams. An enzyme in the potato, catalase, breaks peroxide into water and oxygen. Your blood has it too. | O31 |
| plaster-set | fixed-in-round-1 | reaction | plaster of Paris -> set plaster (with water) · 2CaSO₄·½H₂O + 3H₂O → 2CaSO₄·2H₂O | It sets hard. Water goes back into the crystals and they lock together. It warms up as it sets. WARNING: Never put your hand in setting plaster. It gets hot enough to burn. | L08 |
| gypsum-heat | fixed-in-round-1 | reaction | set plaster -> plaster of Paris + steam (above 130 C; dry) · 2CaSO₄·2H₂O → 2CaSO₄·H₂O + 3H₂O | Back to plaster. Gentle heat drives out part of the water locked in the crystals. WARNING: A teacher does this. | L07 |
| solvay | fixed-in-round-1 | reaction | sodium chloride + ammonia + carbon dioxide (with water) -> baking soda + ammonium chloride · NaCl + NH₃ + CO₂ + H₂O → NaHCO₃ + NH₄Cl | Baking soda from salt. Salt, ammonia and carbon dioxide in cold water. Baking soda is the first to fall out. Factories still do this. WARNING: Ammonia burns the eyes and throat. A teacher runs this one. | S06 |
| bicarb-heat | fixed-in-round-1 | reaction | baking soda -> soda ash (anhydrous sodium carbonate) + carbon dioxide + steam (above 110 C; dry) · 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂ | Soda ash. Heat drives water and carbon dioxide out of baking soda. In a cake those bubbles make it rise. | S07 W43 |
| lime-burn | fixed-in-round-1 | reaction | marble -> quicklime + carbon dioxide (dry; very strongly heated) · CaCO₃ → CaO + CO₂ | Quicklime. Fierce heat shakes carbon dioxide out of limestone and leaves quicklime. Cement works do this in kilns. WARNING: Very hot; quicklime burns wet skin. | L01 |
| lime-slake | checked-and-ok | reaction | quicklime -> slaked lime + steam (with water) · CaO + H₂O → Ca(OH)₂ | It hisses and steams. Quicklime grabs water and gives out enough heat to boil some of it. Now it is slaked lime. WARNING: It burns skin and eyes. | L02 W41 |
| caoh-h | fixed-in-round-1 | reaction | slaked lime + hydrogen ions -> calcium(II) ions | (silent) |  |
| caoh-a | fixed-in-round-1 | reaction | slaked lime + vinegar -> calcium acetate | (silent) |  |
| mgo-h | fixed-in-round-1 | reaction | magnesium oxide + hydrogen ions -> magnesium(II) ions · MgO + 2H⁺ → Mg²⁺ + H₂O | (silent) |  |
| cuco3-heat | fixed-in-round-1 | reaction | copper carbonate -> copper oxide + carbon dioxide (above 200 C; dry) · Cu₂(OH)₂CO₃ → 2CuO + H₂O + CO₂ | Green turns black. Heat drives out carbon dioxide and leaves black copper oxide. | C01 |
| fe-s | checked-and-ok | reaction | iron filings + sulphur -> iron sulphide (above 230 C; dry) · Fe + S → FeS | It glows by itself. Iron and sulphur give out heat as they join, so the glow keeps going. A magnet no longer picks it up. Now add acid. |  |
| s-melt | checked-and-ok | reaction | sulphur -> molten sulphur (not with iron filings + zinc + magnesium; above 115 C; dry) | Sulphur melts. Yellow powder melts to amber liquid at 115 °C. |  |
| s-light | checked-and-ok | reaction | molten sulphur -> fire (lit; dry) · S + O₂ → SO₂ | Burning sulphur. Sulphur burns with a ghostly blue flame and makes sulphur dioxide. WARNING: The gas chokes, and it can set off asthma. Fume cupboard only. SMELL: struck matches: sulphur dioxide | B01 H10 |
| s-burn | checked-and-ok | reaction | sulphur -> sulphur dioxide (while burning) | (silent) | W64 |
| s-burn2 | checked-and-ok | reaction | molten sulphur -> sulphur dioxide (while burning) | (silent) | W64 |
| mg-lit | checked-and-ok | reaction | magnesium -> magnesium oxide + white smoke (lit or held in a flame; dry) · 2Mg + O₂ → 2MgO | Blinding white. Magnesium joins with oxygen so hotly that the ash glows white. Early camera flashes used it. WARNING: Never look straight at it. The light can harm your eyes. | M07 W52 |
| mg-burn | checked-and-ok | reaction | magnesium -> magnesium oxide + white smoke (while burning) | (silent) | M07 |
| sugar-melt | checked-and-ok | reaction | sugar -> caramel + caramel smell (above 160 C; dry) | Caramel. Heat breaks sugar into hundreds of new molecules. Some are brown, and some smell of toffee. SMELL: toffee | W35 |
| sugar-char | fixed-in-round-1 | reaction | caramel -> carbon + smoke (above 250 C; dry) · C₁₂H₂₂O₁₁ → 12C + 11H₂O | Burnt to carbon. Too hot. The water is driven out and black carbon is left. | W35 |
| etoh-lit | checked-and-ok | reaction | ethanol -> fire (with ethanol; lit) · C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O | Blue flame. Ethanol burns clean, so the flame is blue and hard to see. WARNING: You can miss a flame like this in daylight. Never pour ethanol near one. | O05 |
| etoh-hot | fixed-in-round-1 | reaction | ethanol -> fire (with ethanol; above its flash point, about 13 C; a burner beneath) | Whoosh. Hot ethanol gives off vapour. The vapour found the burner. WARNING: This is why a lab warms ethanol in a water bath, never over a flame. | FR01 |
| etoh-burn | fixed-in-round-1 | reaction | ethanol -> carbon dioxide + water (while burning) · C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O | (silent) | O05 |
| lime-nh4 | checked-and-ok | reaction | slaked lime + ammonium chloride -> calcium(II) ions + chloride + ammonia (above 60 C; dry) · 2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃ + 2H₂O | Sharp and stinging. Lime takes the acid part away from ammonium, so ammonia gas escapes. WARNING: It burns the eyes and throat. Fume cupboard only. SMELL: sharp and stinging: ammonia | L09 |
| nh4cl | fixed-in-round-1 | reaction | ammonium chloride -> white smoke (above 338 C; dry) · NH₄Cl ⇌ NH₃ + HCl | A solid turns to smoke. Heat splits it into two gases. Higher up, where it is cool, they join again as white dust. WARNING: The fumes sting. Fume cupboard only. | W36 |
| x-nh4cl | new | reaction | ammonium ions + chloride -> ammonium chloride (boiled dry) | (silent) |  |
| cu-hot | checked-and-ok | reaction | copper metal -> copper oxide (above 320 C; dry) · 2Cu + O₂ → 2CuO | Copper goes black. Hot copper takes oxygen from the air and grows a black skin. | M09 |
| smoke-meet | checked-and-ok | reaction | hydrogen chloride + ammonia -> ammonium ions + chloride + white smoke · NH₃ + HCl → NH₄Cl | Smoke from two clear gases. Ammonia and hydrogen chloride meet in the air and make a solid so fine that it looks like smoke. WARNING: Both gases burn the lungs. Fume cupboard only. | G05 |
| hcl-in | checked-and-ok | reaction | hydrogen chloride -> hydrogen ions + chloride (with water) | (silent) | S05 |
| nh3-warm | fixed-in-round-1 | reaction | ammonia -> ammonia (warmed) | Sharp and stinging. Warm ammonia water holds less gas, so ammonia leaves it. WARNING: It burns the eyes and throat. Fume cupboard only. SMELL: sharp and stinging: ammonia |  |
| blue-heat | fixed-in-round-1 | reaction | copper sulphate crystals -> dry copper sulphate + steam (above 250 C; dry) · CuSO₄·5H₂O → CuSO₄ + 5H₂O | Blue crystals go white. The blue needs the water locked in the crystal. Drive it out and the crystal turns to white powder. | W31 |
| white-wet | fixed-in-round-1 | reaction | dry copper sulphate -> hydrated copper sulphate (blue) (with water) · CuSO₄ + 5H₂O → CuSO₄·5H₂O | White turns blue. This is a test for water: add a drop and the blue comes back, with some heat. | W32 |
| d-blue | fixed-in-round-1 | reaction | copper sulphate crystals -> copper(II) ions + sulphate (with water) | (silent) |  |
| d-salt | checked-and-ok | reaction | salt -> sodium ions + chloride (with water) | Salt dissolves. Water pulls the salt apart into sodium and chloride. Nothing new is made. | S12 |
| d-bicarb | checked-and-ok | reaction | baking soda -> sodium ions + hydrogencarbonate (with water; not with ammonium ions) | Baking soda dissolves. It is now sodium and hydrogencarbonate in water. Give it an acid. |  |
| d-soda | fixed-in-round-1 | reaction | soda ash -> sodium ions + carbonate (with water) | Soda ash dissolves. It makes the water alkaline. Try an indicator. |  |
| d-nh4cl | checked-and-ok | reaction | ammonium chloride -> ammonium ions + chloride (with water) | (silent) |  |
| d-kcl | checked-and-ok | reaction | potassium chloride -> potassium ions + chloride (with water) · KCl(s) → K⁺ + Cl⁻ | It gets cold. Pulling this salt apart takes in heat from the water, so the glass turns cold. | O32 |
| d-sugar | checked-and-ok | reaction | sugar -> sugar (with water) | Sugar dissolves. The molecules spread out in the water, but they are still sugar. |  |
| d-kmno4 | fixed-in-round-1 | reaction | potassium permanganate -> potassium ions + permanganate (with water) | Purple threads. A few grains colour a whole beaker. Give it peroxide and acid. |  |
| d-lime | fixed-in-round-1 | reaction | slaked lime -> calcium(II) ions + hydroxide ions (with water) · Ca(OH)₂ ⇌ Ca²⁺ + 2OH⁻ | Limewater. Only a little slaked lime dissolves. That clear liquid is limewater. Blow into it. | L03 |
| d-alum | checked-and-ok | reaction | alum -> potassium ions + aluminium(III) ions + sulphate (with water) | Alum dissolves. Hot water holds far more of it than cold. Heat it, add more, then let it cool. | X01 |
| d-alumx | fixed-in-round-1 | reaction | alum crystals -> potassium ions + aluminium(III) ions + sulphate (with water; warm) | (silent) |  |
| x-alum | checked-and-ok | reaction | potassium ions + aluminium(III) ions + sulphate -> alum crystals | Crystals grow. Cool water cannot hold the extra alum. The particles stack in order, and that order is the shape you see. | X01 |
| x-soda | fixed-in-round-1 | reaction | sodium ions + carbonate -> washing soda crystals · Na₂CO₃ + 10H₂O → Na₂CO₃·10H₂O | Washing soda crystals. Cool water holds less of it, so clear crystals grow and lock water inside themselves. | W44 |
| x-blue | fixed-in-round-1 | reaction | copper(II) sulphate solution (cooling) -> copper sulphate crystals · CuSO₄ + 5H₂O → CuSO₄·5H₂O | Blue crystals grow. There is more copper sulphate than the water can hold, so it stacks up into slanted blue blocks. | W45 |
| x-blue-dry | fixed-in-round-1 | reaction | copper(II) sulphate solution, evaporated to dryness -> copper sulphate crystals (boiled dry) | Blue crystals are left. The water has gone and the copper sulphate stays behind. | W45 |
| x-alum-dry | new | reaction | potassium ions + aluminium(III) ions + sulphate -> alum crystals (boiled dry) | (silent) |  |
| x-salt | new | reaction | sodium ions + chloride -> salt (boiled dry) | Salt is left behind. Water boils away and salt cannot. Salt pans by the sea work the same way. | S12 |
| h2-pop | checked-and-ok | reaction | (what is there) -> (nothing new) (lit; gas above: hydrogen) · 2H₂ + O₂ → 2H₂O | Squeaky pop. Hydrogen burns so fast that you hear it. All it makes is water. WARNING: A test tube of it pops. A closed bottle of it is a bomb. | G01 W78 |
| o2-relight | checked-and-ok | reaction | (what is there) -> (nothing new) (lit; gas above: oxygen) | The splint bursts back to life. More oxygen, faster burning. This is the test for oxygen. | G02 |
| h2s-lit | checked-and-ok | reaction | (what is there) -> sulphur dioxide (lit; gas above: hydrogen sulphide) | The stink burns blue. Hydrogen sulphide burns and turns into another bad smell, sulphur dioxide. SMELL: struck matches: sulphur dioxide |  |
| co2-out | checked-and-ok | reaction | (what is there) -> (nothing new) (lit; gas above: carbon dioxide) | The flame goes out. Carbon dioxide is heavier than air, sits in the glass and keeps oxygen away. Some fire extinguishers use it. | G03 |
| fl-iron | new | flame colour | iron filings | Iron sparks. Tiny specks of iron burn in the air. That is what a sparkler is. |  |
| fl-sodium | new | flame colour | sodium ions + sodium + salt + baking soda + soda ash | Yellow-orange: sodium. Hot sodium gives off yellow-orange light. Old street lamps used it, and it hides other colours. |  |
| fl-lithium | new | flame colour | lithium ions + lithium | Crimson: lithium. Heat lifts the electrons in lithium. As they fall back, they give off red light. |  |
| fl-copper | new | flame colour | copper(II) ions + copper carbonate + copper sulphate crystals + dry copper sulphate + copper-ammonia complex + copper hydroxide + basic copper carbonate | Blue-green: copper. Hot copper gives off green and blue light. Fireworks use it. |  |
| fl-calcium | new | flame colour | calcium(II) ions + marble + calcium carbonate + quicklime + slaked lime | Brick red: calcium. Hot calcium gives off orange-red light. It is duller than the red of lithium. |  |
| fl-potassium | new | flame colour | potassium ions + potassium + potassium chloride + potassium permanganate + alum + alum crystals | Lilac: potassium. Hot potassium gives off pale lilac light. Blue glass helps to see it. |  |
| x-alkali-acid | new | refused pair | concentrated sulphuric acid with sodium, potassium, lithium | This pair is not on this bench. |  |
| x-acid-alkali | new | refused pair | sodium, potassium, lithium with h2so4 | This pair is not on this bench. |  |
| x-k-cl2 | new | refused pair | chlorine with potassium, lithium | This pair is not on this bench. |  |
| x-cl2-k | new | refused pair | potassium, lithium with chlorine | This pair is not on this bench. |  |
| x-cl2-nh3 | new | refused pair | chlorine, chlorine water with ammonia | This pair is not on this bench. |  |
| x-nh3-cl2 | new | refused pair | ammonia with chlorine | This pair is not on this bench. |  |
| x-metal-conc | new | refused pair | concentrated sulphuric acid with zinc, magnesium, iron, fes | Not with the strong acid. Water it down first: put water in the glass, then the acid. |  |
| x-conc-metal | new | refused pair | zinc, magnesium, iron filings, iron sulphide with h2so4 (no water) | Not with the strong acid. Water it down first: put water in the glass, then the acid. |  |
| x-zn-s | new | refused pair | zinc, magnesium with sulphur (no water) | This pair is not on this bench. |  |
| x-s-zn | new | refused pair | sulphur, molten sulphur with zinc, magnesium (no water) | This pair is not on this bench. |  |
| x-ag-nh3 | new | refused pair | silver(I) ions, silver chloride, silver oxide with ammonia | Silver and ammonia can dry into something that explodes at a touch. Not on this bench. |  |
| x-nh3-ag | new | refused pair | ammonia, copper-ammonia complex with agno3 | Silver and ammonia can dry into something that explodes at a touch. Not on this bench. |  |
| x-mn-fuel | new | refused pair | potassium permanganate, permanganate with magnesium, zinc, iron, sugar, glucose, sulphur, h2so4, potato, ethanol, ethanoic, fizzy | Permanganate feeds a fire, and that is fuel. Not on this bench. |  |
| x-fuel-mn | new | refused pair | magnesium, zinc, iron filings, sugar, sugar, glucose, sulphur, concentrated sulphuric acid, potato, ethanol, ethanoic acid with kmno4 | Permanganate feeds a fire, and that is fuel. Not on this bench. |  |
| fire-EtOH-lid | new | fire | Ethanol is on fire: lid -> puts it out | No air, no fire. Covering is the first thing to try on a small fire in a glass. |  |
| fire-EtOH-sand | new | fire | Ethanol is on fire: sand -> puts it out | Sand shuts out the air. |  |
| fire-EtOH-co2 | new | fire | Ethanol is on fire: co2 -> puts it out | Carbon dioxide pushes the air away and leaves nothing behind. |  |
| fire-EtOH-water | new | fire | Ethanol is on fire: water -> makes it worse | The water spread the burning ethanol, so now the bench is on fire too. Cover it instead. |  |
| fire-Pool-lid | new | fire | The bench is on fire: lid -> puts it out | A fire blanket: no air, no fire. |  |
| fire-Pool-sand | new | fire | The bench is on fire: sand -> puts it out | Sand soaks up the liquid and shuts out the air. |  |
| fire-Pool-co2 | new | fire | The bench is on fire: co2 -> puts it out | Carbon dioxide pushes the air away and leaves nothing behind. |  |
| fire-Pool-water | new | fire | The bench is on fire: water -> makes it worse | Burning liquid rides on the water and spreads. Smother it instead. |  |
| fire-S-lid | new | fire | Sulphur is on fire: lid -> puts it out | No air, no fire. The lid also stops the choking gas. |  |
| fire-S-sand | new | fire | Sulphur is on fire: sand -> puts it out | It is covered, so the air cannot reach it. |  |
| fire-S-co2 | new | fire | Sulphur is on fire: co2 -> puts it out | Carbon dioxide pushes the air away. The choking gas is still about, so keep back. |  |
| fire-S-water | new | fire | Sulphur is on fire: water -> does not put it out | A fine spray can put out sulphur. A splash only scatters it. Cover it instead. |  |
| fire-Mg-lid | new | fire | Magnesium is on fire: lid -> does not put it out | A lid is no match for a metal this hot. Dry sand. |  |
| fire-Mg-sand | new | fire | Magnesium is on fire: sand -> puts it out | Dry sand is right for a burning metal. |  |
| fire-Mg-co2 | new | fire | Magnesium is on fire: co2 -> makes it worse | Magnesium keeps burning in carbon dioxide. It tears the oxygen out of it. |  |
| fire-Mg-water | new | fire | Magnesium is on fire: water -> flares or bangs | Burning magnesium tears water apart, and the hydrogen flares up. Dry sand, always. |  |
| fire-EtOH-wait | new | fire | Ethanol is on fire: left alone | It ran out of fuel. A small fire in a glass, with nothing near it, can be left to burn out. |  |
| fire-Pool-wait | new | fire | The bench is on fire: left alone | It ran out of fuel. You were lucky that nothing else was near. |  |
| fire-S-wait | new | fire | Sulphur is on fire: left alone | It burned away. The gas it made is the bigger problem. |  |
| fire-Mg-wait | new | fire | Magnesium is on fire: left alone | It burned away to white ash. |  |
| slip-over | new | mishap | over | It overflowed. A glass filled to the brim has no room to react. Stop at half. |  |
| slip-splash | new | mishap | splash | Splash. Poured too fast. Tilt slowly and let it run down the side. |  |
| slip-boil | new | mishap | boil | It boiled over. Too full and too hot. Turn the flame down, or start with less. |  |
| slip-bump | new | mishap | bump | It spat. Steam bubbles burst through the last of the liquid. Turn the flame down before it dries. |  |
| slip-foam | new | mishap | foam | It foamed over. The gas came faster than it could leave. Add a little at a time. |  |
| slip-shake | new | mishap | shake | It slopped out. Swirl, do not shake. Half of it is on the bench. |  |
| slip-broken | new | mishap | broken | The crystals broke up. Crystals want to be left alone. Shaking snaps them and starts hundreds of tiny ones. |  |
| slip-hot | new | mishap | hot | It spat. The reaction made more heat than the glass could lose. Add it slowly and let it cool between. |  |
| slip-acid | new | mishap | acid | The spit. Water hit strong acid, boiled at once and threw acid out of the glass. Acid goes into water, never the other way round. |  |
| slip-acid2 | new | mishap | acid2 | It spat and charred. Ethanol went into strong acid. Add the acid slowly to cool ethanol, never the reverse. |  |
| slip-muddy | new | mishap | muddy | Muddy. Two indicators at once, and the colours hide each other. One indicator for each test. |  |
| slip-strong | new | mishap | strong | Too much indicator. The dye is so strong that you cannot read the change. A drop or two is enough. |  |
| slip-crackCold | new | mishap | crackCold | The glass cracked. Red-hot glass met something cold. One side shrank faster than the other. Let it cool first. |  |
| slip-crackDry | new | mishap | crackDry | The glass cracked. There was nothing in it to carry the heat away. Never heat an empty glass. |  |
| say-pink | new | caption | pink | Hot pink. Phenolphthalein is colourless in acid and turns pink in alkali, above about pH 8.2. |  |
| say-lred | new | caption | lred | Litmus turns red. Red means acid. The dye comes from a lichen. |  |
| say-lblue | new | caption | lblue | Litmus turns blue. Blue means alkali. The dye comes from a lichen. |  |
| say-cred | new | caption | cred | Cabbage juice goes red. The purple dye in the leaves turns red in acid. |  |
| say-cgreen | new | caption | cgreen | Cabbage juice goes green. The same dye goes blue, green, then yellow as the alkali gets stronger. |  |
| say-ured | new | caption | ured | Universal indicator: red. A strong acid. |  |
| say-uorange | new | caption | uorange | Universal indicator: orange. A weak acid. |  |
| say-uyellow | new | caption | uyellow | Universal indicator: yellow. Just on the acid side. |  |
| say-ugreen | new | caption | ugreen | Universal indicator: green. Neutral: neither acid nor alkali. |  |
| say-ublue | new | caption | ublue | Universal indicator: blue. A weak alkali. |  |
| say-uviolet | new | caption | uviolet | Universal indicator: violet. A strong alkali. |  |
| say-snow | new | caption | snow | Crystal snow. Chilled fast, thousands of crystals start at once, so none of them has time to grow big. |  |
| say-end | new | caption | end | The exact drop. That is the end point: the acid and the alkali have cancelled out, and one more drop would tip it over. NaOH + HCl → NaCl + H₂O |  |
| say-late | new | caption | late | Past the end point. You went too far, so the reading is too high. Slow down as the pink starts to fade. |  |
| say-distil | new | caption | distil | Clean water comes over. Only the water boils. What was dissolved in it stays behind. |  |
| say-distilE | new | caption | distilE | Ethanol comes over first. Ethanol boils at a lower temperature than water, so it leaves first. |  |
| say-filter | new | caption | filter | The solid stays, the liquid runs through. Filter paper has holes that let water pass and hold back solid grains. |  |
| say-noflame | new | caption | noflame | No colour. Nothing in here colours a flame. |  |
| say-noburn | new | caption | noburn | It does not burn. The flame changes nothing here. |  |
| say-alkali | new | caption | alkali | Not on this bench. This metal is never heated on its own here. |  |
| clue-water | new | mystery clue | Water | Nothing you add makes it do anything. |  |
| clue-hcl | new | mystery clue | Dilute hydrochloric acid | Universal indicator goes red, and marble fizzes hard. |  |
| clue-naoh | new | mystery clue | Sodium hydroxide solution | Pink with phenolphthalein, and a yellow-orange flame. |  |
| clue-ammonia | new | mystery clue | Ammonia solution | Pink with phenolphthalein, and plenty of it turns copper sulphate royal blue. |  |
| clue-vinegar | new | mystery clue | Vinegar | An acid, but a weak one: marble fizzes slowly. |  |
| clue-limewater | new | mystery clue | Limewater | An alkali that goes milky when you blow into it. |  |
| clue-peroxide | new | mystery clue | Hydrogen peroxide | Potassium iodide makes it fizz. |  |
| clue-ki | new | mystery clue | Potassium iodide solution | Lead nitrate turns it bright yellow. |  |
| clue-licl | new | mystery clue | Lithium chloride solution | The flame is crimson. |  |
| clue-agno3 | new | mystery clue | Silver nitrate solution | A pinch of salt turns it into white curds. |  |
| clue-cacl2 | new | mystery clue | Calcium chloride solution | The flame is brick red, and soda ash turns it white. |  |
| clue-pbno3 | new | mystery clue | Lead nitrate solution | Potassium iodide turns it bright yellow. |  |
| page-na-water | new | notebook page | Sodium + Water | Sodium meets water. Hint: A soft grey metal hates water |  |
| page-k-water | new | notebook page | Potassium + Water | Potassium meets water. Hint: Its bigger cousin is worse |  |
| page-li-water | new | notebook page | Lithium + Water | Lithium meets water. Hint: The calm one of the family |  |
| page-pop | new | notebook page | Zinc + Dilute hydrochloric acid + tool: splint | Squeaky pop. Hint: Metal in acid, then a flame at the mouth |  |
| page-mg | new | notebook page | Magnesium ribbon + tool: splint | Blinding white. Hint: A shiny ribbon and a flame |  |
| page-whoosh | new | notebook page | Ethanol + tool: burner | Whoosh. Hint: Never heat this over a naked flame |  |
| page-blue-flame | new | notebook page | Ethanol + tool: splint | The flame you can miss. Hint: Light a clear liquid that is not water |  |
| page-spit | new | notebook page | Concentrated sulphuric acid + Water | The spit. Hint: Pour them in the wrong order |  |
| page-h2s | new | notebook page | Iron sulphide + Dilute hydrochloric acid | Rotten eggs. Hint: A black lump and any acid |  |
| page-so2 | new | notebook page | Sulphur + tool: splint | Struck matches. Hint: Set fire to something yellow |  |
| page-ammonia | new | notebook page | Ammonia solution + tool: burner | Smelling salts. Hint: Warm a sharp-smelling liquid |  |
| page-hcl-gas | new | notebook page | Common salt + Concentrated sulphuric acid | Choking fumes. Hint: Table salt and the strongest acid |  |
| page-white-smoke | new | notebook page | Common salt + Concentrated sulphuric acid + Ammonia solution + tool: tube | Smoke from two clear gases. Hint: Pipe the choking fumes into ammonia |  |
| page-smoke | new | notebook page | Ammonium chloride + tool: burner | The solid that turns to smoke. Hint: Heat a white powder that never melts |  |
| page-ester | new | notebook page | Ethanol + Ethanoic acid + Concentrated sulphuric acid + tool: bath | Pear drops. Hint: An alcohol, an acid, a helper and gentle warmth |  |
| page-caramel | new | notebook page | Sugar + tool: burner | Burnt toffee. Hint: Heat something sweet |  |
| page-pink | new | notebook page | Phenolphthalein + Sodium hydroxide solution | Hot pink. Hint: A clear dye and an alkali |  |
| page-litmus | new | notebook page | Litmus + Vinegar + Sodium hydroxide solution | Red and blue. Hint: Show one dye an acid, then an alkali |  |
| page-rainbow | new | notebook page | Universal indicator + Dilute hydrochloric acid + Sodium hydroxide solution | The rainbow. Hint: One dye, five colours |  |
| page-cabbage | new | notebook page | Red cabbage juice + Vinegar + Sodium hydroxide solution | Kitchen rainbow. Hint: Cabbage juice, an acid, an alkali |  |
| page-iron-yellow | new | notebook page | Iron(II) sulphate solution + Dilute hydrochloric acid + Hydrogen peroxide | Green iron goes yellow. Hint: Pale green iron, acid, peroxide |  |
| page-bleached | new | notebook page | Water + Litmus + Jar of chlorine | The colour is wiped out. Hint: A dye and a green gas |  |
| page-orange-green | new | notebook page | Potassium dichromate solution + Dilute hydrochloric acid + Ethanol + tool: burner | Orange turns green. Hint: How the first breath testers worked |  |
| page-benedict | new | notebook page | Benedict's reagent + Glucose + tool: bath | Is there sugar?. Hint: A blue reagent, a sugar, a hot bath |  |
| page-biuret | new | notebook page | Biuret reagent + Egg white | Is there protein?. Hint: A pale blue reagent and an egg |  |
| page-iodoform | new | notebook page | Potassium iodide solution + Dilute hydrochloric acid + Hydrogen peroxide + Sodium hydroxide solution + Ethanol + tool: bath | The hospital smell. Hint: Free the iodine, then alkali and alcohol |  |
| page-blood | new | notebook page | Iron(III) chloride solution + Potassium thiocyanate solution | Blood red. Hint: Yellow iron and a clear liquid |  |
| page-royal-blue | new | notebook page | Copper sulphate solution + Ammonia solution | Royal blue. Hint: Keep adding ammonia to blue |  |
| page-starch | new | notebook page | Potassium iodide solution + Hydrogen peroxide + Dilute hydrochloric acid + Starch solution | Blue-black. Hint: Free the iodine, then find the starch |  |
| page-yellow | new | notebook page | Lead nitrate solution + Potassium iodide solution | Sudden yellow. Hint: Two clear liquids |  |
| page-purple-gone | new | notebook page | Potassium permanganate + Water + Dilute hydrochloric acid + Iron(II) sulphate solution | Purple vanishes. Hint: Purple, acid and pale green iron |  |
| page-cu-iodide | new | notebook page | Copper sulphate solution + Potassium iodide solution | Blue turns muddy. Hint: Blue copper meets an iodide |  |
| page-endpoint | new | notebook page | Sodium hydroxide solution + Phenolphthalein + tool: burette | The exact drop. Hint: Titrate: stop when the pink just goes |  |
| page-paste | new | notebook page | Hydrogen peroxide + Washing-up liquid + Potassium iodide solution | Elephant toothpaste. Hint: Peroxide, soap, iodide |  |
| page-volcano | new | notebook page | Baking soda + Vinegar | Volcano. Hint: From the kitchen: a powder and a sour liquid |  |
| page-shake | new | notebook page | Fizzy drink + tool: shake | Shaken fizzy drink. Hint: You already know this one |  |
| page-snake | new | notebook page | Sugar + Concentrated sulphuric acid | The black snake. Hint: Sugar and the strongest acid |  |
| page-marble | new | notebook page | Marble chips + Dilute hydrochloric acid | Marble fizzes. Hint: Acid rain on a statue |  |
| page-metal-acid | new | notebook page | Magnesium ribbon + Dilute hydrochloric acid | Metal in acid. Hint: Any bright metal |  |
| page-catalyst | new | notebook page | Hydrogen peroxide + Potassium iodide solution | Helper that is never used up. Hint: Make peroxide fall apart |  |
| page-ferment | new | notebook page | Yeast + Sugar + Water | Yeast wakes up. Hint: Something alive, something sweet |  |
| page-catalase | new | notebook page | Potato pieces + Hydrogen peroxide | The potato foams. Hint: A vegetable and a weak bleach |  |
| page-co2-out | new | notebook page | Marble chips + Dilute hydrochloric acid + tool: splint | The flame goes out. Hint: A flame above fizzing marble |  |
| page-relight | new | notebook page | Hydrogen peroxide + Potassium iodide solution + tool: splint | The splint bursts to life. Hint: A flame above fizzing peroxide |  |
| page-o2-made | new | notebook page | Potassium permanganate + tool: burner | Crackling oxygen. Hint: Heat the purple powder dry |  |
| page-cu-jelly | new | notebook page | Copper sulphate solution + Sodium hydroxide solution | Pale blue jelly. Hint: Blue copper and an alkali |  |
| page-blue-black | new | notebook page | Copper sulphate solution + Sodium hydroxide solution + tool: burner | Blue turns black. Hint: Heat the pale blue jelly |  |
| page-rust | new | notebook page | Iron(III) chloride solution + Sodium hydroxide solution | Rust in a second. Hint: Yellow iron and an alkali |  |
| page-both-ways | new | notebook page | Alum + Water + Sodium hydroxide solution | There and back. Hint: Alum and alkali, then more alkali |  |
| page-cuco3-acid | new | notebook page | Copper carbonate + Dilute hydrochloric acid | Green powder, blue liquid. Hint: Acid on a green powder |  |
| page-green-black | new | notebook page | Copper carbonate + tool: burner | Green turns black. Hint: Heat a green powder |  |
| page-curds | new | notebook page | Common salt + Water + Silver nitrate solution | White curds. Hint: Salt meets silver |  |
| page-silver-tree | new | notebook page | Copper turnings + Silver nitrate solution | The silver tree. Hint: Leave copper in silver nitrate |  |
| page-plating | new | notebook page | Iron filings + Copper sulphate solution | Copper from nowhere. Hint: Put iron in the blue |  |
| page-slime | new | notebook page | PVA glue + Borax solution | Slime. Hint: Glue and a borate |  |
| page-plaster | new | notebook page | Plaster of Paris + Water | Plaster sets. Hint: A white powder and water, then wait |  |
| page-bleaching | new | notebook page | Quicklime + Water + Jar of chlorine | Bleaching powder. Hint: Slaked lime soaks up a green gas |  |
| page-black-sulphide | new | notebook page | Iron sulphide + Dilute hydrochloric acid + Copper sulphate solution + tool: tube | Black at once. Hint: Pipe the rotten-egg gas into blue |  |
| page-crystals | new | notebook page | Alum + Water + tool: burner | Alum crystals. Hint: Dissolve plenty hot, then cool it slowly |  |
| page-snow | new | notebook page | Alum + Water + tool: burner + tool: ice | Crystal snow. Hint: The same, but on ice |  |
| page-golden | new | notebook page | Lead nitrate solution + Potassium iodide solution + tool: burner | Golden rain. Hint: Heat the sudden yellow until it clears, then cool |  |
| page-blue-crystals | new | notebook page | Copper sulphate solution + tool: burner | Blue crystals. Hint: Boil some water off the blue, then cool |  |
| page-white-blue | new | notebook page | Copper sulphate solution + tool: burner | White and blue. Hint: Bake blue crystals, then add a drop of water |  |
| page-cold | new | notebook page | Potassium chloride + Water | It gets cold. Hint: A white salt that chills water |  |
| page-salt-pan | new | notebook page | Common salt + Water + tool: burner | The salt pan. Hint: Boil salt water dry |  |
| page-violet | new | notebook page | Potassium iodide solution + Hydrogen peroxide + Dilute hydrochloric acid + tool: burner | Violet vapour. Hint: Free the iodine, then warm it |  |
| page-distil | new | notebook page | Copper sulphate solution + tool: still | Clean water from ink. Hint: Boil it, and catch the steam |  |
| page-fes | new | notebook page | Iron filings + Sulphur + tool: burner | Iron takes sulphur. Hint: Heat a grey powder with a yellow one |  |
| page-salt-made | new | notebook page | Sodium + Jar of chlorine + tool: burner | Table salt, the hard way. Hint: A metal that explodes and a poison gas |  |
| page-electro | new | notebook page | Common salt + Water + tool: battery | Salt water comes apart. Hint: Put a battery across it |  |
| page-solvay | new | notebook page | Common salt + Water + Ammonia solution + tool: tube | Baking soda from salt. Hint: Salt water, ammonia, and gas from marble |  |
| page-washing-soda | new | notebook page | Baking soda + tool: burner | Soda ash. Hint: Heat baking soda dry |  |
| page-quicklime | new | notebook page | Marble chips + tool: burner | Quicklime. Hint: Roast marble, very hot |  |
| page-slaked | new | notebook page | Quicklime + Water | Slaked lime. Hint: Give quicklime a drink |  |
| page-soda-crystals | new | notebook page | Soda ash + Water + tool: burner | Washing soda crystals. Hint: Dissolve plenty hot, then cool |  |
| page-chalk | new | notebook page | Soda ash + Water + Calcium chloride solution | Chalk from two clear liquids. Hint: Soda ash meets calcium |  |
| page-milky | new | notebook page | Limewater + tool: straw | Milky breath. Hint: Blow into limewater |  |
| page-hard-water | new | notebook page | Limewater + tool: straw | Milky turns clear. Hint: Keep blowing |  |
| page-f-na | new | notebook page | Common salt + tool: loop | Sodium yellow. Hint: Loop: common salt |  |
| page-f-li | new | notebook page | Lithium chloride solution + tool: loop | Lithium crimson. Hint: Loop: the red one |  |
| page-f-k | new | notebook page | Potassium chloride + tool: loop | Potassium lilac. Hint: Loop: a pale one |  |
| page-f-ca | new | notebook page | Calcium chloride solution + tool: loop | Calcium brick red. Hint: Loop: the metal in chalk |  |
| page-f-cu | new | notebook page | Copper sulphate solution + tool: loop | Copper blue-green. Hint: Loop: the firework one |  |
| page-f-iron | new | notebook page | Iron filings + tool: loop | Iron sparks. Hint: Loop: a grey powder |  |
| page-w-dry | new | notebook page |  | Dry rubber, no loop. Hint: Chappals on, everything dry |  |
| page-w-bird | new | notebook page |  | The bird on the wire. Hint: Look out of the window |  |
| page-w-bare | new | notebook page |  | A dry floor is not safe either. Hint: Take the chappals off |  |
| page-w-wetsole | new | notebook page |  | Wet chappals. Hint: Same chappals, one puddle |  |
| page-w-barewet | new | notebook page |  | The worst way to stand. Hint: No chappals, one puddle |  |
| page-w-tap | new | notebook page |  | Chappals did not help. Hint: Give the current another way out |  |
| page-w-both | new | notebook page |  | Nothing trips. Hint: Two wires, two hands |  |
| page-w-fuse | new | notebook page |  | The fuse did nothing. Hint: Trust a fuse with your life |  |
| page-w-rccb | new | notebook page |  | A jolt, then off. Hint: Fit the box that counts what comes back |  |
| page-w-earth | new | notebook page |  | You felt nothing. Hint: Give the fault an easier road than you |  |
| shelf-chlorine | new | bottle label | Cl₂ | Jar of chlorine |  |
| shelf-water | new | bottle label | H₂O | Water |  |
| shelf-sodium | new | bottle label | Na | Sodium |  |
| shelf-potassium | new | bottle label | K | Potassium |  |
| shelf-lithium | new | bottle label | Li | Lithium |  |
| shelf-magnesium | new | bottle label | Mg | Magnesium ribbon |  |
| shelf-zinc | new | bottle label | Zn | Zinc |  |
| shelf-iron | new | bottle label | Fe | Iron filings |  |
| shelf-copper | new | bottle label | Cu | Copper turnings |  |
| shelf-sulphur | new | bottle label | S | Sulphur |  |
| shelf-fes | new | bottle label | FeS | Iron sulphide |  |
| shelf-salt | new | bottle label | NaCl | Common salt |  |
| shelf-bicarb | new | bottle label | NaHCO₃ | Baking soda |  |
| shelf-soda | new | bottle label | Na₂CO₃ | Soda ash |  |
| shelf-nh4cl | new | bottle label | NH₄Cl | Ammonium chloride |  |
| shelf-quicklime | new | bottle label | CaO | Quicklime |  |
| shelf-kcl | new | bottle label | KCl | Potassium chloride |  |
| shelf-glucose | new | bottle label | C₆H₁₂O₆ | Glucose |  |
| shelf-yeast | new | bottle label | alive | Yeast |  |
| shelf-potato | new | bottle label | potato | Potato pieces |  |
| shelf-marble | new | bottle label | CaCO₃ | Marble chips |  |
| shelf-plaster | new | bottle label | CaSO₄·½H₂O | Plaster of Paris |  |
| shelf-cuco3 | new | bottle label | CuCO₃ | Copper carbonate |  |
| shelf-kmno4 | new | bottle label | KMnO₄ | Potassium permanganate |  |
| shelf-sugar | new | bottle label | C₁₂H₂₂O₁₁ | Sugar |  |
| shelf-alum | new | bottle label | KAl(SO₄)₂ | Alum |  |
| shelf-hcl | new | bottle label | HCl | Dilute hydrochloric acid |  |
| shelf-h2so4 | new | bottle label | H₂SO₄ | Concentrated sulphuric acid |  |
| shelf-vinegar | new | bottle label | CH₃COOH | Vinegar |  |
| shelf-naoh | new | bottle label | NaOH | Sodium hydroxide solution |  |
| shelf-ammonia | new | bottle label | NH₃ | Ammonia solution |  |
| shelf-limewater | new | bottle label | Ca(OH)₂ | Limewater |  |
| shelf-peroxide | new | bottle label | H₂O₂ | Hydrogen peroxide |  |
| shelf-cuso4 | new | bottle label | CuSO₄ | Copper sulphate solution |  |
| shelf-fecl3 | new | bottle label | FeCl₃ | Iron(III) chloride solution |  |
| shelf-feso4 | new | bottle label | FeSO₄ | Iron(II) sulphate solution |  |
| shelf-agno3 | new | bottle label | AgNO₃ | Silver nitrate solution |  |
| shelf-kscn | new | bottle label | KSCN | Potassium thiocyanate solution |  |
| shelf-ki | new | bottle label | KI | Potassium iodide solution |  |
| shelf-pbno3 | new | bottle label | Pb(NO₃)₂ | Lead nitrate solution |  |
| shelf-dichromate | new | bottle label | K₂Cr₂O₇ | Potassium dichromate solution |  |
| shelf-licl | new | bottle label | LiCl | Lithium chloride solution |  |
| shelf-cacl2 | new | bottle label | CaCl₂ | Calcium chloride solution |  |
| shelf-ethanol | new | bottle label | C₂H₅OH | Ethanol |  |
| shelf-ethanoic | new | bottle label | CH₃COOH | Ethanoic acid |  |
| shelf-fizzy | new | bottle label | CO₂ + H₂O | Fizzy drink |  |
| shelf-egg | new | bottle label | protein | Egg white |  |
| shelf-pva | new | bottle label | (C₂H₄O)ₙ | PVA glue |  |
| shelf-borax | new | bottle label | Na₂B₄O₇ | Borax solution |  |
| shelf-benedict | new | bottle label | Cu²⁺ + OH⁻ | Benedict's reagent |  |
| shelf-biuret | new | bottle label | Cu²⁺ + NaOH | Biuret reagent |  |
| shelf-soap | new | bottle label | soapy | Washing-up liquid |  |
| shelf-phph | new | bottle label | indicator | Phenolphthalein |  |
| shelf-litmus | new | bottle label | indicator | Litmus |  |
| shelf-univ | new | bottle label | indicator | Universal indicator |  |
| shelf-cabbage | new | bottle label | indicator | Red cabbage juice |  |
| shelf-starch | new | bottle label | (C₆H₁₀O₅)ₙ | Starch solution |  |
| wire-1 | new | electricity | rubber chappals, dry floor, touching the faulty cooler, cooler not earthed, no fuse -> harm 0 of 3, power stays on | No shock. Dry rubber breaks the loop, so there is no way out through your feet. It only works while the rubber is dry and whole and your other hand touches nothing. |  |
| wire-2 | new | electricity | rubber chappals, dry floor, touching the faulty cooler, cooler earthed, no fuse -> harm 1 of 3, power stays on | Only a tingle, this time. The earth wire carries nearly all of it. But nothing has switched off, so the wire is getting hot and the fault is still there. |  |
| wire-3 | new | electricity | rubber chappals, dry floor, touching the faulty cooler, cooler earthed, fuse -> harm 0 of 3, power cuts out | The fuse blew. The earth wire gave the fault an easy road to the ground. So much current rushed down it that the fuse melted and cut the power. |  |
| wire-4 | new | electricity | rubber chappals, dry floor, touching the faulty cooler, cooler earthed, rccb -> harm 0 of 3, power cuts out | The RCCB cut the power. The earth wire carried the leak away, the RCCB noticed that less came back than went out, and it switched off. You felt nothing. |  |
| wire-5 | new | electricity | rubber chappals, dry floor, touching the faulty cooler and a metal tap, cooler not earthed, no fuse -> harm 3 of 3, power stays on | Chappals did not help. In through one hand, across the chest, and out through the tap to its metal pipe in the ground. Your feet were never part of the loop, so rubber soles changed nothing. |  |
| wire-6 | new | electricity | rubber chappals, dry floor, touching the faulty cooler and a metal tap, cooler not earthed, fuse -> harm 3 of 3, power stays on | The fuse did nothing. In through one hand, across the chest, and out through the tap to its metal pipe in the ground. Your feet were never part of the loop, so rubber soles changed nothing. A fuse only melts when a very large current flows. What goes through a person is far too small to melt it, and more than enough to kill. |  |
| wire-7 | new | electricity | rubber chappals, dry floor, touching the faulty cooler and a metal tap, cooler not earthed, rccb -> harm 1 of 3, power cuts out | A jolt, then the RCCB cut it. In through one hand, across the chest, and out through the tap to its metal pipe in the ground. Your feet were never part of the loop, so rubber soles changed nothing. The RCCB saw that some current was not coming back and switched off in a blink. |  |
| wire-8 | new | electricity | rubber chappals, dry floor, touching a live and a neutral wire, cooler not earthed, no fuse -> harm 3 of 3, power stays on | A shock, and nothing trips. In through one hand and out through the other, straight past the heart. The floor and the chappals are not part of this loop at all. |  |
| wire-9 | new | electricity | rubber chappals, dry floor, touching a live and a neutral wire, cooler not earthed, rccb -> harm 3 of 3, power stays on | A shock, and nothing trips. In through one hand and out through the other. All of it goes back down the neutral wire, so the RCCB sees nothing wrong. Chappals do not matter here. |  |
| wire-10 | new | electricity | rubber chappals, wet floor, touching the faulty cooler, cooler not earthed, no fuse -> harm 2 of 3, power stays on | Wet chappals, and you still get a shock. Tap water has salts in it and conducts. It makes a film round the edge of the sole, from your foot to the floor, and the current walks round the rubber. |  |
| wire-11 | new | electricity | rubber chappals, wet floor, touching the faulty cooler, cooler not earthed, fuse -> harm 2 of 3, power stays on | The fuse did nothing. Tap water has salts in it and conducts. It makes a film round the edge of the sole, from your foot to the floor, and the current walks round the rubber. A fuse only melts when a very large current flows. What goes through a person is far too small to melt it, and more than enough to kill. |  |
| wire-12 | new | electricity | rubber chappals, wet floor, touching the faulty cooler, cooler not earthed, rccb -> harm 1 of 3, power cuts out | A jolt, then the RCCB cut it. Tap water has salts in it and conducts. It makes a film round the edge of the sole, from your foot to the floor, and the current walks round the rubber. The RCCB saw that some current was not coming back and switched off in a blink. |  |
| wire-13 | new | electricity | bare feet, dry floor, touching the faulty cooler, cooler not earthed, no fuse -> harm 2 of 3, power stays on | A dry floor is not safe either. Concrete and tiles laid on the ground let some current through, and bare skin does too. Less than on a wet floor, and it can still kill. |  |
| wire-14 | new | electricity | bare feet, dry floor, touching the faulty cooler, cooler not earthed, fuse -> harm 2 of 3, power stays on | The fuse did nothing. Concrete and tiles laid on the ground let some current through, and bare skin does too. Less than on a wet floor, and it can still kill. A fuse only melts when a very large current flows. What goes through a person is far too small to melt it, and more than enough to kill. |  |
| wire-15 | new | electricity | bare feet, dry floor, touching the faulty cooler, cooler not earthed, rccb -> harm 1 of 3, power cuts out | A jolt, then the RCCB cut it. Concrete and tiles laid on the ground let some current through, and bare skin does too. Less than on a wet floor, and it can still kill. The RCCB saw that some current was not coming back and switched off in a blink. |  |
| wire-16 | new | electricity | bare feet, wet floor, touching the faulty cooler, cooler not earthed, no fuse -> harm 3 of 3, power stays on | The worst way to stand. Wet skin lets in far more current than dry skin, and a wet floor is a wide road to the ground. Down one arm, through the chest, out of both feet. |  |
| wire-17 | new | electricity | bare feet, wet floor, touching the faulty cooler, cooler not earthed, fuse -> harm 3 of 3, power stays on | The fuse did nothing. Wet skin lets in far more current than dry skin, and a wet floor is a wide road to the ground. Down one arm, through the chest, out of both feet. A fuse only melts when a very large current flows. What goes through a person is far too small to melt it, and more than enough to kill. |  |
| wire-18 | new | electricity | bare feet, wet floor, touching the faulty cooler, cooler not earthed, rccb -> harm 1 of 3, power cuts out | A jolt, then the RCCB cut it. Wet skin lets in far more current than dry skin, and a wet floor is a wide road to the ground. Down one arm, through the chest, out of both feet. The RCCB saw that some current was not coming back and switched off in a blink. |  |
| wire-bird | new | electricity | a bird on one bare wire | Both feet are on the same wire, so they are at the same voltage and nothing pushes current through the bird. If it touched a second wire or the pole, that would change. |  |
| wire-rescue | new | electricity | after a bad shock | If someone is being shocked, do not touch them. Switch off the power first, then call for help. |  |
