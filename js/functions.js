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