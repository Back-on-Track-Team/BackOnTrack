let MOD = (domain, id, x) => (x ? `${x}x ` : "") + (id.startsWith('#') ? '#' : "") + domain + ":" + id.replace('#', '')
let AL = (id, x) => MOD("alloyed", id, x)
let CQ = (id, x) => MOD("createqol", id, x)
let CR = (id, x) => MOD("create", id, x)
let KJ = (id, x) => MOD("kubejs", id, x)
let MC = (id, x) => MOD("minecraft", id, x)
let MT = (id, x) => MOD("ftbmaterials", id, x)
let RW = (id, x) => MOD("rubberworks", id, x)

ServerEvents.recipes((bot) => {

	bot.recipes.createCrushing(MT('saw_dust', 2), MC('stick'))

	bot.recipes.createMixing(CR('pulp'), [Item.of(MT('saw_dust'), 4), Fluid.of(MC('water'), 250)])
	bot.recipes.createMixing(KJ('resin_pulp'), [Item.of(CR('pulp'), 1), Fluid.of(RW('resin'), 25)])

	bot.recipes.gearboxPyroprocessing(KJ('dry_pulp'), KJ('resin_pulp'))

	bot.recipes.createCompacting(CR('bound_cardboard_block'), KJ('dry_pulp', 8))

	bot.stonecutting(Item.of(CR('cardboard'), 4), CR('bound_cardboard_block'))

	let incompleteLogistic = KJ('incomplete_logistic_mechanism')
	bot.recipes.createSequencedAssembly([
		KJ('logistic_mechanism'),
	], CR('precision_mechanism'), [
		bot.recipes.createDeploying(incompleteLogistic, [incompleteLogistic, CR('cardboard')]),
		bot.recipes.createDeploying(incompleteLogistic, [incompleteLogistic, CR('electron_tube')]),
		bot.recipes.createDeploying(incompleteLogistic, [incompleteLogistic, AL('bronze_nugget')]),
		bot.recipes.createDeploying(incompleteLogistic, [incompleteLogistic, CR('super_glue')]),
		bot.recipes.gearboxMechanizing(incompleteLogistic, incompleteLogistic)
	]).transitionalItem(incompleteLogistic)
		.loops(1)
		.id('kubejs:logistic_mechanism')

	let cardboardMachine = (id, amount, extra) => {
		bot.remove({ output: id })
		if (extra) {
			bot.smithing(Item.of(id, amount), KJ('brass_template'), KJ('logistic_machine'), extra)
			bot.recipes.createMechanicalCrafting(Item.of(id, amount), 'AB', { A: KJ('logistic_machine'), B: extra })
		} else {
			bot.stonecutting(Item.of(id, amount), KJ('logistic_machine'))
		}
	}

	cardboardMachine(CR('factory_gauge'), 8, CR('stock_link'))
	cardboardMachine(CR('stock_link'), 2, CR('transmitter'))
	cardboardMachine(CR('white_postbox'), 1, MC('barrel'))
	cardboardMachine(CR('package_frogport'), 2, CR('item_vault'))
	cardboardMachine(CR('redstone_requester'), 1, CR('redstone_contact'))
	cardboardMachine(CR('packager'), 2, CR('cardboard'))
	cardboardMachine(CR('stock_ticker'), 1, CR('factory_gauge'))
	cardboardMachine(CQ('ender_packager'), 2, CQ('shadow_radiance_casing'))

	bot.shaped(KJ('logistic_machine'), [
		'SSS',
		'SCS',
		'SSS'
	], { C: AL('bronze_casing'), S: KJ('logistic_mechanism') })

	bot.remove({ output: AL('bronze_casing') })
	bot.custom({
		type: 'create:item_application',
		ingredients: [{ tag: 'minecraft:logs' }, { item: AL('bronze_ingot') }],
		results: [{ id: AL('bronze_casing') }]
	})

})
