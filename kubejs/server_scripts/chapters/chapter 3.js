let MOD = (domain, id, x) => (x ? `${x}x ` : "") + (id.startsWith('#') ? '#' : "") + domain + ":" + id.replace('#', '')
let AD = (id, x) => MOD("ad_astra", id, x)
let AL = (id, x) => MOD("alloyed", id, x)
let BC = (id, x) => MOD("createbigcannons", id, x)
let CR = (id, x) => MOD("create", id, x)
let GB = (id, x) => MOD("gearbox", id, x)
let HP = (id, x) => MOD("hephaestus", id, x)
let KJ = (id, x) => MOD("kubejs", id, x)
let MC = (id, x) => MOD("minecraft", id, x)
let MT = (id, x) => MOD("ftbmaterials", id, x)
let PC = (id, x) => MOD("petrochem", id, x)

ServerEvents.recipes((bot) => {

	bot.remove({ output: AL('steel_casing') })
	bot.custom({
		type: 'create:item_application',
		ingredients: [{ tag: 'minecraft:logs' }, { item: AL('steel_sheet') }],
		results: [{ id: AL('steel_casing') }]
	})

	bot.shaped(KJ('explosive_machine'), [
		'SSS',
		'SCS',
		'SSS'
	], { C: AL('steel_casing'), S: KJ('explosive_mechanism') })

	let steelCasing = AL('steel_casing')
	bot.recipes.createSequencedAssembly([
		KJ('explosive_machine'),
	], steelCasing, [
		bot.recipes.createDeploying(steelCasing, [steelCasing, KJ('explosive_mechanism')])
	]).transitionalItem(steelCasing)
		.loops(8)
		.id('kubejs:explosive_machine_by_deployer')

	bot.custom({
		type: 'hephaestus:casting_table',
		cast: { item: HP('coin_cast') },
		fluid: { id: BC('molten_steel'), amount: 180 },
		result: KJ('steel_ring'),
		cooling_time: 60
	})

	bot.recipes.createMixing(BC('cast_iron_ingot'), [Fluid.of(HP('molten_iron'), 90), MC('charcoal', 1)]).heated()
	bot.recipes.gearboxPyroprocessing(MT('coal_coke_gem'), MC('coal'))
	bot.recipes.createMixing(Fluid.of(BC('molten_steel'), 90), [Fluid.of(HP('molten_iron'), 90), PC('petroleum_coke')]).heated()
	bot.recipes.createMixing(Fluid.of(BC('molten_steel'), 90), [Fluid.of(HP('molten_iron'), 90), MT('coal_coke_gem')]).heated()

	bot.custom({
		type: 'createbigcannons:melting',
		heat_requirement: 'heated',
		ingredients: [{ item: CR('crushed_raw_aluminum') }],
		processing_time: 180,
		results: [{ id: HP('molten_aluminum'), amount: 60 }]
	})

	bot.replaceOutput({}, AD('steel_ingot'), AL('steel_ingot'))
	bot.shapeless(AL('steel_ingot'), AD('steel_ingot'))

})

ServerEvents.recipes((bot) => {

	bot.shaped(PC('electrolyzer'), [
		'SSS',
		'SMW',
		'C Z'
	], { C: MC('copper_ingot'), Z: CR('zinc_ingot'), M: CR('mechanical_mixer'), S: AL('steel_sheet'), W: CR('copper_sheet') })

	bot.shaped(PC('pumpjack_arm'), [
		'SRB',
		'SCB',
		'SA '
	], { C: CR('shaft'), B: AL('steel_block'), A: AL('steel_scaffolding'), R: AL('steel_bars'), S: MC('chain') })

	bot.shaped(PC('pumpjack_crank'), [
		' R ',
		'SA ',
		' A '
	], { R: AL('steel_scaffolding'), A: AL('steel_block'), S: CR('shaft') })

	bot.shaped(PC('distillation_output'), [
		'SSS',
		'VFP',
		'SSS'
	], { S: AL('steel_sheet'), V: CR('fluid_valve'), F: CR('smart_fluid_pipe'), P: PC('steel_fluid_pipe') })

	bot.shaped(PC('distillation_controller'), [
		'SSS',
		'FPV',
		'SSS'
	], { S: AL('steel_sheet'), V: CR('stressometer'), F: AL('steel_casing'), P: KJ('brass_machine') })

	bot.shaped(PC('steel_fluid_pipe', 6), [
		'SCS'
	], { C: AL('steel_ingot'), S: AL('steel_sheet') })

	bot.shaped(PC('steel_fluid_pipe', 6), [
		'S',
		'C',
		'S'
	], { C: AL('steel_ingot'), S: AL('steel_sheet') })

	bot.shaped(PC('medium_engine'), [
		'SLS',
		'BMF',
		'TCT'
	], { T: AL('steel_block'), C: KJ('explosive_machine'), S: CR('steam_engine'), L: CR('stock_link'), B: AL('bronze_block'), M: PC('small_engine'), F: PC('flarestack') })

	bot.shaped(PC('small_engine'), [
		'B B',
		'SCS',
		'DMD'
	], { B: AL('bronze_ingot'), S: CR('steam_engine'), D: AL('steel_block'), C: CR('stressometer'), M: KJ('explosive_machine') })

	bot.shaped(PC('flarestack'), [
		'S S',
		'SCS',
		'IBI'
	], { B: AL('bronze_ingot'), I: CR('industrial_iron_block'), S: AL('steel_ingot'), C: CR('empty_blaze_burner') })

})

