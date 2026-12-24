RecipeViewerEvents.removeEntries('item', event => {

	let colors = ['white', 'orange', 'magenta', 'light_blue', 'lime', 'pink', 'purple', 'light_gray', 'gray', 'cyan', 'brown', 'green', 'blue', 'red', 'black', 'yellow']
	let woods = ['oak', 'spruce', 'birch', 'jungle', 'acacia', 'dark_oak', 'crimson', 'warped', 'mangrove', 'cherry', 'bamboo']

	let ids = []
	let hide = (mod, names) => names.forEach(name => ids.push(`${mod}:${name}`))

	let steel = ['steel_ingot', 'steel_nugget', 'steel_block']
	hide('ad_astra', steel)
	hide('hephaestus', steel)

	let metals = ['tin', 'silver']
	metals.forEach(metal => {
		hide('ftbmaterials', [`${metal}_stone_ore`, `${metal}_deepslate_ore`, `${metal}_nether_ore`, `${metal}_end_ore`, `${metal}_raw_ore`, `${metal}_raw_block`])
		hide('create', [`crushed_raw_${metal}`])
	})
	hide('ftbmaterials', ['cinnabar_dust', 'tin_plate', 'tin_gear', 'tin_dust', 'bronze_gear', 'bronze_dust', 'electrum_gear', 'electrum_dust', 'netherite_plate'])

	let casings = ['railway', 'copper', 'andesite', 'brass', 'industrial_iron', 'weathered_iron', 'refined_radiance', 'shadow_steel']
	casings.forEach(casing => hide('createcasing', [`${casing}_configurable_gearbox`]))

	hide('createcasing', [
		'vertical_creative_gearbox', 'creative_encased_chain_drive', 'creative_adjustable_chain_gearshift',
		'creative_casing', 'creative_gearbox', 'creative_cogwheel', 'creative_configurable_gearbox',
		'creative_mixer', 'creative_press', 'creative_depot', 'creative_chain_conveyor', 'creative_gearshift',
		'creative_clutch', 'creative_deployer', 'creative_portable_storage_interface', 'creative_encased_fan',
		'creative_mechanical_harvester', 'creative_mechanical_saw', 'creative_mechanical_drill',
		'creative_mechanical_plough', 'creative_mechanical_roller', 'creative_slicer', 'creative_automatic_clutch'
	])

	woods.forEach(wood => hide('createcasing', [`${wood}_shaft`, `${wood}_cogwheel`, `${wood}_large_cogwheel`]))

	colors.forEach(color => hide('ad_astra', [`small_${color}_industrial_lamp`, `${color}_industrial_lamp`, `${color}_flag`]))

	let planets = ['ostrum', 'calorite', 'etrium']
	planets.forEach(metal => hide('ad_astra', [
		`encased_${metal}_block`, `${metal}_plateblock`, `${metal}_panel`, `${metal}_plating`,
		`${metal}_plating_stairs`, `${metal}_plating_slab`, `${metal}_pillar`, `glowing_${metal}_pillar`,
		`${metal}_plating_button`, `${metal}_plating_pressure_plate`, `${metal}_sliding_door`,
		`${metal}_factory_block`, `${metal}_block`, `raw_${metal}_block`
	]))
	hide('ad_astra', ['iron_plate', 'water_pump', 'compressor', 'coal_generator', 'nasa_workbench', 'fuel_refinery', 'oxygen_gear'])

	hide('ae2', ['facade', 'inscriber', 'vibration_chamber'])

	hide('createdeco', [
		'andesite_door', 'brass_door', 'locked_andesite_door', 'locked_copper_door', 'locked_brass_door',
		'zinc_coin', 'copper_coin', 'brass_coin', 'industrial_iron_coin', 'netherite_coin',
		'zinc_coinstack', 'copper_coinstack', 'brass_coinstack', 'iron_coinstack', 'gold_coinstack',
		'industrial_iron_coinstack', 'netherite_coinstack'
	])

	hide('createqol', ['trash_can', 'brass_trash_can', 'inventory_linker', 'player_paper'])
	let radiances = ['shadow_radiance', 'refined_radiance', 'shadow_steel']
	radiances.forEach(set => hide('createqol', [
		`${set}_helmet`, `${set}_chestplate`, `${set}_leggings`, `${set}_boots`,
		`${set}_sword`, `${set}_pickaxe`, `${set}_axe`, `${set}_shovel`, `${set}_hoe`
	]))

	hide('sophisticatedbackpacks', ['void_upgrade', 'advanced_void_upgrade'])
	hide('sophisticatedstorage', ['void_upgrade', 'advanced_void_upgrade'])

	hide('gearbox', ['mirror', 'tau_cannon', 'geld_ingot', 'compressor', 'sapper', 'resin_bucket'])

	hide('createaddition', ['diamond_grit', 'capacitor', 'zinc_sheet'])

	event.remove(ids.filter(id => Item.exists(id)))

	event.remove(/^kubejs:(incomplete|growing)_.+$/)
	event.remove(/^trashcans:(?!item_trash_can$).+$/)
	event.remove(/^pipez:(?!(fluid|energy)_pipe$).+$/)
	event.remove(/^toms_storage:(?!(crafting_terminal|storage_terminal|inventory_connector|inventory_cable|inventory_cable_connector)$).+$/)
	event.remove('@ftbfiltersystem')

})

