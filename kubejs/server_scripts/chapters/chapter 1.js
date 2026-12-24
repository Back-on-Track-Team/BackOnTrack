let MOD = (domain, id, x) => (x ? `${x}x ` : "") + (id.startsWith('#') ? '#' : "") + domain + ":" + id.replace('#', '')
let AE2 = (id, x) => MOD("ae2", id, x)
let CR = (id, x) => MOD("create", id, x)
let GB = (id, x) => MOD("gearbox", id, x)
let KJ = (id, x) => MOD("kubejs", id, x)
let MC = (id, x) => MOD("minecraft", id, x)
let MT = (id, x) => MOD("ftbmaterials", id, x)
let RW = (id, x) => MOD("rubberworks", id, x)
let SD = (id, x) => MOD("storagedrawers", id, x)
let SND = (id, x) => MOD("sliceanddice", id, x)
let TS = (id, x) => MOD("toms_storage", id, x)
let XT = (id, x) => MOD("create_mechanical_extruder", id, x)

ServerEvents.recipes((bot) => {

	let extrude = (output, catalyst) => {
		bot.recipes.create_mechanical_extruder
			.extruding(Item.of(MC(output)), [BlockPredicate.of(MC('lava')), BlockPredicate.of(MC('water'))])
			.catalyst(MC(catalyst))
			.requiredBonks(4)
	}

	extrude('andesite', 'polished_andesite')
	extrude('granite', 'polished_granite')

	bot.replaceInput({ id: CR('crafting/kinetics/brass_hand') }, '#c:plates/brass', CR('golden_sheet'))

	bot.smithing(TS('crafting_terminal'), KJ('rotation_template'), TS('storage_terminal'), MC('crafting_table'))

	bot.stonecutting(Item.of(GB('core_tube'), 3), CR('metal_girder')).id('gearbox:core_tube_manual')

	bot.recipes.createCutting(CR('shaft', 6), CR('andesite_alloy'))
	bot.recipes.createCutting(Item.of(KJ('rotation_mechanism_base', 1)), Ingredient.of('#minecraft:wooden_slabs'))

	bot.recipes.createMixing(Item.of(CR('andesite_alloy'), 2), [CR('zinc_nugget'), KJ('andesite_blend')])

	bot.recipes.createMilling([CreateItem.of(MC('red_sand'), 0.4), CreateItem.of(KJ('asurine_bits'), 0.6)], MC('granite'))
	bot.recipes.createMilling(Item.of(KJ('andesite_dust')), MC('andesite'))

	bot.recipes.createDeploying(CR('cogwheel', 4), [CR('shaft'), Ingredient.of('#minecraft:planks')])

	bot.recipes.createSplashing([CR('zinc_nugget'), CreateItem.of(CR('zinc_nugget'), 0.5)], KJ('asurine_bits'))
	bot.recipes.createSplashing([CreateItem.of(MC('flint'), 0.25), CreateItem.of(MC('iron_nugget'), 0.45)], MC('gravel'))
	bot.recipes.createSplashing([CreateItem.of(MC('gold_nugget', 2), 0.45)], MC('red_sand'))

	bot.recipes.gearboxPyroprocessing(KJ('andesite_blend'), MC('andesite'))

	let andesiteMachine = (id, amount, extra) => {
		bot.remove({ output: id })
		if (extra) {
			bot.smithing(Item.of(id, amount), KJ('rotation_template'), GB('kinetic_machine'), extra)
			bot.recipes.createMechanicalCrafting(Item.of(id, amount), 'AB', { A: GB('kinetic_machine'), B: extra })
		} else {
			bot.stonecutting(Item.of(id, amount), GB('kinetic_machine'))
		}
	}

	andesiteMachine(XT('mechanical_extruder'), 1, MC('piston'))
	andesiteMachine(AE2('charger'), 1, CR('copper_sheet'))
	andesiteMachine(CR('item_vault'), 3, CR('iron_sheet'))
	andesiteMachine(CR('mechanical_roller'), 1, CR('crushing_wheel'))
	andesiteMachine(CR('contraption_controls'), 1, MC('stone_button'))
	andesiteMachine(TS('storage_terminal'), 1, MC('diamond'))
	andesiteMachine(TS('inventory_connector'), 1, CR('andesite_funnel'))
	andesiteMachine(TS('inventory_cable_connector'), 1, CR('electron_tube'))
	andesiteMachine(GB('brass_press'), 1, CR('brass_block'))
	andesiteMachine(CR('chain_conveyor'), 2, MC('chain'))
	andesiteMachine(CR('andesite_funnel'), 4, RW('rubber_sheet'))
	andesiteMachine(CR('andesite_tunnel'), 4, RW('rubber'))
	andesiteMachine(TS('inventory_cable'), 8, MC('redstone'))
	andesiteMachine(GB('kiln'), 1, MC('blast_furnace'))
	andesiteMachine(CR('portable_storage_interface'), 2)
	andesiteMachine(CR('mechanical_harvester'), 2)
	andesiteMachine(CR('mechanical_plough'), 2)
	andesiteMachine(KJ('pipe_module_utility'), 4)

	let incompleteRotation = KJ('incomplete_rotation_mechanism')
	bot.recipes.createSequencedAssembly([
		KJ('rotation_mechanism'),
	], KJ('rotation_mechanism_base'), [
		bot.recipes.createDeploying(incompleteRotation, [incompleteRotation, CR('cogwheel')]),
		bot.recipes.createDeploying(incompleteRotation, [incompleteRotation, CR('large_cogwheel')]),
		bot.recipes.createDeploying(incompleteRotation, [incompleteRotation, CR('andesite_alloy')]),
		bot.recipes.createPressing(incompleteRotation, incompleteRotation)
	]).transitionalItem(incompleteRotation)
		.loops(1)
		.id('kubejs:rotation_mechanism')

	bot.shapeless(KJ('rotation_mechanism'), [
		KJ('rotation_mechanism_base'), CR('cogwheel'), CR('andesite_alloy'), CR('large_cogwheel')
	]).id('kubejs:rotation_mechanism_manual_only')

	bot.recipes.kubejs.shapeless(KJ('rotation_mechanism_base'), ['#cb_microblock:tools/saw', MC('#logs')])
		.damageIngredient('#cb_microblock:tools/saw')

	bot.shapeless(GB('kinetic_machine'), KJ('andesite_machine'))
	bot.shapeless(RW('sapper'), GB('sapper'))
	bot.shapeless(RW('compressor'), GB('compressor'))

	bot.shaped(Item.of(KJ('rotation_template'), 8), [
		'MGM',
		'MGM',
		'MMM'
	], { M: MC('#logs'), G: CR('andesite_alloy') })

	bot.shaped(CR('brass_hand'), [
		' G ',
		'MMM',
		' M '
	], { M: MT('gold_plate'), G: CR('andesite_alloy') })

	bot.shaped(MT('iron_gear'), [
		' M ',
		'M M',
		' M '
	], { M: MC('iron_ingot') })

	bot.shaped(RW('compressor'), [
		'   ',
		'CBE',
		'GGG'
	], { C: CR('andesite_alloy'), E: CR('fluid_pipe'), B: GB('kinetic_machine'), G: CR('industrial_iron_block') })

	bot.shaped(RW('sapper'), [
		' G ',
		'CBE',
		' S '
	], { C: MT('iron_gear'), S: GB('kinetic_machine'), E: CR('fluid_pipe'), B: CR('cogwheel'), G: CR('andesite_alloy') })

	bot.shaped(GB('core_drill'), [
		' I ',
		'PMP',
		'AAA'
	], { M: GB('kinetic_machine'), A: CR('mechanical_drill'), I: CR('piston_extension_pole'), P: CR('shaft') })

	let kineticMachineRecipe = (output, top, bottom) => {
		bot.shaped(output, [
			' I ',
			'AMA',
			' P '
		], { M: GB('kinetic_machine'), A: CR('andesite_alloy'), I: top, P: bottom })
	}

	kineticMachineRecipe(CR('encased_fan'), CR('shaft'), CR('propeller'))
	kineticMachineRecipe(CR('deployer'), CR('piston_extension_pole'), CR('brass_hand'))
	kineticMachineRecipe(CR('mechanical_press'), CR('piston_extension_pole'), MC('iron_block'))
	kineticMachineRecipe(CR('mechanical_mixer'), CR('cogwheel'), CR('whisk'))
	kineticMachineRecipe(SND('slicer'), CR('cogwheel'), CR('turntable'))
	kineticMachineRecipe(CR('mechanical_drill'), CR('shaft'), MT('iron_gear'))
	kineticMachineRecipe(CR('mechanical_saw'), CR('shaft'), MT('iron_plate'))

	bot.shaped(GB('kinetic_machine'), [
		'SSS',
		'SCS',
		'SSS'
	], { C: CR('andesite_casing'), S: KJ('rotation_mechanism') })

	bot.shaped(Item.of(MC('andesite'), 2), [
		'SA',
		'AS'
	], { A: MC('tuff'), S: MC('cobblestone') })

	bot.shaped(Item.of(KJ('andesite_blend'), 2), [
		'SA',
		'AS'
	], { A: MC('clay_ball'), S: MC('andesite') })

	bot.shaped(Item.of(CR('andesite_alloy'), 2), [
		'SA',
		'AS'
	], { A: KJ('andesite_blend'), S: CR('zinc_nugget') })

})