ServerEvents.recipes((bot) => {

	let fluidIn = (id, amount) => ({ type: 'neoforge:single', fluid: id, amount: amount })
	let fluidOut = (id, amount) => ({ id: id, amount: amount })

	let pump = (biome, amount) => {
		bot.custom({
			type: 'petrochem:pumpjack',
			biome: biome,
			results: [fluidOut(PC('petroleum'), amount)]
		})
	}

	pump(MC('desert'), 250)
	pump(MC('swamp'), 300)
	pump(MC('ocean'), 100)

	bot.custom({
		type: 'petrochem:electrolyzing',
		energy: 100,
		heat_requirement: 'superheated',
		ingredients: [fluidIn(PC('oil_brine'), 270)],
		results: [fluidOut(PC('desalted_oil'), 250), { id: PC('salt_dust') }, { id: MC('sand'), chance: 0.2 }]
	})

	bot.custom({
		type: 'petrochem:electrolyzing',
		energy: 150,
		ingredients: [fluidIn(MC('water'), 90)],
		results: [fluidOut(PC('hydrogen'), 60), fluidOut(PC('oxygen'), 30)]
	})

	bot.custom({
		type: 'petrochem:electrolyzing',
		energy: 100,
		ingredients: [fluidIn(PC('hydrogen_sulfide'), 300)],
		results: [fluidOut(PC('hydrogen'), 300), { id: PC('sulfur_dust') }]
	})

	bot.custom({
		type: 'petrochem:electrolyzing',
		energy: 100,
		ingredients: [fluidIn(MC('water'), 1000), { item: PC('salt_dust') }],
		results: [fluidOut(PC('chlorine'), 500), { id: PC('caustic_soda') }]
	})

	bot.custom({
		type: 'petrochem:distilling',
		mode: 'DISTIL_FLASH',
		ingredients: [fluidIn(PC('desalted_oil'), 1300)],
		results: [fluidOut(PC('oil'), 1000), fluidOut(PC('light_naphta'), 150), fluidOut(PC('volatile_gas'), 150)]
	})

	bot.custom({
		type: 'petrochem:distilling',
		mode: 'DISTIL_ATMOSPHERIC',
		ingredients: [fluidIn(PC('oil'), 1000)],
		results: [
			fluidOut(PC('oil_residue'), 300),
			fluidOut(PC('light_gas_oil'), 150),
			fluidOut(PC('heavy_diesel'), 200),
			fluidOut(PC('light_diesel'), 100),
			fluidOut(PC('kerosene'), 100),
			fluidOut(PC('heavy_naphta'), 150)
		]
	})

	bot.custom({
		type: 'petrochem:distilling',
		mode: 'DISTIL_VACUUM',
		ingredients: [fluidIn(PC('oil_residue'), 500)],
		results: [fluidOut(PC('heavy_oil_residue'), 200), fluidOut(PC('heavy_gas_oil'), 200), fluidOut(PC('light_gas_oil'), 100)]
	})

})