RecipeViewerEvents.removeEntries('fluid', event => {
	event.remove('hephaestus:molten_steel')
	event.remove('gearbox:resin')
})

ItemEvents.modifyTooltips(event => {

	let mainAssembly = (id, stage) => event.add(id, [`§7Main Assembly: ${stage == '5' ? '§6Finale' : '§6Chapter ' + stage}`, '§8Consider automating this item'])
	let bonusAssembly = (id, stage) => event.add(id, [`§7Secondary Assembly: §6Chapter ${stage}`])

	let ore = (material, y1, y2) => event.add([`ftbmaterials:${material}_stone_ore`, `ftbmaterials:${material}_deepslate_ore`], [`§o§7Y level §6${y1} §7to §6${y2}`])

	ore('apatite', -16, 96)
	ore('cinnabar', -16, 48)
	ore('niter', -16, 64)
	ore('nickel', -40, 120)
	ore('lead', -60, 40)
	ore('sulfur', -16, 32)

	mainAssembly('kubejs:rotation_mechanism', '1')
	bonusAssembly('kubejs:pressure_mechanism', '1A')
	bonusAssembly('kubejs:train_mechanism', '1B')
	mainAssembly('create:precision_mechanism', '2')
	bonusAssembly('kubejs:scorch_mechanism', '2A')
	bonusAssembly('kubejs:logistic_mechanism', '2B')
	mainAssembly('kubejs:explosive_mechanism', '3')
	bonusAssembly('kubejs:candy_mechanism', '3A')
	bonusAssembly('kubejs:ender_mechanism', '3B')
	mainAssembly('kubejs:power_mechanism', '4')
	bonusAssembly('kubejs:high_power_mechanism', '4A')
	mainAssembly('gearbox:ultimate_mechanism', '5')

	event.add('farmersdelight:diamond_knife', ['§7Not consumed in the', '§7Assembly Process'])

	event.add('kubejs:resistor', ['350kΩ'])
	event.add('kubejs:electrolytic_capacitor', ['200V 470uF'])
	event.add('kubejs:ceramic_capacitor', ['50V 0.1uF'])
	event.add('kubejs:inductor', ['60uH'])

	event.add(['pipez:energy_pipe', 'pipez:fluid_pipe'], ['§7Connections may have to be', '§7marked as §fInputs §7by sneak-clicking', '§7the connection with a §fWrench'])

	event.add('ae2:growth_accelerator', ['§erecipe by volit <3'])

})