ServerEvents.recipes((bot) => {

	bot.shapeless(RW('rubber', 3), [MC('slime_ball'), MT('sulfur_gem')])

	let sapTree = (mod, fluid, type) => {
		bot.recipes.rubberworksSapping(fluid, [`${mod}:${type}_log`, `${mod}:${type}_leaves`])
	}

	sapTree('minecraft', Fluid.of(RW('resin'), 20), 'oak')
	sapTree('minecraft', Fluid.of(RW('resin'), 70), 'spruce')
	sapTree('minecraft', Fluid.of(RW('resin'), 30), 'birch')
	sapTree('minecraft', Fluid.of(RW('resin'), 70), 'jungle')
	sapTree('minecraft', Fluid.of(RW('resin'), 40), 'acacia')
	sapTree('minecraft', Fluid.of(RW('resin'), 60), 'dark_oak')

	sapTree('biomesoplenty', Fluid.of(RW('resin'), 50), 'redwood')
	sapTree('biomesoplenty', Fluid.of(RW('resin'), 60), 'fir')
	sapTree('biomesoplenty', Fluid.of(RW('resin'), 50), 'jacaranda')
	sapTree('biomesoplenty', Fluid.of(RW('resin'), 70), 'mahogany')
	sapTree('biomesoplenty', Fluid.of(RW('resin'), 10), 'dead')
	sapTree('biomesoplenty', Fluid.of(MC('lava'), 15), 'hellbark')
	sapTree('biomesoplenty', Fluid.of(MC('water'), 100), 'willow')
	//sap_tree('biomesoplenty', Fluid.of(KJ('dirt_water'), 100), "palm")
	//sap_tree('biomesoplenty', Fluid.of(('create_enchantment_industry:ink'), 50), "umbran")
	sapTree('biomesoplenty', Fluid.of('create_enchantment_industry:experience', 1), 'magic')

	let drawerTypes = ['oak', 'spruce', 'birch', 'jungle', 'acacia', 'dark_oak', 'crimson', 'warped']
	let drawerSizes = ['1', '2', '4']

	bot.replaceInput({ id: SD('compacting_drawers_3') }, MC('iron_ingot'), CR('zinc_ingot'))

	drawerTypes.forEach(type => {
		let trim = SD(`${type}_trim`)
		let plank = MC(`${type}_planks`)

		bot.remove({ id: trim })
		bot.shaped(Item.of(trim, 4), [
			'SSS',
			'PMP',
			'SSS'
		], {
			P: CR('zinc_ingot'),
			M: '#c:chests/wooden',
			S: plank
		})

		bot.stonecutting(SD('upgrade_template'), trim)

		drawerSizes.forEach(size => {
			let full = SD(`${type}_full_drawers_${size}`)
			let half = SD(`${type}_half_drawers_${size}`)

			bot.remove({ id: full })
			bot.remove({ id: half })
			bot.stonecutting(full, trim)
			bot.stonecutting(Item.of(half, 2), trim)
		})
	})

})

