// All of Sheepico’s ready-made chat answers and roasts
const REPLIES=[
['difficult|hard|hate chemistry','Chemistry isn’t difficult. Your atoms just have commitment issues. Pick one chapter, do 10 questions, and we’ll fix it.'],
['study plan|how (to|should i) study|roast','Your plan: “start tomorrow”. Iconic. Try this: read one NCERT topic, solve its questions, then revise it two days later.'],
['mole concept|\bmoles?\b|avogadro','One mole is 6.022×10²³ particles. Moles = mass ÷ molar mass. 36 g of water is 36/18 = 2 mol.'],
['molarity|molality','Molarity is moles of solute per litre of solution. Molality is moles per kg of solvent, so it doesn’t change with temperature.'],
['hybridi[sz]','Hybridisation is mixing atomic orbitals into equivalent ones. Count sigma bonds plus lone pairs: 2 is sp, 3 is sp², 4 is sp³.'],
['ionic|covalent|chemical bond','Ionic bonds come from electron transfer, covalent bonds from sharing. NaCl transfers, CH4 shares.'],
['vsepr|shape of','VSEPR: electron pairs spread out to reduce repulsion. Lone pairs push harder, so NH3 is pyramidal and water is bent.'],
['quantum number','Four of them: n (shell), l (subshell shape), ml (orientation), ms (spin). No two electrons in an atom share all four.'],
['periodic|ioni[sz]ation|electronegativity|atomic radius','Across a period, radius falls while ionisation enthalpy and electronegativity generally rise. Down a group, the reverse. Watch the exceptions.'],
['entropy|gibbs|spontaneous|thermodynamic','ΔG = ΔH − TΔS. Negative ΔG means spontaneous at constant T and P. Spontaneous doesn’t mean fast.'],
['le chatelier|equilibrium','At equilibrium both rates are equal. Disturb it and it shifts to oppose the change. Very relatable.'],
['\bph\b|acid|base|buffer','pH = −log[H⁺]. Acids donate protons, bases accept them. A buffer is a weak acid or base with its salt and resists pH change.'],
['redox|oxidation|reduction','OIL RIG: oxidation is loss of electrons, reduction is gain. The oxidising agent gets reduced.'],
['markovnikov','In HX addition to an unsymmetrical alkene, H goes to the carbon that already has more H, giving the more stable carbocation.'],
['sn1|sn2','SN1: two steps, carbocation, tertiary favoured. SN2: one step, backside attack, inversion, methyl and primary favoured.'],
['isomer','Isomers share a molecular formula but differ in arrangement: structural or stereoisomers.'],
['benzene|aromatic','Benzene has 6 delocalised π electrons. It prefers electrophilic substitution, which keeps it aromatic.'],
['raoult|colligative|osmotic','Colligative properties depend on particle number: lower vapour pressure, higher boiling point, lower freezing point, osmotic pressure.'],
['nernst|electrochem|galvanic','In a galvanic cell, oxidation is at the anode and reduction at the cathode. At 298 K, E = E° − (0.0591/n) log Q.'],
['rate|kinetic|half.?life|catalyst','For first order, half-life = 0.693/k. A catalyst lowers activation energy but doesn’t change the equilibrium constant.'],
['coordination|ligand','A ligand donates a lone pair to a central metal. Coordination number counts donor bonds.'],
['aldol|cannizzaro','Aldol needs an α-hydrogen. Cannizzaro happens to aldehydes without one, using concentrated alkali.'],
['pbi|lead iodide|yellow precipitate','PbI2 is yellow because it absorbs violet-blue light, and it precipitates because it is only slightly soluble in cold water.'],
['protein|dna|carbohydrate|biomolecule','Proteins are amino acids joined by peptide bonds. DNA pairs A with T and G with C.'],
['^(hi|hii|hey|hello)\b','Baa. I mean, hello. Ask me a chemistry doubt.'],
['who are you|your name','Sheepico. Sheep, scientist, main character.'],
['thank','You’re welcome. I accept payment in correct answers.']];
function reply(t){const q=t.toLowerCase();
 if(/suicid|kill myself|self.?harm|want to die|end my life/.test(q))return 'I’m really sorry you’re feeling this way. You deserve support right now. Please tell someone you trust, and call Tele-MANAS on 14416 (free, India). If you are in immediate danger, call 112.';
 const hit=REPLIES.find(r=>new RegExp(r[0]).test(q));
 return hit?hit[1]+' (Ready-made reply.)':'I’m on offline mode and don’t have that one. Try a topic like moles, hybridisation, pH, redox or SN1 vs SN2.'}
const ROASTS=['You’re like a noble gas: zero reaction to your syllabus.',
'Your study plan has a half-life of about four minutes.',
'You highlighted the whole page. That’s not notes, that’s a colour change reaction.',
'Your activation energy for opening NCERT is impressively high. Need a catalyst?',
'You and revision: immiscible. Let’s shake harder.',
'You read “mole” and pictured the animal. It’s okay. I pictured a sheep.',
'Your concentration has been diluted by one phone. M1V1 = M2V2, my friend.',
'Procrastination level: zero order. Constant rate, no matter how much work is left.',
'You balance equations like you balance sleep. Let’s fix at least one.',
'“I’ll study tonight” is your most unstable intermediate.',
'Even helium has more attachment to things than you have to deadlines.',
'Good news: unlike a reaction at equilibrium, you can still move forward.'];
const baseReply=reply;
reply=t=>{const q=t.toLowerCase(),r=()=>ROASTS[Math.floor(Math.random()*ROASTS.length)];
 const safe=baseReply(t);
 if(safe.startsWith('I’m really sorry'))return safe;
 if(/roast|bored|make me laugh|joke/.test(q))return r()+' Now ask me a doubt, you’ve got this.';
 return safe.startsWith('I’m on offline')?safe+' Meanwhile, a free roast: '+r():safe};
