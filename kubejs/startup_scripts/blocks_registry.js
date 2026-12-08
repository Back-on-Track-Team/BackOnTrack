StartupEvents.registry('block', event => {

	event.create('enderium_casing').soundType('lantern').hardness(4.0).displayName('Ender Casing')
	event.create('zinc_casing').soundType('lantern').hardness(3.0).displayName('Zinc Casing')
	event.create('invar_casing').soundType('lantern').hardness(3.0).displayName('Invar Casing')
	event.create('fluix_casing').soundType('lantern').hardness(3.0).displayName('Fluix Casing')
	event.create('mica_block').soundType('lantern').hardness(3.0).displayName('Mica Block')
	event.create('soulless_sand').soundType('lantern').hardness(4.0).displayName('Souless Sand')

	let machine = (name, display, layer) => {
    let id = name.toLowerCase()
    event.create(id + '_machine')
    .soundType('lantern')
    .hardness(3.0)
    .displayName(display + ' Machine')
    .notSolid()
    .renderType(layer)
  }

  machine('Andesite', 'Rotation', "solid")
  machine('Brass', 'Precision',"translucent")
  machine('Logistic', 'Logistic', "solid")
  machine('Copper', 'Pressure', "cutout")
  machine('Zinc', 'Scorch',"cutout")
  machine('Train', 'Track', "cutout")
  machine('Enderium', 'Abstruse',"cutout")
  machine('Explosive', 'Explosive', "solid")
  machine('Power', 'Power', "translucent")
  machine('Invar', 'Inductive', "translucent")
})