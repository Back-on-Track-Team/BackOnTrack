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
