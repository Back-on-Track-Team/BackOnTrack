ServerEvents.recipes(event => {
    const METALS = [
        'brass', 'copper', 'gold', 'iron', 'lead',
        'nickel', 'osmium', 'silver', 'tin', 'zinc'
    ]

    const pick = (tag) => {
        const stacks = Ingredient.of(tag).stackArray
        if (!stacks || stacks.length === 0) return null
        let first = null, mc = null, ftb = null
        for (let i = 0; i < stacks.length; i++) {
            const id = stacks[i].id
            if (first === null) first = id
            if (!ftb && id.startsWith('ftbmaterials:')) ftb = id
            if (!mc && id.startsWith('minecraft:')) mc = id
        }
        return ftb || mc || first
    }

    const has = (id) => Item.exists(id)
    const I = (x) => Ingredient.of(x)
    const kiln = (out, input) => event.recipes.gearboxPyroprocessing(out, input)

    const process = (m) => {
        const raw = `#c:raw_materials/${m}`
        if (Ingredient.of(raw).stackArray.length === 0) return

        const dust    = pick(`#c:dusts/${m}`)
        const nugget  = pick(`#c:nuggets/${m}`)
        const ingot   = pick(`#c:ingots/${m}`)
        const rawItem = pick(raw)
        const crushed = `create:crushed_raw_${m}`
        const hasCrushed = has(crushed)

        if (nugget) event.campfireCooking(Item.of(nugget, 3), raw)

        if (dust) event.recipes.createMilling([dust, CreateItem.of(dust, 0.2)], I(raw))

        if (ingot && dust) kiln(ingot, dust)

        if (hasCrushed && dust) event.recipes.createMilling([dust, CreateItem.of(dust, 0.2)], I(crushed))

        if (hasCrushed) {
            event.remove({ type: 'create:crushing', input: raw })
            event.recipes.createCrushing(Item.of(crushed, 2), I(raw))}

        if (nugget && rawItem) kiln(Item.of(nugget, 3), rawItem)
    }

    METALS.forEach(process)
})