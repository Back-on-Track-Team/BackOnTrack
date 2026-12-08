let MOD = (domain, id, x) => (x ? `${x}x ` : "") + (id.startsWith('#') ? '#' : "") + domain + ":" + id.replace('#', '')
let AL = (id, x) => MOD("alloyed", id, x)
let CE = (id, x) => MOD("createcasing", id, x)
let CF = (id, x) => MOD("fluid", id, x)
let CR = (id, x) => MOD("create", id, x)
let KJ = (id, x) => MOD("kubejs", id, x)
let MC = (id, x) => MOD("minecraft", id, x)
let SD = (id, x) => MOD("storagedrawers", id, x)
let TM = (id, x) => MOD("torchmaster", id, x)

ServerEvents.recipes((bot) => {

	bot.recipes.createCompacting([KJ('soul'), KJ('soulless_sand')], MC('soul_sand'))

	let zincCasing = KJ('zinc_casing')
	bot.recipes.createSequencedAssembly([
		KJ('zinc_machine'),
	], zincCasing, [
		bot.recipes.createDeploying(zincCasing, [zincCasing, KJ('scorch_mechanism')])
	]).transitionalItem(zincCasing)
		.loops(8)
		.id('kubejs:zinc_machine_by_deployer')

	let zincMachine = (id, amount, extra) => {
		bot.remove({ output: id })
		if (extra) {
			bot.smithing(Item.of(id, amount), KJ('brass_template'), KJ('zinc_machine'), extra)
			bot.recipes.createMechanicalCrafting(Item.of(id, amount), 'AB', { A: KJ('zinc_machine'), B: extra })
		} else {
			bot.stonecutting(Item.of(id, amount), KJ('zinc_machine'))
		}
	}

	zincMachine(CF('copper_sink'), 1, MC('lava_bucket'))
	zincMachine(SD('controller'), 1, MC('diamond'))
	zincMachine(TM('megatorch'), 1, MC('torch'))

	bot.shaped(CR('chromatic_compound'), [
		'RSR',
		'SAS',
		'RSR'
	], { R: MC('obsidian'), S: CE('chorium_ingot'), A: AL('bronze_ingot') })

	bot.shaped(KJ('zinc_machine'), [
		'SSS',
		'SCS',
		'SSS'
	], { C: KJ('zinc_casing'), S: KJ('scorch_mechanism') })

})

ServerEvents.recipes((bot) => {

	bot.remove({ output: KJ('zinc_casing') })
	bot.custom({
		type: 'create:item_application',
		ingredients: [{ tag: 'minecraft:logs' }, { item: 'createdeco:zinc_sheet' }],
		results: [{ id: KJ('zinc_casing') }]
	})

})

ServerEvents.recipes((bot) => {

	bot.recipes.createCompacting(KJ('scorched_brick'), [KJ('soulless_sand'), MC('magma_cream'), MC('gravel')]).heated()

	let incompleteScorch = KJ('incomplete_scorch_mechanism')
	bot.recipes.createSequencedAssembly([
		KJ('scorch_mechanism'),
	], CR('precision_mechanism'), [
		bot.recipes.createDeploying(incompleteScorch, [incompleteScorch, KJ('scorched_brick')]),
		bot.recipes.createDeploying(incompleteScorch, [incompleteScorch, KJ('scorched_brick')]),
		bot.recipes.createFilling(incompleteScorch, [incompleteScorch, Fluid.of(MC('lava'), 1000)]),
		bot.recipes.createFilling(incompleteScorch, [incompleteScorch, Fluid.of(MC('lava'), 1000)])
	]).transitionalItem(incompleteScorch)
		.loops(1)
		.id('kubejs:scorch_mechanism')

})
