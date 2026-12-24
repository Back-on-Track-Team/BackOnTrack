let MOD = (domain, id, x) => (x ? `${x}x ` : "") + (id.startsWith('#') ? '#' : "") + domain + ":" + id.replace('#', '')
let AE2 = (id, x) => MOD("ae2", id, x)
let BC = (id, x) => MOD("createbigcannons", id, x)
let ED = (id, x) => MOD("endersdelight", id, x)
let HP = (id, x) => MOD("hephaestus", id, x)
let KJ = (id, x) => MOD("kubejs", id, x)
let MC = (id, x) => MOD("minecraft", id, x)
let WT = (id, x) => MOD("waystones", id, x)

ServerEvents.recipes((bot) => {

	bot.shaped(KJ('enderium_machine'), [
		'SSS',
		'SCS',
		'SSS'
	], { C: KJ('enderium_casing'), S: KJ('ender_mechanism') })

	let enderiumCasing = KJ('enderium_casing')
	bot.recipes.createSequencedAssembly([
		KJ('enderium_machine'),
	], enderiumCasing, [
		bot.recipes.createDeploying(enderiumCasing, [enderiumCasing, KJ('ender_mechanism')])
	]).transitionalItem(enderiumCasing)
		.loops(8)
		.id('kubejs:enderium_machine_by_deployer')

	bot.recipes.createMixing([Fluid.of(KJ('endstone_fluid'), 25), Fluid.of(HP('molten_enderium'), 270)], [Fluid.of(HP('molten_enderium'), 270), MC('cobblestone')]).heated()

	bot.recipes.gearboxMechanizing(KJ('coal_ring'), BC('cast_iron_ingot'))

	bot.stonecutting(KJ('pipe_module_tier_2', 4), KJ('enderium_machine'))

	bot.shaped(WT('warp_dust'), [
		'SCP'
	], { C: MC('purple_dye'), P: KJ('ender_mechanism'), S: MC('ender_pearl') })

	bot.shaped(WT('warp_stone'), [
		'PSP',
		'SCS',
		'PSP'
	], { C: KJ('ender_mechanism'), P: MC('purple_dye'), S: MC('ender_pearl') })

})

ServerEvents.recipes((bot) => {

	bot.custom({
		type: 'farmersdelight:cutting',
		ingredients: [{ item: MC('ender_pearl') }],
		tool: [
			{ type: 'farmersdelight:item_ability', action: 'knife_dig' },
			{ tag: 'c:tools/knife' }
		],
		result: [{ item: { id: ED('ender_shard'), count: 2 } }]
	})

	bot.recipes.createMilling([AE2('ender_dust', 4)], ED('ender_shard')).processingTime(600)
	bot.recipes.createCrushing([AE2('ender_dust', 6)], ED('ender_shard')).processingTime(400)

})

ServerEvents.recipes((bot) => {

	bot.recipes.gearboxPyroprocessing(KJ('enderium_ingot'), AE2('ender_dust'))
	bot.recipes.gearboxTransmuting(KJ('enderium_ingot'), MC('diamond'), 0x13fe8e, 40)
	bot.recipes.gearboxMechanizing(KJ('enderium_gear'), KJ('enderium_ingot'))
	bot.recipes.createPressing([KJ('enderium_plate')], KJ('enderium_ingot'))

	bot.custom({
		type: 'createbigcannons:melting',
		heat_requirement: 'heated',
		ingredients: [{ item: KJ('enderium_ingot') }],
		processing_time: 180,
		results: [{ id: HP('molten_enderium'), amount: 90 }]
	})

	bot.custom({
		type: 'create:item_application',
		ingredients: [{ tag: 'minecraft:logs' }, { item: KJ('enderium_plate') }],
		results: [{ id: KJ('enderium_casing') }]
	})

	let incompleteEnder = KJ('incomplete_ender_mechanism')
	bot.recipes.createSequencedAssembly([
		KJ('ender_mechanism'),
	], KJ('explosive_mechanism'), [
		bot.recipes.createDeploying(incompleteEnder, [incompleteEnder, KJ('coal_ring')]),
		bot.recipes.createDeploying(incompleteEnder, [incompleteEnder, KJ('enderium_gear')]),
		bot.recipes.createDeploying(incompleteEnder, [incompleteEnder, KJ('enderium_gear')]),
		bot.recipes.createFilling(incompleteEnder, [incompleteEnder, Fluid.of(KJ('endstone_fluid'), 50)]),
		bot.recipes.gearboxMechanizing(incompleteEnder, incompleteEnder)
	]).transitionalItem(incompleteEnder)
		.loops(1)
		.id('kubejs:ender_mechanism')

})