ServerEvents.recipes((bot) => {

	bot.recipes.createMixing(Fluid.of(PC('oil_brine'), 270), [Fluid.of(PC('petroleum'), 250), Fluid.of(MC('water'), 20)])

	bot.recipes.createMixing([Fluid.of(PC('sulfuric_acid'), 1000), CR('golden_sheet')], [Fluid.of(MC('water'), 1000), PC('sulfur_dust'), CR('golden_sheet')])
	bot.recipes.createMixing([Fluid.of(PC('steam'), 500)], Fluid.of(MC('water'), 100)).heated()
	bot.recipes.createMixing([Fluid.of(PC('air'), 500), CR('propeller')], CR('propeller'))

	let merox = (ingredient, results) => {
		bot.recipes.createMixing([CreateItem.of(PC('caustic_soda'), 0.5)].concat(results), [ingredient, PC('caustic_soda')])
	}

	let desulfurize = (name) => {
		bot.recipes.createMixing([Fluid.of(PC('hydrogen_sulfide'), 100), Fluid.of(PC(`desulfurized_${name}`), 500)], [Fluid.of(PC(name), 600), Fluid.of(PC('hydrogen'), 100)]).heated()
	}

	let hydrocrack = (results, ingredient, catalyst) => {
		bot.recipes.createMixing(results.concat([catalyst]), [ingredient, Fluid.of(PC('hydrogen'), 100), catalyst]).heated()
	}

	let catalystCrack = (results, ingredient, catalyst) => {
		bot.recipes.createMixing(results.concat([catalyst]), [ingredient, catalyst]).heated()
	}

	merox(Fluid.of(PC('volatile_gas'), 1000), [Fluid.of(PC('butane'), 300), Fluid.of(PC('propane'), 1000)])
	bot.recipes.createMixing(Fluid.of(PC('lpg'), 1000), [Fluid.of(PC('butane'), 300), Fluid.of(PC('propane'), 1000)])

	bot.recipes.createMixing(Fluid.of(PC('ethylene'), 200), [Fluid.of(PC('light_naphta'), 500), Fluid.of(PC('steam'), 1000)]).heated()
	bot.recipes.createMixing(Fluid.of(PC('plastic'), 1000), [Fluid.of(PC('ethylene'), 1000), Fluid.of(PC('air'), 1000)])

	desulfurize('heavy_naphta')
	desulfurize('kerosene')
	desulfurize('heavy_diesel')
	bot.recipes.createMixing([Fluid.of(PC('hydrogen_sulfide'), 100), Fluid.of(KJ('desulfurized_light_diesel'), 500)], [Fluid.of(PC('light_diesel'), 600), Fluid.of(PC('hydrogen'), 100)]).heated()

	merox(Fluid.of(PC('desulfurized_kerosene'), 1000), [Fluid.of(AD('fuel'), 100)])

	bot.recipes.createCompacting([PC('petroleum_coke', 3), Fluid.of(PC('fuel_oil'), 300)], Fluid.of(PC('heavy_oil_residue'), 600)).heated()

	bot.recipes.createMixing([Fluid.of(PC('hydrogen_sulfide'), 100), Fluid.of(PC('hydrotreated_gas_oil'), 500)], [Fluid.of(PC('light_gas_oil'), 500), Fluid.of(PC('hydrogen'), 100)]).heated()

	catalystCrack([Fluid.of(PC('fuel_oil'), 300), Fluid.of(PC('heavy_naphta'), 200)], Fluid.of(PC('hydrotreated_gas_oil'), 500), CR('polished_rose_quartz'))
	hydrocrack([Fluid.of(PC('heavy_diesel'), 100), Fluid.of(PC('hydrocracked_gasoline'), 400)], Fluid.of(PC('heavy_gas_oil'), 500), CR('polished_rose_quartz'))
	hydrocrack([Fluid.of(KJ('desulfurized_light_diesel'), 400)], Fluid.of(PC('desulfurized_heavy_diesel'), 500), CR('polished_rose_quartz'))

	bot.recipes.createMixing(Fluid.of(KJ('alkylate'), 200), [Fluid.of(PC('hydrotreated_gas_oil'), 500), Fluid.of(PC('sulfuric_acid'), 500)])

	bot.recipes.createMixing(Fluid.of(PC('untreated_gasoline'), 800), [Fluid.of(PC('desulfurized_heavy_naphta'), 500), Fluid.of(PC('hydrocracked_gasoline'), 300)])
	bot.recipes.createMixing(Fluid.of(PC('gasoline'), 1000), [Fluid.of(KJ('alkylate'), 200), Fluid.of(PC('untreated_gasoline'), 800)])

	bot.recipes.createMixing([Fluid.of(PC('lubricant'), 200), PC('asphalt', 2)], [Fluid.of(PC('fuel_oil'), 300), Fluid.of(PC('propane'), 100)])

})

ServerEvents.recipes((bot) => {

	bot.recipes.rubberworksCompressing(PC('asphalt'), Fluid.of(PC('heavy_oil_residue'), 200))

})

ServerEvents.recipes((bot) => {

	let incompleteExplosive = KJ('incomplete_explosive_mechanism')
	bot.recipes.createSequencedAssembly([
		KJ('explosive_mechanism'),
	], CR('precision_mechanism'), [
		bot.recipes.createDeploying(incompleteExplosive, [incompleteExplosive, KJ('steel_ring')]),
		bot.recipes.createFilling(incompleteExplosive, [incompleteExplosive, Fluid.of(PC('diesel'), 90)]),
		bot.recipes.createFilling(incompleteExplosive, [incompleteExplosive, Fluid.of(PC('gasoline'), 120)]),
		bot.recipes.createFilling(incompleteExplosive, [incompleteExplosive, Fluid.of(PC('lubricant'), 120)]),
		bot.recipes.createFilling(incompleteExplosive, [incompleteExplosive, Fluid.of(PC('lpg'), 120)]),
		bot.recipes.gearboxMechanizing(incompleteExplosive, incompleteExplosive)
	]).transitionalItem(incompleteExplosive)
		.loops(1)
		.id('kubejs:explosive_mechanism')

})
