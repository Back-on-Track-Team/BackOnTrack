let MOD = (domain, id, x) => (x ? `${x}x ` : "") + (id.startsWith('#') ? '#' : "") + domain + ":" + id.replace('#', '')
let AD = (id, x) => MOD("ad_astra", id, x)
let AE2 = (id, x) => MOD("ae2", id, x)
let AL = (id, x) => MOD("alloyed", id, x)
let BC = (id, x) => MOD("createbigcannons", id, x)
let CA = (id, x) => MOD("createaddition", id, x)
let CR = (id, x) => MOD("create", id, x)
let GB = (id, x) => MOD("gearbox", id, x)
let HP = (id, x) => MOD("hephaestus", id, x)
let KJ = (id, x) => MOD("kubejs", id, x)
let MC = (id, x) => MOD("minecraft", id, x)
let MT = (id, x) => MOD("ftbmaterials", id, x)
let PC = (id, x) => MOD("petrochem", id, x)
let RW = (id, x) => MOD("rubberworks", id, x)

ServerEvents.recipes((bot) => {

	bot.custom({
		type: 'createaddition:charging',
		energy: 10000,
		ingredients: [{ item: BC('cast_iron_ingot') }],
		max_charge_rate: 360,
		results: [{ id: KJ('inductor_core'), count: 1 }]
	})

	bot.custom({
		type: 'createaddition:charging',
		energy: 4000,
		ingredients: [{ item: KJ('soaked_sheet') }],
		max_charge_rate: 360,
		results: [{ id: KJ('rough_sheet'), count: 1 }]
	})

	bot.replaceInput({ output: CA('copper_wire') }, '#c:plates/copper', CA('copper_rod'))

	bot.recipes.createMilling(KJ('ceramic_powder'), MC('brick')).processingTime(50)
	bot.recipes.createCrushing([CreateItem.of(MC('clay_ball'), 1), CreateItem.of(CR('copper_nugget'), 0.65), CreateItem.of(CR('copper_nugget'), 0.5)], MC('dripstone_block'))
	bot.recipes.createCutting(KJ('mica_sheet', 3), KJ('mica_block'))

	bot.recipes.createMixing([Fluid.of(KJ('electrolyte'), 1000), AD('desh_ingot')], [MT('sulfur_dust'), AD('desh_ingot'), Fluid.of(MC('water'), 1000)])

	bot.recipes.createPressing(KJ('carbon_sheet'), MC('charcoal'))
	bot.recipes.createCompacting(KJ('carbon_sheet'), MC('coal', 2))
	bot.recipes.createFilling(KJ('soaked_sheet'), [CR('copper_sheet'), Fluid.of(KJ('electrolyte'), 100)])

	bot.recipes.createMixing([KJ('resistor'), Fluid.of(KJ('dirt_water'), 110)], [KJ('dirt_resistor'), Fluid.of(MC('water'), 100)])
	bot.recipes.createMixing([KJ('ceramic_capacitor'), Fluid.of(KJ('dirt_water'), 110)], [KJ('dirt_ceramic_capacitor'), Fluid.of(MC('water'), 100)])
	bot.recipes.createMixing([KJ('electrolytic_capacitor'), Fluid.of(KJ('dirt_water'), 110)], [KJ('dirt_electrolytic_capacitor'), Fluid.of(MC('water'), 100)])
	bot.recipes.createMixing([KJ('inductor'), Fluid.of(KJ('dirt_water'), 110)], [KJ('dirt_inductor'), Fluid.of(MC('water'), 100)])

	let incompleteInductor = KJ('incomplete_inductor')
	bot.recipes.createSequencedAssembly([
		KJ('dirt_inductor'),
	], KJ('inductor_core'), [
		bot.recipes.createDeploying(incompleteInductor, [incompleteInductor, CA('copper_wire')]),
		bot.recipes.createDeploying(incompleteInductor, [incompleteInductor, KJ('plastic')]),
		bot.recipes.createDeploying(incompleteInductor, [incompleteInductor, CA('copper_wire')]),
		bot.recipes.createDeploying(incompleteInductor, [incompleteInductor, KJ('plastic')]),
		bot.recipes.gearboxMechanizing(incompleteInductor, incompleteInductor)
	]).transitionalItem(incompleteInductor)
		.loops(1)
		.id('kubejs:inductor')

	let incompleteResistor = KJ('incomplete_resistor')
	bot.recipes.createSequencedAssembly([
		KJ('dirt_resistor'),
	], KJ('plastic'), [
		bot.recipes.createDeploying(incompleteResistor, [incompleteResistor, KJ('carbon_sheet')]),
		bot.recipes.createDeploying(incompleteResistor, [incompleteResistor, KJ('carbon_sheet')]),
		bot.recipes.createDeploying(incompleteResistor, [incompleteResistor, MC('clay_ball')]),
		bot.recipes.createDeploying(incompleteResistor, [incompleteResistor, CA('copper_rod')]),
		bot.recipes.gearboxMechanizing(incompleteResistor, incompleteResistor)
	]).transitionalItem(incompleteResistor)
		.loops(1)
		.id('kubejs:resistor_assembly')

	let incompleteElectrolytic = KJ('incomplete_electrolytic_capacitor')
	bot.recipes.createSequencedAssembly([
		KJ('dirt_electrolytic_capacitor'),
	], KJ('rough_sheet'), [
		bot.recipes.createFilling(incompleteElectrolytic, [incompleteElectrolytic, Fluid.of(MC('water'), 500)]),
		bot.recipes.createFilling(incompleteElectrolytic, [incompleteElectrolytic, Fluid.of(KJ('electrolyte'), 200)]),
		bot.recipes.createDeploying(incompleteElectrolytic, [incompleteElectrolytic, CR('copper_sheet')]),
		bot.recipes.createDeploying(incompleteElectrolytic, [incompleteElectrolytic, CA('copper_rod')]),
		bot.recipes.createDeploying(incompleteElectrolytic, [incompleteElectrolytic, KJ('plastic')]),
		bot.recipes.gearboxMechanizing(incompleteElectrolytic, incompleteElectrolytic)
	]).transitionalItem(incompleteElectrolytic)
		.loops(1)
		.id('kubejs:electrolytic_capacitor_assembly')

	let incompleteCeramic = KJ('incomplete_ceramic_capacitor')
	bot.recipes.createSequencedAssembly([
		KJ('dirt_ceramic_capacitor'),
	], KJ('ceramic_powder'), [
		bot.recipes.createPressing(incompleteCeramic, incompleteCeramic),
		bot.recipes.createDeploying(incompleteCeramic, [incompleteCeramic, CR('copper_sheet')]),
		bot.recipes.createDeploying(incompleteCeramic, [incompleteCeramic, KJ('mica_sheet')]),
		bot.recipes.createDeploying(incompleteCeramic, [incompleteCeramic, CR('copper_sheet')]),
		bot.recipes.createDeploying(incompleteCeramic, [incompleteCeramic, KJ('ceramic_powder')]),
		bot.recipes.createDeploying(incompleteCeramic, [incompleteCeramic, CA('copper_rod')]),
		bot.recipes.gearboxMechanizing(incompleteCeramic, incompleteCeramic)
	]).transitionalItem(incompleteCeramic)
		.loops(1)
		.id('kubejs:ceramic_capacitor_assembly')

	let incompletePower = KJ('incomplete_power_mechanism')
	bot.recipes.createSequencedAssembly([
		KJ('power_mechanism'),
	], KJ('explosive_mechanism'), [
		bot.recipes.createDeploying(incompletePower, [incompletePower, CR('copper_sheet')]),
		bot.recipes.createDeploying(incompletePower, [incompletePower, KJ('electrolytic_capacitor')]),
		bot.recipes.createDeploying(incompletePower, [incompletePower, KJ('ceramic_capacitor')]),
		bot.recipes.createDeploying(incompletePower, [incompletePower, KJ('resistor')]),
		bot.recipes.createDeploying(incompletePower, [incompletePower, KJ('inductor')]),
		bot.recipes.gearboxMechanizing(incompletePower, incompletePower)
	]).transitionalItem(incompletePower)
		.loops(1)
		.id('kubejs:power_mechanism')

	bot.shaped(KJ('soldering_iron'), [
		' PW',
		' IP',
		'I  '
	], { P: KJ('plastic'), I: MC('iron_ingot'), W: CA('copper_wire') })

	bot.shaped(KJ('power_machine'), [
		'SSS',
		'SCS',
		'SSS'
	], { C: KJ('fluix_casing'), S: KJ('power_mechanism') })

	let fluixCasing = KJ('fluix_casing')
	bot.recipes.createSequencedAssembly([
		KJ('power_machine'),
	], fluixCasing, [
		bot.recipes.createDeploying(fluixCasing, [fluixCasing, KJ('power_mechanism')])
	]).transitionalItem(fluixCasing)
		.loops(8)
		.id('kubejs:power_machine_by_deployer')

	let fluixMachine = (id, amount, extra) => {
		bot.remove({ output: id })
		bot.smithing(Item.of(id, amount), KJ('brass_template'), KJ('power_machine'), extra)
		bot.recipes.createMechanicalCrafting(Item.of(id, amount), 'AB', { A: KJ('power_machine'), B: extra })
	}

	fluixMachine(AE2('formation_core'), 4, AE2('logic_processor'))
	fluixMachine(AE2('annihilation_core'), 4, AE2('calculation_processor'))
	fluixMachine(AE2('blank_pattern'), 16, AE2('fluix_crystal'))

	bot.replaceInput({ id: CA('crafting/modular_accumulator') }, CA('capacitor'), KJ('electrolytic_capacitor'))
	bot.replaceInput({ input: CA('capacitor') }, CA('capacitor'), KJ('ceramic_capacitor'))
	bot.replaceInput({}, AD('steel_plate'), AL('steel_sheet'))

	bot.recipes.createMechanicalCrafting(CA('electric_motor'), [
		' BIB ',
		'BSPSB',
		' BSB '
	], { S: CA('copper_spool'), B: CR('brass_sheet'), P: KJ('power_machine'), I: CA('iron_rod') })

	bot.recipes.createMechanicalCrafting(CA('alternator'), [
		' BIB ',
		'BSPSB',
		' BSB '
	], { S: CA('copper_spool'), B: BC('cast_iron_ingot'), P: KJ('power_machine'), I: CA('iron_rod') })

})

