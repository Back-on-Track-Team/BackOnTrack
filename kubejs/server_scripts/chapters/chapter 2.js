let MOD = (domain, id, x) => (x ? `${x}x ` : "") + (id.startsWith('#') ? '#' : "") + domain + ":" + id.replace('#', '')
let AE2 = (id, x) => MOD("ae2", id, x)
let AL = (id, x) => MOD("alloyed", id, x)
let CC = (id, x) => MOD("create_connected", id, x)
let CR = (id, x) => MOD("create", id, x)
let HP = (id, x) => MOD("hephaestus", id, x)
let KJ = (id, x) => MOD("kubejs", id, x)
let MC = (id, x) => MOD("minecraft", id, x)
let PC = (id, x) => MOD("petrochem", id, x)
let PP = (id, x) => MOD("prettypipes", id, x)
let RW = (id, x) => MOD("rubberworks", id, x)
let SB = (id, x) => MOD("sophisticatedbackpacks", id, x)
let SP = (id, x) => MOD("supplementaries", id, x)
let SS = (id, x) => MOD("sophisticatedstorage", id, x)
let TE = (id, x) => MOD("thermal", id, x)
let TM = (id, x) => MOD("torchmaster", id, x)

ServerEvents.recipes((bot) => {

	bot.recipes.createCompacting(KJ('rose_quartz_seed'), Fluid.of(HP('molten_redstone'), 500))

	bot.recipes.createDeploying(CR('electron_tube'), [KJ('empty_tube'), CR('polished_rose_quartz')])

	bot.recipes.gearboxPyroprocessing(SP('ash'), Ingredient.of('#minecraft:logs'))
	bot.recipes.gearboxPyroprocessing(HP('coin_cast'), MC('gold_ingot'))
	bot.recipes.gearboxPyroprocessing(MC('glass'), MC('red_sand'))

	bot.recipes.createFilling(KJ('golden_tube'), [KJ('empty_tube'), Fluid.of(HP('molten_gold'), 20)])
	bot.recipes.createFilling(KJ('empty_tube'), [MC('glass'), Fluid.of(HP('molten_iron'), 20)])

	bot.recipes.createMilling([KJ('diorite_dust')], MC('diorite')).processingTime(75)
	bot.recipes.createMilling([KJ('impure_sky_chunks')], AE2('sky_stone_block')).processingTime(75)
	bot.recipes.createMilling([AE2('sky_dust')], KJ('pure_sky_chunks')).processingTime(75)

	bot.recipes.createMixing(Fluid.of(HP('molten_obsidian'), 500), [AE2('sky_dust'), AE2('sky_dust'), Fluid.of(MC('water'), 500)])
	bot.recipes.createMixing([AE2('certus_quartz_crystal'), Fluid.of(HP('molten_redstone'), 250)], [AE2('charged_certus_quartz_crystal'), Fluid.of(HP('molten_obsidian'), 250)])
	bot.recipes.createMixing([KJ('pure_sky_chunks')], [KJ('cut_sky_chunks'), Fluid.of(MC('water'), 250), KJ('diorite_dust')])
	bot.recipes.createMixing(Fluid.of(KJ('ash_water'), 500), [Item.of(SP('ash'), 1), Fluid.of(MC('water'), 500)])
	bot.recipes.createMixing([KJ('clean_sky_chunks'), Fluid.of(KJ('dirt_water'), 50)], [KJ('impure_sky_chunks'), Fluid.of(KJ('ash_water'), 250)])

	bot.custom({
		type: 'hephaestus:casting_table',
		cast: { item: HP('coin_cast') },
		fluid: { id: HP('molten_gold'), amount: 20 },
		result: KJ('gold_ring'),
		cooling_time: 60
	})

	bot.custom({
		type: 'farmersdelight:cutting',
		ingredients: [{ item: KJ('clean_sky_chunks') }],
		tool: [
			{ type: 'farmersdelight:item_ability', action: 'knife_dig' },
			{ tag: 'c:tools/knife' }
		],
		result: [{ item: { id: KJ('cut_sky_chunks'), count: 1 } }]
	})

	let incompletePrecision = CR('incomplete_precision_mechanism')
	bot.recipes.createSequencedAssembly([
		CR('precision_mechanism'),
	], KJ('rotation_mechanism'), [
		bot.recipes.createDeploying(incompletePrecision, [incompletePrecision, KJ('gold_ring')]),
		bot.recipes.createDeploying(incompletePrecision, [incompletePrecision, CR('electron_tube')]),
		bot.recipes.createDeploying(incompletePrecision, [incompletePrecision, CR('electron_tube')]),
		bot.recipes.createDeploying(incompletePrecision, [incompletePrecision, KJ('golden_tube')]),
		bot.recipes.gearboxMechanizing(incompletePrecision, incompletePrecision)
	]).transitionalItem(incompletePrecision)
		.loops(1)
		.id('kubejs:precision_mechanism')

	let grow = (from, via, to) => {
		bot.recipes.createSequencedAssembly([to], from, [
			bot.recipes.createFilling(via, [via, Fluid.of(MC('water'), 500)]),
		]).transitionalItem(via)
			.loops(3)
			.id('kubejs:grow_' + to.split(':')[1])
	}

	grow(KJ('rose_quartz_seed'), KJ('growing_rose_seed'), KJ('tiny_rose_crystal'))
	grow(KJ('tiny_rose_crystal'), KJ('growing_tiny_rose_crystal'), KJ('small_rose_crystal'))
	grow(KJ('small_rose_crystal'), KJ('growing_small_rose_crystal'), CR('polished_rose_quartz'))

	let brassCasing = CR('brass_casing')
	bot.recipes.createSequencedAssembly([
		KJ('brass_machine'),
	], brassCasing, [
		bot.recipes.createDeploying(brassCasing, [brassCasing, CR('precision_mechanism')])
	]).transitionalItem(brassCasing)
		.loops(8)
		.id('kubejs:brass_machine_by_deployer')

	let brassMachine = (id, amount, extra) => {
		bot.remove({ output: id })
		if (extra) {
			bot.smithing(Item.of(id, amount), KJ('brass_template'), KJ('brass_machine'), extra)
			bot.recipes.createMechanicalCrafting(Item.of(id, amount), 'AB', { A: KJ('brass_machine'), B: extra })
		} else {
			bot.stonecutting(Item.of(id, amount), KJ('brass_machine'))
		}
	}

	brassMachine(CR('sequenced_gearshift'), 2, CR('gearshift'))
	brassMachine(CR('rotation_speed_controller'), 1, CR('large_cogwheel'))
	brassMachine(CR('stockpile_switch'), 2, MC('chest'))
	brassMachine(CR('content_observer'), 2, MC('observer'))
	// brassMachine(TE('machine_press'), 1, MC('dropper'))
	brassMachine(AE2('crystal_resonance_generator'), 1, MC('redstone'))
	brassMachine(TM('feral_flare_lantern'), 1, MC('glowstone_dust'))
	brassMachine(PP('pressurizer'), 1, CR('propeller'))
	brassMachine(CR('brass_funnel'), 4, RW('rubber_sheet'))
	brassMachine(CR('brass_tunnel'), 4, MC('dried_kelp'))
	brassMachine(CR('elevator_pulley'), 1, CR('rope_pulley'))
	brassMachine(AE2('growth_accelerator'), 1, KJ('candy_mechanism'))
	brassMachine(SS('advanced_magnet_upgrade'), 1)
	brassMachine(SB('advanced_magnet_upgrade'), 1)
	brassMachine(SS('hopper_upgrade'), 1)
	brassMachine(SS('advanced_hopper_upgrade'), 1)
	brassMachine(KJ('pipe_module_tier_1'), 4)

	bot.smithing(PP('item_terminal'), KJ('brass_template'), 'toms_storage:storage_terminal', KJ('brass_machine'))
	bot.smithing(PC('steel_fluid_tank'), KJ('brass_template'), CR('fluid_tank'), AL('steel_sheet'))

	bot.shapeless(CR('fluid_tank'), [CC('fluid_vessel')])
	bot.shapeless(CR('item_vault'), [CC('item_silo')])

	bot.shaped(KJ('brass_machine'), [
		'SSS',
		'SCS',
		'SSS'
	], { C: CR('brass_casing'), S: CR('precision_mechanism') })

	bot.shaped(CR('mechanical_crafter', 3), [
		' R ',
		'HTH',
		' M '
	], { M: KJ('brass_machine'), H: CR('brass_sheet'), R: CR('cogwheel'), T: MC('crafting_table') })

	bot.shaped(CR('mechanical_arm'), [
		'HHT',
		'H  ',
		'HMR'
	], { M: KJ('brass_machine'), H: CR('brass_sheet'), R: CR('cogwheel'), T: CR('brass_hand') })

})

