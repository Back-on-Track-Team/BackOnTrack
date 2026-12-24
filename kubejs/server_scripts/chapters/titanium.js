let MOD = (domain, id, x) => (x ? `${x}x ` : "") + (id.startsWith('#') ? '#' : "") + domain + ":" + id.replace('#', '')
let AD = (id, x) => MOD("ad_astra", id, x)
let GB = (id, x) => MOD("gearbox", id, x)
let HP = (id, x) => MOD("hephaestus", id, x)
let KJ = (id, x) => MOD("kubejs", id, x)
let MC = (id, x) => MOD("minecraft", id, x)
let MT = (id, x) => MOD("ftbmaterials", id, x)
let SP = (id, x) => MOD("supplementaries", id, x)

ServerEvents.recipes((bot) => {

	bot.recipes.createMixing(Fluid.of(KJ('tnt2'), 250), Fluid.of(KJ('tnt1'), 250)).heated()
	bot.recipes.createMixing([AD('desh_ingot'), Fluid.of(KJ('tnt5'), 250)], [AD('desh_ingot'), SP('ash')]).heated()
	bot.recipes.createMixing(KJ('sodium_powder'), MC('sand')).heated()
	bot.recipes.createMixing(Fluid.of(KJ('tnt6'), 250), [MC('sand'), Fluid.of(MC('water'), 200)]).processingTime(50)

	bot.recipes.gearboxPyroprocessing(KJ('titamium_ingot'), KJ('titanium_blend'))

})

ServerEvents.recipes((bot) => {

	bot.recipes.gearboxElectrolyzing([KJ('magnesium_ingot'), Fluid.of(GB('chlorine'), 50)], KJ('magnesium_chloride')).energy(1000)
	bot.recipes.gearboxElectrolyzing([KJ('sodium_powder'), Fluid.of(GB('chlorine'), 125), Fluid.of(MC('water'), 250)], Fluid.of(KJ('tnt6'), 500)).energy(100)

})

ServerEvents.recipes((bot) => {

	bot.recipes.gearboxIrradiating([Fluid.of(GB('chlorine'), 250), KJ('sodium_powder', 2)], Fluid.of(KJ('tnt6'), 250), 0xf005fe, 2)
	bot.recipes.gearboxIrradiating(Fluid.of(KJ('tnt1'), 250), [Fluid.of(GB('chlorine'), 250), KJ('limenite'), MT('coal_coke_gem')], 0x22fe28, 4)
	bot.recipes.gearboxIrradiating([KJ('titanium_sponge'), KJ('magnesium_chloride')], [Fluid.of(KJ('tnt2'), 375), KJ('magnesium_ingot'), Fluid.of(KJ('tnt5'), 125)], 0x22fe28, 8)
	bot.recipes.gearboxIrradiating(KJ('titanium_blend'), KJ('titanium_dust'), 0x85affe, 6)

})

ServerEvents.recipes((bot) => {

	bot.recipes.gearboxTransmuting(MT('silver_ingot'), MC('gold_ingot'), 0xff6db6, 4)
	bot.recipes.gearboxTransmuting(HP('cobalt_ingot'), MC('gold_ingot'), 0xff6db6, 2)
	bot.recipes.gearboxTransmuting(MC('diamond'), MC('gold_ingot'), 0xff6db6, 16)
	bot.recipes.gearboxTransmuting(MC('netherite_ingot'), MC('gold_ingot'), 0xff6db6, 40)
	bot.recipes.gearboxTransmuting(GB('geld_ingot'), MT('silver_ingot'), 0x62ffaa, 4)
	bot.recipes.gearboxTransmuting(KJ('limenite'), GB('geld_ingot'), 0x5bffa5, 6)

})

ServerEvents.recipes((bot) => {

	bot.recipes.createMilling(KJ('titanium_dust'), KJ('titanium_sponge'))

})