ServerEvents.recipes((bot) => {

	let extrude = (output, below, bonks, catalyst) => {
		let recipe = bot.recipes.create_mechanical_extruder
			.extruding(Item.of(output), [BlockPredicate.of(MC('lava')), BlockPredicate.of(below)])
		if (catalyst) {
			recipe.catalyst(catalyst)
		}
		recipe.requiredBonks(bonks)
	}

	extrude(KJ('mica_block'), KJ('molten_desh'), 8)
	extrude(MC('calcite'), MC('water'), 8, 'chipped:polished_calcite')
	extrude(MC('diorite'), MC('water'), 4, MC('polished_diorite'))
	extrude(MC('cobblestone'), MC('water'), 4)

	bot.custom({
		type: 'hephaestus:melting',
		fuel: { id: MC('lava'), amount: 50 },
		ingredient: { item: AD('desh_ingot') },
		result: { id: KJ('molten_desh'), amount: 90 },
		temperature: 425,
		time: 60
	})

})

ServerEvents.recipes((bot) => {

	let steel = AL('steel_sheet')
	let engine = AD('steel_engine')
	let tank = AD('steel_tank')

	bot.recipes.createMechanicalCrafting(AD('engine_frame'), [
		' S ',
		'S S',
		'S S'
	], { S: BC('nethersteel_ingot') })

	let incompleteEngine = KJ('incomplete_steel_engine')
	bot.recipes.createSequencedAssembly([
		CreateItem.of(engine, 1),
		CreateItem.of(KJ('failed_steel_engine'), 199)
	], AD('engine_frame'), [
		bot.recipes.createDeploying(incompleteEngine, [incompleteEngine, KJ('explosive_mechanism')]),
		bot.recipes.createDeploying(incompleteEngine, [incompleteEngine, KJ('pressure_mechanism')]),
		bot.recipes.createDeploying(incompleteEngine, [incompleteEngine, CR('brass_sheet')])
	]).transitionalItem(incompleteEngine)
		.loops(1)
		.id('kubejs:steel_engine')

	bot.custom({
		type: 'createbigcannons:melting',
		heat_requirement: 'heated',
		ingredients: [{ item: KJ('failed_steel_engine') }],
		processing_time: 180,
		results: [
			{ id: BC('molten_nethersteel'), amount: 450 },
			{ id: HP('molten_brass'), amount: 90 }
		]
	})

	bot.shaped(AD('wheel'), [
		'RRR',
		'RSR',
		'RRR'
	], { R: RW('rubber_sheet'), S: steel })

	bot.recipes.createMechanicalCrafting(AD('tier_1_rover'), [
		'WMW',
		'SSS',
		'SSS',
		'WVW'
	], { S: steel, W: AD('wheel'), V: CR('black_valve_handle'), M: engine })

	bot.recipes.createMechanicalCrafting(AD('rocket_fin'), [
		'SS ',
		'SSS',
		'SSS'
	], { S: steel })

	bot.recipes.createMechanicalCrafting(AD('rocket_nose_cone'), [
		' S ',
		'SBS'
	], { S: BC('nethersteel_ingot'), B: AL('steel_block') })

	bot.shapeless(tank, PC('steel_fluid_tank'))

	bot.recipes.createMechanicalCrafting(AD('launch_pad'), [
		'PPP',
		'III'
	], { P: steel, I: MC('iron_block') })

	let suitPattern = [
		' A ',
		'GSG',
		' A '
	]

	bot.recipes.createMechanicalCrafting(AD('space_helmet'), suitPattern, { A: steel, G: CR('brass_sheet'), S: CR('copper_diving_helmet') })
	bot.recipes.createMechanicalCrafting(AD('space_suit'), suitPattern, { A: steel, G: CR('brass_sheet'), S: CR('copper_backtank') })

	bot.shaped(AD('gas_tank'), ['SS', 'SS'], { S: AD('steel_tank') })
	bot.shaped(AD('large_gas_tank'), ['SS', 'SS'], { S: AD('gas_tank') })

	let smithNetherite = (output, base) => {
		bot.smithing(output, KJ('brass_template'), MC('netherite_ingot'), base)
	}

	smithNetherite(AD('netherite_space_helmet'), AD('space_helmet'))
	smithNetherite(AD('netherite_space_suit'), AD('space_suit'))
	smithNetherite(AD('netherite_space_pants'), AD('space_pants'))
	smithNetherite(AD('netherite_space_boots'), AD('space_boots'))

	bot.shaped(AD('steel_factory_block', 2), ['SCS', 'C C', 'SCS'], { C: MC('cobblestone'), S: AL('steel_ingot') })
	bot.shaped(AD('desh_factory_block', 2), ['SCS', 'C C', 'SCS'], { C: MC('cobblestone'), S: AD('desh_ingot') })
	bot.shaped(AD('iron_factory_block', 2), ['SCS', 'C C', 'SCS'], { C: MC('cobblestone'), S: MC('iron_ingot') })

	bot.stonecutting(AD('airlock', 2), AD('steel_factory_block'))
	bot.stonecutting(AD('reinforced_door', 2), AD('steel_factory_block'))
	bot.stonecutting(AD('steel_door', 2), AD('steel_factory_block'))
	bot.stonecutting(AD('steel_trapdoor', 2), AD('steel_factory_block'))

	let factoryBlocks = (item) => {
		let source = AD(`${item}_factory_block`)
		bot.stonecutting(AD(`encased_${item}_block`, 4), source)
		bot.stonecutting(AD(`${item}_plateblock`, 4), source)
		bot.stonecutting(AD(`${item}_panel`, 4), source)
		bot.stonecutting(AD(`${item}_plating`, 4), source)
		bot.stonecutting(AD(`${item}_plating_stairs`, 4), source)
		bot.stonecutting(AD(`${item}_plating_slab`, 4), source)
		bot.stonecutting(AD(`${item}_pillar`, 4), source)
		bot.stonecutting(AD(`glowing_${item}_pillar`, 4), source)
		bot.stonecutting(AD(`${item}_plating_button`, 2), source)
		bot.stonecutting(AD(`${item}_plating_pressure_plate`, 2), source)
		bot.stonecutting(AD(`${item}_sliding_door`, 2), source)
	}

	factoryBlocks('steel')
	factoryBlocks('desh')
	factoryBlocks('iron')

})

ServerEvents.recipes((bot) => {

	bot.custom({
		type: 'hephaestus:casting_table',
		cast: { item: HP('ingot_cast') },
		fluid: { id: PC('plastic'), amount: 90 },
		result: KJ('plastic'),
		cooling_time: 20
	})

})

ServerEvents.recipes((bot) => {

	bot.custom({
		type: 'create:item_application',
		ingredients: [{ tag: 'minecraft:logs' }, { item: MT('lead_plate') }],
		results: [{ id: KJ('fluix_casing') }]
	})

})
