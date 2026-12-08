let MOD = (domain, id, x) => (x ? `${x}x ` : "") + (id.startsWith('#') ? '#' : "") + domain + ":" + id.replace('#', '')
let CA = (id, x) => MOD("createaddition", id, x)
let HP = (id, x) => MOD("hephaestus", id, x)
let KJ = (id, x) => MOD("kubejs", id, x)
let MC = (id, x) => MOD("minecraft", id, x)
let MT = (id, x) => MOD("ftbmaterials", id, x)

ServerEvents.recipes((bot) => {

	bot.recipes.createMilling(MT('iron_dust'), MC('iron_ingot'))
	bot.recipes.createCrushing(MT('iron_dust'), MC('iron_ingot'))

	bot.recipes.createPressing([MT('invar_plate')], MT('invar_ingot'))

	bot.recipes.createCompacting(KJ('invar_compound', 2), [MT('nickel_ingot'), MC('iron_ingot')]).heated()
	bot.recipes.gearboxPyroprocessing(MT('invar_ingot'), KJ('invar_compound'))

	let incompleteHighPower = KJ('incomplete_high_power_mechanism')
	bot.recipes.createSequencedAssembly([
		KJ('high_power_mechanism'),
	], KJ('power_mechanism'), [
		bot.recipes.createDeploying(incompleteHighPower, [incompleteHighPower, KJ('faraday_cage')]),
		bot.recipes.createDeploying(incompleteHighPower, [incompleteHighPower, KJ('golden_tube')]),
		bot.recipes.createDeploying(incompleteHighPower, [incompleteHighPower, KJ('high_power_coil')]),
		bot.recipes.createDeploying(incompleteHighPower, [incompleteHighPower, KJ('smoke_mote')]),
		bot.recipes.gearboxMechanizing(incompleteHighPower, incompleteHighPower)
	]).transitionalItem(incompleteHighPower)
		.loops(1)
		.id('kubejs:high_power_mechanism')

	bot.recipes.createDeploying(KJ('high_power_coil'), [KJ('inductor'), KJ('invar_core')])

	bot.shaped(KJ('invar_machine'), [
		'SSS',
		'SCS',
		'SSS'
	], { C: KJ('invar_casing'), S: KJ('high_power_mechanism') })

	let invarCasing = KJ('invar_casing')
	bot.recipes.createSequencedAssembly([
		KJ('invar_machine'),
	], invarCasing, [
		bot.recipes.createDeploying(invarCasing, [invarCasing, KJ('high_power_mechanism')])
	]).transitionalItem(invarCasing)
		.loops(8)
		.id('kubejs:invar_machine_by_deployer')

	bot.remove({ output: KJ('invar_casing') })
	bot.custom({
		type: 'create:item_application',
		ingredients: [{ tag: 'minecraft:logs' }, { item: MT('invar_plate') }],
		results: [{ id: KJ('invar_casing') }]
	})

	bot.stonecutting(KJ('pipe_module_tier_3', 4), KJ('invar_machine'))

	bot.custom({
		type: 'hephaestus:casting_table',
		cast: { item: HP('ingot_cast') },
		fluid: { id: HP('molten_nickel'), amount: 90 },
		result: KJ('nickel_compound'),
		cooling_time: 150
	})

	bot.custom({
		type: 'createaddition:charging',
		energy: 15000,
		ingredients: [{ item: MT('invar_ingot') }],
		max_charge_rate: 360,
		results: [{ id: KJ('invar_core'), count: 1 }]
	})

	bot.custom({
		type: 'createaddition:rolling',
		ingredients: [{ item: MT('invar_plate') }],
		results: [{ id: KJ('faraday_cage'), count: 1 }]
	})

})

ServerEvents.recipes((bot) => {

	let PC = (id, x) => MOD("petrochem", id, x)

	bot.recipes.createMixing(Item.of(KJ('smoke_mote'), 2), [KJ('mica_sheet'), Fluid.of(PC('plastic'), 125)])
	bot.recipes.createMixing([Fluid.of(PC('plastic'), 100), AD('desh_ingot')], [AD('desh_ingot'), Fluid.of(PC('heavy_oil_residue'), 100)]).heated()

})
