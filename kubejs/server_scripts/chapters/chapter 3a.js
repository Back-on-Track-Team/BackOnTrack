let MOD = (domain, id, x) => (x ? `${x}x ` : "") + (id.startsWith('#') ? '#' : "") + domain + ":" + id.replace('#', '')
let CY = (id, x) => MOD("create_confectionery", id, x)
let CR = (id, x) => MOD("create", id, x)
let KJ = (id, x) => MOD("kubejs", id, x)
let MC = (id, x) => MOD("minecraft", id, x)

ServerEvents.recipes((bot) => {

	let incompleteCandy = KJ('incomplete_candy_mechanism')
	bot.recipes.createSequencedAssembly([
		KJ('candy_mechanism'),
	], KJ('explosive_mechanism'), [
		bot.recipes.createDeploying(incompleteCandy, [incompleteCandy, CY('gingerbread')]),
		bot.recipes.createFilling(incompleteCandy, [incompleteCandy, Fluid.of(CR('chocolate'), 500)]),
		bot.recipes.createFilling(incompleteCandy, [incompleteCandy, Fluid.of(CY('ruby_chocolate'), 50)]),
		bot.recipes.createFilling(incompleteCandy, [incompleteCandy, Fluid.of(CY('black_chocolate'), 200)]),
		bot.recipes.gearboxMechanizing(incompleteCandy, incompleteCandy)
	]).transitionalItem(incompleteCandy)
		.loops(1)
		.id('kubejs:candy_mechanism')

	bot.recipes.createMixing(Fluid.of(CY('ruby_chocolate'), 250), [Fluid.of(MC('milk'), 250), MC('sugar'), CR('polished_rose_quartz'), MC('cocoa_beans')])

})
