StartupEvents.registry('fluid', event => {
	event.create('molten_desh', 'thin')
		.tint(0xedaf53)
		.displayName('Molten Desh')
	event.create('endstone_fluid', 'thick')
		.tint(0xeef6b4)
		.displayName('Liquid End')
	event.create('ash_water', 'thick')
		.tint(0xa5afaf)
		.displayName('Alkaline Solution')
	event.create('dirt_water', 'thin')
		.tint(0xc18551)
		.displayName('Dirty Water')
	event.create('electrolyte', 'thin')
		.tint(0xd6d842)
		.displayName('Electrolyte')
	event.create('tnt1', 'thin')
		.tint(0xDDE2E5)
		.displayName('Titanium Tetrachloride')
	event.create('tnt2', 'thin')
		.tint(0xD1D19A)
		.displayName('Heated Titanium Tetrachloride')
	event.create('tnt5', 'thin')
		.tint(0xF080FE)
		.displayName('Argon')
	event.create('tnt6', 'thin')
		.tint(0x008FEB)
		.displayName('Brine')
	event.create('sif4', 'thin')
		.tint(0xaec1c1)
		.displayName('Silicon Tetrafluoride')
	event.create('sif2', 'thin')
		.tint(0x97bfc4)
		.displayName('Silicon Diofluoride')
	event.create('alkylate', 'thin')
		.stillTexture('petrochem:fluid/alkylate_still')
		.flowingTexture('petrochem:fluid/alkylate_flow')
		.displayName('Alkylate')
	event.create('desulfurized_light_diesel', 'thin')
		.tint(0xE57373)
		.displayName('Refined Diesel')
})

// ItemEvents.modification(event => {
// 	event.modify('ad_astra:hammer', item => {item.maxDamage = 50})
// 	let colors = ["red", "yellow", "green", "blue", "magenta", "black"]
// 	colors.forEach(element => {
// 		event.modify('ae2:' + element + '_paint_ball', item => {
// 			item.maxStackSize = 1
// 		})
// 	});

// })
BlockEvents.modification(event => {

})
