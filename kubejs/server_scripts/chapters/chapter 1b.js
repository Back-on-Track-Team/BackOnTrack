let MOD = (domain, id, x) => (x ? `${x}x ` : "") + (id.startsWith('#') ? '#' : "") + domain + ":" + id.replace('#', '')
let CR = (id, x) => MOD("create", id, x)
let KJ = (id, x) => MOD("kubejs", id, x)
let MC = (id, x) => MOD("minecraft", id, x)

ServerEvents.recipes((bot) => {

	let incompleteTrain = KJ('incomplete_train_mechanism')
	bot.recipes.createSequencedAssembly([
		KJ('train_mechanism'),
	], KJ('pressure_mechanism'), [
		bot.recipes.createDeploying(incompleteTrain, [incompleteTrain, KJ('rotation_mechanism')]),
		bot.recipes.createDeploying(incompleteTrain, [incompleteTrain, CR('brass_ingot')]),
		bot.recipes.createDeploying(incompleteTrain, [incompleteTrain, CR('sturdy_sheet')]),
		bot.recipes.createDeploying(incompleteTrain, [incompleteTrain, CR('sturdy_sheet')]),
		bot.recipes.createPressing(incompleteTrain, incompleteTrain)
	]).transitionalItem(incompleteTrain)
		.loops(1)
		.id('kubejs:train_mechanism')

	bot.shaped(KJ('train_mechanism'), [
		' S ',
		'CBE',
		' S '
	], {
		C: KJ('pressure_mechanism'),
		S: CR('sturdy_sheet'),
		E: KJ('rotation_mechanism'),
		B: CR('brass_ingot')
	}).id('kubejs:train_mechanism_manual_only')

	bot.shaped(KJ('train_machine'), [
		'SSS',
		'SCS',
		'SSS'
	], {
		C: CR('railway_casing'),
		S: KJ('train_mechanism')
	}).id('kubejs:train_machine')

	let railwayCasing = CR('railway_casing')
	bot.recipes.createSequencedAssembly([
		KJ('train_machine'),
	], railwayCasing, [
		bot.recipes.createDeploying(railwayCasing, [railwayCasing, KJ('train_mechanism')])
	]).transitionalItem(railwayCasing)
		.loops(8)
		.id('kubejs:train_machine_by_deployer')

	let trainMachine = (id, amount, extra) => {
		bot.remove({ output: id })
		if (extra) {
			bot.smithing(Item.of(id, amount), KJ('rotation_template'), KJ('train_machine'), extra)
			bot.recipes.createMechanicalCrafting(Item.of(id, amount), 'AB', { A: KJ('train_machine'), B: extra })
		} else {
			bot.stonecutting(Item.of(id, amount), KJ('train_machine'))
		}
	}

	trainMachine(CR('track_station'), 2, MC('compass'))
	trainMachine(CR('track_signal'), 4, MC('redstone_torch'))
	trainMachine(CR('track_observer'), 4, MC('observer'))
	trainMachine(CR('controls'), 1, CR('analog_lever'))

	bot.recipes.createMilling([CreateItem.of(CR('powdered_obsidian'), 1), CreateItem.of(MC('obsidian'), 0.9)], MC('crying_obsidian'))

	bot.recipes.gearboxPyroprocessing(MC('crying_obsidian'), MC('obsidian')).processingTime(100)

})

ServerEvents.recipes((bot) => {

	bot.remove({ output: CR('railway_casing') })
	bot.custom({
		type: 'create:item_application',
		ingredients: [{ tag: 'minecraft:logs' }, { item: CR('sturdy_sheet') }],
		results: [{ id: CR('railway_casing') }]
	})

})