ServerEvents.recipes((bot) => {

	let AP = (id, x) => MOD("architects_palette", id, x)
	let FD = (id, x) => MOD("farmersdelight", id, x)

	bot.remove({ output: CR('andesite_casing') })
	bot.custom({
		type: 'create:item_application',
		ingredients: [{ tag: 'minecraft:logs' }, { item: CR('andesite_alloy') }],
		results: [{ id: CR('andesite_casing') }]
	})

	bot.shapeless(CR('sail_frame'), [CR('white_sail')])
	bot.shapeless(CR('white_sail'), [CR('sail_frame')])
	bot.shaped(CR('white_sail', 2), [
		'SSS',
		'NAN',
		'SSS'
	], { A: MC('white_wool'), N: CR('zinc_nugget'), S: MC('stick') })

	bot.shaped(CR('belt_connector', 3), [
		'SSS',
		'SSS'
	], { S: RW('rubber_sheet') })

	bot.recipes.createMilling(MT('sulfur_dust'), MT('sulfur_gem')).processingTime(500)
	bot.recipes.createMilling(MT('niter_dust'), MT('niter_gem')).processingTime(500)
	bot.recipes.createMixing(MC('gunpowder', 6), [MC('charcoal', 2), MT('sulfur_dust'), MT('niter_dust', 3)]).processingTime(1)
	bot.recipes.createSplashing([CreateItem.of(MC('clay_ball'), 0.65)], MC('sand'))
	bot.recipes.createMilling(KJ('zinc_dust'), CR('zinc_ingot'))

	let knife = (id, material) => {
		bot.shaped(FD(id), ['S ', ' M'], { M: material, S: '#c:rods/wooden' })
	}

	knife('flint_knife', MC('flint'))
	knife('iron_knife', MC('iron_ingot'))
	knife('golden_knife', MC('gold_ingot'))
	knife('diamond_knife', MC('diamond'))

	bot.shaped('decorative_blocks:lattice', [
		'SS',
		'SS'
	], { S: '#c:rods/wooden' })

	bot.shaped('trashcans:item_trash_can', [
		'SSS',
		'AEA',
		'AAA'
	], { S: CR('iron_sheet'), A: CR('andesite_alloy'), E: MC('ender_pearl') })

	bot.replaceInput({ id: CR('crafting/kinetics/rope_pulley') }, '#minecraft:wool', '#supplementaries:ropes')
	bot.replaceInput({ output: CR('adjustable_chain_gearshift') }, CR('electron_tube'), MC('redstone'))

	bot.shaped(AP('plating_block', 8), [
		'SSS',
		'SCS',
		'SSS'
	], { C: CR('iron_sheet'), S: MC('stone') })

	bot.stonecutting(AP('charcoal_block'), MC('charcoal'))
	bot.stonecutting('2x biomesoplenty:rose_quartz_block', CR('rose_quartz'))

	bot.recipes.createCutting(AP('stripped_twisted_log'), AP('twisted_log')).processingTime(50)
	bot.recipes.createCutting(AP('twisted_planks', 6), AP('stripped_twisted_log')).processingTime(50)
	bot.recipes.createCutting(AP('twisted_slab', 2), AP('twisted_planks')).processingTime(50)

	let sands = ['black_sand', 'white_sand', 'orange_sand']
	sands.forEach(sand => {
		bot.recipes.createSplashing([CreateItem.of(MC('clay_ball'), 0.25)], `biomesoplenty:${sand}`)
	})

})
