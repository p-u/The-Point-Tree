function updateLevels() {
        for (let i = 0; i < player.s.runes.name.length; i++) {
            if (player.s.runes.obtained[i] > 0) {
                player.s.runes.level[i] = ((new Decimal(player.s.runes.obtained[i]).add(1).log10().div(Decimal.log10(22).div(new Decimal(1).add(new Decimal(i).mul(0.1))))).pow(1.9).add(1 + i*0.08)).floor().toNumber()
                player.s.runes.nextLevelRunes[i] = Decimal.pow(10, new Decimal(player.s.runes.level[i]).sub(i * 0.08).pow(1 / 1.9).mul(Decimal.log10(22)).div(1 + i * 0.1)).sub(1).ceil().toNumber()
            } else {
                player.s.runes.level[i] = 0
                player.s.runes.nextLevelRunes[i] = 1
            }
        }
    }

function updateEffects() {
    for (let i = 0; i < player.s.runes.effect.length; i++) {
        for (let eid = 0; eid < player.s.runes.effect[i].length; eid++) {
            let currency = player.s.runes.effectCurrency[i][eid]
            let effect
            if (currency.includes("Buyable")) {
                effect = new Decimal(player.s.runes.effectgainPL[i][eid]).pow(player.s.runes.level[i])
            } else if (currency.includes("Bulk")) {
                effect = new Decimal(player.s.runes.effectgainPL[i][eid]).mul(player.s.runes.level[i])
            } else {
                effect = new Decimal(player.s.runes.effectgainPL[i][eid]).mul(player.s.runes.level[i]).add(1)
            }
            let maxEffect = new Decimal(player.s.runes.effectMax[i][eid])
            player.s.runes.effect[i][eid] = effect.gte(maxEffect) ? maxEffect : effect
        }
    }
}

function runeEffect(currencyName) {
    let effect = new Decimal(1)
    for (let i = 0; i < player.s.runes.effectCurrency.length; i++) {
        for (let eid = 0; eid < player.s.runes.effectCurrency[i].length; eid++) {
            if (player.s.runes.effectCurrency[i][eid] === currencyName) {
                effect = effect.mul(player.s.runes.effect[i][eid])
            }
        }
    }
    return effect
}

function runeBulkBonus() {
    let bonus = new Decimal(0)
    for (let i = 0; i < player.s.runes.effectCurrency.length; i++) {
        for (let eid = 0; eid < player.s.runes.effectCurrency[i].length; eid++) {
            if (player.s.runes.effectCurrency[i][eid] === "Presses Rune Bulk") {
                bonus = bonus.add(player.s.runes.effect[i][eid])
            }
        }
    }
    return bonus
}

function globalRuneLuck() {
    return hasMilestone("s", 6) ? new Decimal(1.5) : new Decimal(1)
}

function runeCurrencyUnlocked(currency) {
    switch (currency) {
        case "Sparks": return true
        case "Stars": return true
        case "Presses": return true
        case "Presses Rune Luck": return true
        case "Presses Rune Bulk": return true
        case "Galaxies": return hasMilestone("st", 5) || player.g.unlocked || player.g.points.gte(1)
        case "Nebulae": return hasMilestone("st", 15) || player.n.unlocked || player.n.points.gte(1)
        case "Research": return hasMilestone("st", 25)
        case "Star Buyable 1 costs": return hasMilestone("st", 5)
        case "Star Buyable 2 costs": return hasUpgrade("g", 12)
        case "Star Buyable 4 costs": return hasUpgrade("s", 41)
        case "Madness Challenge Currencies": return false
        case "Universes": return false
        default: return false
    }
}

function ensureRuneProgress() {
    let runes = player.s.runes
    for (let i = 0; i < runes.name.length; i++) {
        runes.level[i] ??= 0
        runes.nextLevelRunes[i] ??= 1
        runes.obtained[i] ??= 0
        runes.effect[i] ??= []
        for (let j = 0; j < runes.effectCurrency[i].length; j++) {
            runes.effect[i][j] ??= runes.effectCurrency[i][j].includes("Bulk") ? 0 : 1
        }
    }
}
