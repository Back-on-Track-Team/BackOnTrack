let MOD = (domain, id, x) => (x ? `${x}x ` : "") + (id.startsWith('#') ? '#' : "") + domain + ":" + id.replace('#', '')
let CF = (id, x) => MOD("fluid", id, x)
let CR = (id, x) => MOD("create", id, x)
let HP = (id, x) => MOD("hephaestus", id, x)
let KJ = (id, x) => MOD("kubejs", id, x)
let MC = (id, x) => MOD("minecraft", id, x)
let RW = (id, x) => MOD("rubberworks", id, x)
let SP = (id, x) => MOD("supplementaries", id, x)

ServerEvents.recipes((bot) => {

	bot.shaped(KJ('pressure_mechanism'), [
		'SCS'
	], {
		C: KJ('rotation_mechanism'),
		S: RW('rubber_sheet')
	}).id('kubejs:pressure_mechanism')

	bot.shaped(KJ('copper_machine'), [
		'SSS',
		'SCS',
		'SSS'
	], {
		C: CR('copper_casing'),
		S: KJ('pressure_mechanism')
	}).id('kubejs:copper_machine')

	bot.shaped(HP('smeltery_controller'), [
		'SSS',
		'SCS',
		'SSS'
	], {
		C: HP('seared_bricks'),
		S: KJ('pressure_mechanism')
	})

	let copperCasing = CR('copper_casing')
	bot.recipes.createSequencedAssembly([
		KJ('copper_machine'),
	], copperCasing, [
		bot.recipes.createDeploying(copperCasing, [copperCasing, KJ('pressure_mechanism')])
	]).transitionalItem(copperCasing)
		.loops(8)
		.id('kubejs:copper_machine_by_deployer')

	let copperMachine = (id, amount, extra) => {
		bot.remove({ output: id })
		if (extra) {
			bot.smithing(Item.of(id, amount), KJ('rotation_template'), KJ('copper_machine'), extra)
			bot.recipes.createMechanicalCrafting(Item.of(id, amount), 'AB', { A: KJ('copper_machine'), B: extra })
		} else {
			bot.stonecutting(Item.of(id, amount), KJ('copper_machine'))
		}
	}

	copperMachine(CR('copper_backtank'), 1, MC('copper_block'))
	copperMachine(CR('fluid_tank'), 3, '#c:glass_blocks')
	copperMachine(CR('item_drain'), 3, MC('iron_bars'))
	copperMachine(CF('pipette'), 1, CR('mechanical_arm'))
	copperMachine(CF('centrifugal_pump'), 2, CR('mechanical_pump'))
	copperMachine(CF('copper_tap'), 1, SP('faucet'))
	copperMachine(CR('portable_fluid_interface'), 2)
	copperMachine(CR('smart_fluid_pipe'), 2)

	bot.shaped(CR('steam_engine'), [
		' G ',
		'CMC',
		'CBC'
	], { M: KJ('copper_machine'), C: MC('copper_ingot'), G: CR('golden_sheet'), B: MC('copper_block') })

	bot.shaped(CR('spout'), [
		' M ',
		'RHR',
		' R '
	], { M: KJ('copper_machine'), H: MC('hopper'), R: RW('rubber_sheet') })

	bot.shaped(CR('hose_pulley'), [
		'   ',
		'PMS',
		' R '
	], { M: KJ('copper_machine'), S: CR('shaft'), R: RW('rubber_block'), P: CR('fluid_pipe') })

})

ServerEvents.recipes((bot) => {

	bot.remove({ output: CR('copper_casing') })
	bot.custom({
		type: 'create:item_application',
		ingredients: [{ tag: 'minecraft:logs' }, { item: CR('copper_sheet') }],
		results: [{ id: CR('copper_casing') }]
	})

})
