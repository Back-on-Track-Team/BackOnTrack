let MOD = (domain, id, x) => (x ? `${x}x ` : "") + (id.startsWith('#') ? '#' : "") + domain + ":" + id.replace('#', '')
let AD = (id, x) => MOD("ad_astra", id, x)
let AE2 = (id, x) => MOD("ae2", id, x)
let HP = (id, x) => MOD("hephaestus", id, x)
let KJ = (id, x) => MOD("kubejs", id, x)
let MC = (id, x) => MOD("minecraft", id, x)
let MT = (id, x) => MOD("ftbmaterials", id, x)

ServerEvents.recipes((bot) => {

	bot.recipes.createMilling([AE2('certus_quartz_dust')], Ingredient.of('#ae2:all_certus_quartz')).processingTime(200)

	bot.recipes.createMixing([Fluid.of(KJ('sif4'), 100), AD('desh_ingot')], [MT('apatite_gem'), AD('desh_ingot')])
	bot.recipes.createMixing(Fluid.of(KJ('sif2'), 200), [Fluid.of(KJ('sif4'), 100), AE2('certus_quartz_dust'), KJ('metallurgic_silicon')])

	bot.recipes.createMixing(KJ('silicon_compound'), [MC('sand'), MT('coal_coke_gem')])
	bot.recipes.gearboxPyroprocessing(KJ('metallurgic_silicon'), KJ('silicon_compound'))
	bot.recipes.gearboxPyroprocessing(AE2('quartz_glass'), AE2('certus_quartz_dust'))
	bot.recipes.gearboxMechanizing(AE2('printed_silicon'), AE2('silicon'))

	let inscriber = (type, fluid) => {
		bot.custom({
			type: 'hephaestus:casting_table',
			cast: { item: AE2(`${type}_processor_press`) },
			fluid: { id: fluid, amount: 90 },
			result: AE2(`printed_${type}_processor`),
			cooling_time: 40
		})

		bot.shaped(AE2(`${type}_processor`), [
			'ABC'
		], { C: AE2('printed_silicon'), B: KJ('power_mechanism'), A: AE2(`printed_${type}_processor`) })
	}

	inscriber('calculation', HP('molten_zinc'))
	inscriber('engineering', HP('molten_diamond'))
	inscriber('logic', HP('molten_gold'))

	bot.shaped(AE2('fluix_glass_cable', 16), [
		'AB'
	], { A: KJ('power_mechanism'), B: AE2('logic_processor') })

})

ServerEvents.recipes((bot) => {

	bot.recipes.rubberworksCompressing(AE2('silicon'), Fluid.of(KJ('sif2'), 50)).heated()

})

ServerEvents.recipes((bot) => {

	bot.recipes.createPressing([MT('lead_plate')], MT('lead_ingot'))
	bot.replaceInput({ mod: 'ae2', type: 'minecraft:crafting_shaped' }, '#c:ingots/iron', MT('lead_plate'))

})

ServerEvents.recipes((bot) => {

	let addonProcessor = (processor, printed) => {
		bot.shaped(processor, [
			'ABC'
		], { C: AE2('printed_silicon'), B: KJ('power_mechanism'), A: printed })
	}

	addonProcessor('extendedae:concurrent_processor', 'extendedae:concurrent_processor_print')
	addonProcessor('advanced_ae:quantum_processor', 'advanced_ae:printed_quantum_processor')

})
