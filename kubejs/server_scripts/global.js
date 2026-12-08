let MOD = (domain, id, x) => (x ? `${x}x ` : "") + (id.startsWith('#') ? '#' : "") + domain + ":" + id.replace('#', '')
let AL = (id, x) => MOD("alloyed", id, x)
let CA = (id, x) => MOD("createaddition", id, x)
let CR = (id, x) => MOD("create", id, x)
let FD = (id, x) => MOD("farmersdelight", id, x)
let HP = (id, x) => MOD("hephaestus", id, x)
let KJ = (id, x) => MOD("kubejs", id, x)
let MC = (id, x) => MOD("minecraft", id, x)
let MLT = (id, x) => MOD("morelights", id, x)

ServerEvents.recipes((bot) => {

	let casing = (output, applied) => {
		bot.remove({ output: output })
		bot.custom({
			type: 'create:item_application',
			ingredients: [{ tag: 'minecraft:logs' }, { item: applied }],
			results: [{ id: output }]
		})
	}

	casing(CR('shadow_steel_casing'), CR('shadow_steel'))
	casing(CR('refined_radiance_casing'), CR('refined_radiance'))

	bot.shaped(MC('copper_block'), ['C'], { C: MC('cut_copper') })

	bot.recipes.createCrushing(MC('redstone', 5), CR('polished_rose_quartz'))
	bot.recipes.createFilling(MC('grass_block'), [MC('coarse_dirt'), Fluid.of(MC('water'), 20)])
	bot.recipes.createMixing([MC('dirt', 12)], [Fluid.of(MC('water'), 1000), MC('sand', 4), MC('clay_ball', 4), MC('gravel', 4)])

	bot.recipes.createMixing(Fluid.of(HP('molten_brass'), 20), [Fluid.of(HP('molten_zinc'), 10), Fluid.of(HP('molten_copper'), 10)])
	bot.recipes.createCompacting(CR('brass_ingot'), Fluid.of(HP('molten_brass'), 90))
	bot.recipes.createCompacting(MC('dripstone_block'), MC('clay'))

	bot.custom({
		type: 'hephaestus:casting_table',
		cast: { item: HP('ingot_cast') },
		fluid: { id: HP('molten_brass'), amount: 90 },
		result: CR('brass_ingot'),
		cooling_time: 60
	})

	bot.recipes.gearboxPyroprocessing(CR('limestone'), MC('cobblestone'))
	bot.recipes.gearboxPyroprocessing(FD('fried_egg'), Ingredient.of('#c:eggs'))
	bot.recipes.gearboxPyroprocessing(MC('brick'), MC('clay_ball'))

	bot.recipes.gearboxPyroprocessing(Item.of(HP('cobalt_nugget'), 3), HP('raw_cobalt'))
	bot.recipes.gearboxPyroprocessing(HP('cobalt_ingot'), KJ('cobalt_dust'))
	bot.recipes.createMilling([KJ('cobalt_dust'), CreateItem.of(KJ('cobalt_dust'), 0.2)], HP('raw_cobalt'))

	let light = (id) => {
		bot.stonecutting(Item.of(id, 1), CA('small_light_connector'))
		bot.shaped(CA('small_light_connector'), ['C'], { C: id })
	}

	light(MLT('small_light_with_reflector'))
	light(MLT('small_cage_light'))
	light(MLT('small_tube_light'))
	light(MLT('skinny_tube_light'))
	light(MLT('pyle_headlight'))
	light(MLT('small_armored_light'))
	light(MLT('small_green_sconce'))
	light(MLT('small_edison_bulb'))

})

ServerEvents.recipes((bot) => {

	bot.replaceInput({}, '#c:plates/iron', CR('iron_sheet'))
	bot.replaceInput({}, '#c:plates/gold', CR('golden_sheet'))
	bot.replaceInput({}, '#c:plates/copper', CR('copper_sheet'))
	bot.replaceInput({}, '#c:plates/zinc', 'createdeco:zinc_sheet')
	bot.replaceInput({}, '#c:plates/bronze', AL('bronze_sheet'))
	bot.replaceInput({}, '#c:ingots/bronze', AL('bronze_ingot'))

	bot.replaceInput({}, '#c:ingots/copper', MC('copper_ingot'))
	bot.replaceOutput({}, '#c:ingots/copper', MC('copper_ingot'))
	bot.replaceInput({}, '#c:nuggets/copper', CR('copper_nugget'))
	bot.replaceOutput({}, '#c:nuggets/copper', CR('copper_nugget'))
	bot.replaceInput({}, '#c:storage_blocks/copper', MC('copper_block'))
	bot.replaceOutput({}, '#c:storage_blocks/copper', MC('copper_block'))

	bot.replaceInput({ type: 'minecraft:crafting_shaped' }, '#c:ingots/tin', CR('zinc_ingot'))

})

ServerEvents.recipes((bot) => {

	const types = ['railway', 'copper', 'andesite', 'brass', 'weathered_iron', 'refined_radiance', 'shadow_steel', 'industrial_iron']
	const typeBlocks = { weathered_iron: CR('weathered_iron_block'), industrial_iron: CR('industrial_iron_block') }
	const machines = [
		['encased_chain_drive', 'encased_chain_drive'],
		['adjustable_chain_gearshift', 'adjustable_chain_gearshift'],
		['chain_conveyor', 'chain_conveyor'],
		['gearbox', 'gearbox'],
		['vertical_gearbox', 'vertical_gearbox'],
		['cogwheel', 'cogwheel'],
		['mixer', 'mechanical_mixer'],
		['press', 'mechanical_press'],
		['depot', 'depot'],
		['gearshift', 'gearshift'],
		['clutch', 'clutch'],
		['deployer', 'deployer'],
		['portable_storage_interface', 'portable_storage_interface'],
		['encased_fan', 'encased_fan'],
		['mechanical_harvester', 'mechanical_harvester'],
		['mechanical_saw', 'mechanical_saw'],
		['mechanical_drill', 'mechanical_drill'],
		['mechanical_plough', 'mechanical_plough'],
		['mechanical_roller', 'mechanical_roller']
	]

	types.forEach(type => {
		bot.remove({ output: `createcasing:vertical_${type}_gearbox` })
		machines.forEach(machine => {
			let output = `createcasing:${type}_${machine[0]}`
			if (!Item.exists(output)) {
				return
			}
			bot.remove({ output: output })
			bot.shaped(output, ['BS'], {
				B: CR(machine[1]),
				S: typeBlocks[type] || CR(`${type}_casing`)
			}).id(`kubejs:createcasing_swap/${type}/${machine[0]}`)
		})
	})

})

ServerEvents.tags('block', (event) => {

	event.add('create:wrench_pickup', 'kubejs:zinc_casing')
	event.add('create:wrench_pickup', 'kubejs:enderium_casing')
	event.add('create:wrench_pickup', 'kubejs:invar_casing')
	event.add('create:wrench_pickup', 'kubejs:fluix_casing')
	event.add('create:wrench_pickup', '@kubejs')
	event.add('create:wrench_pickup', '@chipped')
	event.add('create:wrench_pickup', '@createdeco')
	event.add('create:wrench_pickup', '@gearbox')

})

ServerEvents.tags('item', (event) => {

	event.get('create:upright_on_belt')
		.add('ae2:red_paint_ball')
		.add('ae2:yellow_paint_ball')
		.add('ae2:green_paint_ball')
		.add('ae2:blue_paint_ball')
		.add('ae2:magenta_paint_ball')
		.add('ae2:black_paint_ball')

})