ServerEvents.recipes((bot) => {

	let AD = (id, x) => MOD("ad_astra", id, x)
	let MT = (id, x) => MOD("ftbmaterials", id, x)
	let PZ = (id, x) => MOD("pipez", id, x)

	bot.remove({ output: CR('brass_casing') })
	bot.custom({
		type: 'create:item_application',
		ingredients: [{ tag: 'minecraft:logs' }, { item: CR('brass_sheet') }],
		results: [{ id: CR('brass_casing') }]
	})

	bot.recipes.createDeploying(KJ('diamond_tube'), [KJ('empty_tube'), MC('diamond')])

	bot.recipes.createMixing(Fluid.of(HP('molten_constantan'), 4), [Fluid.of(HP('molten_copper'), 4), Fluid.of(HP('molten_nickel'), 4)]).processingTime(1)

	bot.recipes.createHaunting(MC('chainmail_helmet'), MC('iron_helmet'))
	bot.recipes.createHaunting(MC('chainmail_chestplate'), MC('iron_chestplate'))
	bot.recipes.createHaunting(MC('chainmail_leggings'), MC('iron_leggings'))
	bot.recipes.createHaunting(MC('chainmail_boots'), MC('iron_boots'))

	bot.shaped(KJ('brass_template', 8), [
		'MLM',
		'MLM',
		'MMM'
	], { M: CR('brass_ingot'), L: '#minecraft:planks' })

	bot.shaped(PP('pipe', 8), [
		'PMP'
	], { P: CR('brass_sheet'), M: CR('brass_ingot') })

	bot.shaped(PZ('energy_pipe', 8), [
		'PMP'
	], { P: MT('invar_ingot'), M: MC('redstone') })

	bot.shaped(PZ('fluid_pipe', 2), [
		'MPM'
	], { P: AD('desh_nugget'), M: CR('fluid_pipe') })

	let pipeModule = (type, result) => {
		bot.remove({ output: PP(result) })
		bot.stonecutting(PP(result), KJ('pipe_module_' + type))
	}

	pipeModule('utility', 'filter_increase_modifier')
	pipeModule('utility', 'tag_filter_modifier')
	pipeModule('utility', 'mod_filter_modifier')
	pipeModule('utility', 'nbt_filter_modifier')
	pipeModule('utility', 'damage_filter_modifier')
	pipeModule('utility', 'round_robin_sorting_modifier')
	pipeModule('utility', 'random_sorting_modifier')
	pipeModule('utility', 'redstone_module')
	pipeModule('utility', 'stack_size_module')
	pipeModule('utility', 'low_high_priority_module')
	pipeModule('utility', 'medium_high_priority_module')
	pipeModule('utility', 'high_high_priority_module')
	pipeModule('utility', 'low_low_priority_module')
	pipeModule('utility', 'medium_low_priority_module')
	pipeModule('utility', 'high_low_priority_module')

	let tiers = ['low', 'medium', 'high']
	tiers.forEach((tierName, index) => {
		let tier = 'tier_' + (index + 1)
		pipeModule(tier, tierName + '_extraction_module')
		pipeModule(tier, tierName + '_retrieval_module')
		pipeModule(tier, tierName + '_speed_module')
		pipeModule(tier, tierName + '_filter_module')
		pipeModule(tier, tierName + '_crafting_module')
	})

})

ServerEvents.recipes((bot) => {

	bot.custom({
		type: 'ae2:charger',
		ingredient: { item: AE2('certus_quartz_crystal') },
		result: { id: AE2('charged_certus_quartz_crystal'), count: 1 }
	})

})
