function updateMinigameMagnitude(amount, multiply = false) {
    const number = player.sa.minigameNum
    const magnitude = number.mag
    if (!Number.isFinite(magnitude) || !Number.isFinite(amount) || magnitude < 0 || amount < 0) return false

    const nextMagnitude = multiply ? magnitude * amount : magnitude + amount
    if (Number.isFinite(nextMagnitude)) {
        player.sa.minigameNum = Decimal.fromComponents(number.sign, number.layer, nextMagnitude)
        return true
    }

    // Keep the component magnitude finite by carrying its overflow into another layer.
    const logMagnitude = multiply
        ? Math.log10(magnitude) + Math.log10(amount)
        : Math.log10(Math.max(magnitude, amount)) + Math.log10(1 + Math.min(magnitude, amount) / Math.max(magnitude, amount))
    player.sa.minigameNum = Decimal.fromComponents(number.sign, number.layer + 1, logMagnitude)
    return true
}

function minigamePointsChangeText(amount) {
    const value = new Decimal(amount).mul(player.sa.minigamePtsMult)
    const sign = value.lt(0) ? "-" : value.gt(0) ? "+" : ""
    return "MiP/click: " + sign + notationChooserMinigame(value.abs())
}

addLayer("sa", {
    startData() { return {
        unlocked: true,
        minigameNum: new Decimal(1),
        pdx: new Decimal(0),
        bp: new Decimal(0),
        minigamePoints: new Decimal(0),
        updateFreq: new Decimal(1),
        baseUpdateFreq: new Decimal(1),
        minigamePtsMult: new Decimal(1),
        fNumber: new Decimal(1),
        baseNum: new Decimal("1e308"),
        superMinigameUnlocked: false
    }},
    color: "grey",
    row: "side",
    layerShown() {return true}, 
    tooltip() { // Optional, tooltip displays when the layer is locked
        return ("Secret Achievements")
    },
    tabFormat: {
        "Achievements": {
            content: [
                "blank", 
                ["achievements", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]],
                "blank",
                "blank",
                ["infobox", "sa"]
            ],
        },
        "Minigame": {
            content: [
                ["display-text", "For easier reading of the large numbers in this minigame, Scientific notation is recommended. Hold Multiplier means only when one holds the button (enter key not included); you get X times the effective click (boosts effect, button presses, minigame points etc)"],
                "blank",
                ["clickables", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]],
                "blank",
                "blank",
                ["achievements", [11, 12, 13, 14, 15, 16, 17, 18, 19]],
            ],
        },
        "Minigame Savebanks and Infoboxes": {
            content: [
                ["display-text",
                    function(){
                        let a = ""
                        a = a + "NOTE: ONLY CLICK THIS IF YOU EITHER HAD YOUR SAVE WIPED OR YOU WANT TO REDO THE MINIGAME SECTION OF PT. For (1), only click this button AFTER you've clicked the savebank."
                        return a
                    }
                ],
                ["clickables", [100]],
                ["infobox", "main"],
                "blank",
                "blank",
                ["infobox", "r1"],
                "blank",
                "blank",
                ["infobox", "r2"],
                "blank",
                "blank",
                ["infobox", "r3"],
                "blank",
                "blank",
                ["infobox", "r4"],
                "blank",
                "blank",
                ["infobox", "r5"],
                "blank",
                "blank",
                ["infobox", "r6"],
                "blank",
                "blank",
                ["infobox", "r7"],
                "blank",
                "blank",
                ["infobox", "r8"],
            ],
        },
        "Minigame Points and Upgrades": {
            content: [
                ["clickables", [1]],
                "blank",
                "blank",
                ["display-text",
                    function(){
                        let a = ""
                        a = a + "Minigame Points can be gotten by pressing some buttons. The buttons and point values are:"
                        return a
                    }
                ],
                "blank",
                ["display-text",
                    function(){
                        let a = ""
                        if (hasUpgrade("sa", 15)) {
                            a = a + "Minigame Points Multipliers: x2.25 (MU5), "
                            if (hasUpgrade("sa", 24)) {
                                a = a + "x2 (MU9), "
                            }
                            if (hasUpgrade("sa", 25)) {
                                a = a + "x5 (MU10), "
                            }
                            if (hasUpgrade("sa", 34)) {
                                a = a + "x14 (MU14), "
                            }
                            if (hasUpgrade("sa", 35)) {
                                a = a + "x5 (MU15), "
                            }
                            if (hasMilestone("sa", 5)) {
                                a = a + "x10 (MM5), "
                            }
                            if (hasMilestone("sa", 6)) {
                                a = a + "x100 (MM6), "
                            }
                            if (hasMilestone("sa", 7)) {
                                a = a + "x1,000 (MM7). "
                            }
                        }
                        if (hasUpgrade("sa", 21)) {
                            a = a + "x5.0 when below 100,000, "
                            a = a + "x2.0 when below 1,000,000 (MU6), "
                        }
                        if (hasUpgrade("sa", 23)) {
                            a = a + "x3.0 when below 10,000,000, (MU8), "
                        }
                        if (hasUpgrade("sa", 22)) {
                            a = a + "x" + Math.max(player.points.add(1).slog(), 2) + " (MU7)"
                        }
                        return a
                    }
                ],
                "blank",
                ["display-text",
                    function(){
                        let a = ""
                        a = a + "+2 MiP for any divide button, "
                        a = a + "+1 MiP for any subtract or add button"
                        return a
                    }
                ],
                "blank",
                ["display-text",
                    function(){
                        let a = ""
                        if (hasUpgrade("sa", 15)) {
                            a = a + "+1.00 MiP for ^e10 button, "
                            a = a + "+3.00 MiP for ^e250 button, "
                            if (hasUpgrade("sa", 23)) {
                                a = a + "+5.00 MiP for ^e5e3 button, "
                                a = a + "+3.00 MiP for ^e50e3 button, "
                                a = a + "+1.00 MiP for ^e500e3 button, "
                            } else {
                                a = a + "+3.00 MiP for ^e5e3 button, "
                                a = a + "+1.00 MiP for ^e50e3 button, "
                                a = a + "-1.00 MiP for ^e500e3 button, "
                            }
                            if (hasUpgrade("sa", 25)) {
                                a = a + "+30 MiP for ^0.99 button, "
                            }
                            if (hasUpgrade("sa", 35)) {
                                a = a + "+100 MiP for ^0.5 button, "
                            }
                            if (hasUpgrade("sa", 42)) {
                                a = a + "+1,000 MiP for ^1.1 button. "
                            }
                        }
                        return a
                    }
                ],
                "blank",
                "blank",
                ["display-text",
                    function(){
                        let a = ""
                        a = a + "To unlock Minigame Upgrades, it requires 100,000 Minigame Points"
                        return a
                    }
                ],
                "blank",
                "blank",
                ["display-text",
                    function(){
                        let a = ""
                        a = a + "To unlock Minigame Milestones, it requires Era 1 and the last Minigame Upgrade. [Optional, huge timewalls!]"
                        return a
                    }
                ],
                "blank",
                "blank",
                "milestones",
                "blank",
                "blank",
                ["upgrades", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]],
            ],
            unlocked() {return hasAchievement("sa", 176)}
        },
        "Super Minigame": {
            content: [
                ["display-text",
                    function(){
                        let a = "You have grinded this minigame for so long.<br>Passing features like Strategic Manipulation where you had to use your knowledge and manipulate different operations to get this number, Least Button Presses, where you had to do that, but with the added restriction of being only to make X button presses. Funny numbers as well like 69, 69420 or 1e69, you still crushed them. <br><br> And who could forget the long hours grinding Number for the Acheievements, Upgrades and Milestones, as well as MiP? Well, you did it. Just ONE more requirement to go before you unlock the SUPER minigame...<br><br><br><br>"
                        a = a + "Requirements for unlock: <p style='color: green;'>Get Fe308 Number</p>"
                        if (player.rng.maxidx>=1000) {
                            a = a + "<p style='color: green;'>Get 1000 Max Rarity ID in RNG Minigame</p>"
                        } else {
                            a = a + "<p style='color: red;'>Get 1000 Max Rarity ID in RNG Minigame</p>"
                        }
                        if (!player.sa.superMinigameUnlocked){
                            return a
                        } else {
                            return "SUPER MINIGAME BUTTONS:"
                        }
                    }
                ],
                "blank",
                "blank",
                "blank",
                ["clickables", [20,25]],
            ],
            unlocked() {return hasMilestone("sa", 17)}
        }
    },
    achievements: {
        rows: 11,
        cols: 7,
        11: {
            name: "Aquarium-like",
            done() {
                if (options.theme == "aqua") {
                    return true
                }
            },
            tooltip() {
                if (hasAchievement('sa', 11)) {
                    return "Switch to aqua mode"
                }
                else {
                    return "Peace and quiet"
                }
            },
        },
        12: {
            name: "Ahh!! My eyes!",
            done() {
                 if (options.theme == "light") {
                    return true
                 }
            },
            tooltip() {
                if (hasAchievement('sa', 12)) {
                    return "Switch to light mode."
                }
                else {
                    return "really blinding"
                }
            },
        },
        13: {
            name: "The intended way to play",
            done() {
                 if(options.offlineProd == false) {
                    return true
                 }
                },
            tooltip() {
                if (hasAchievement('sa', 13)) {
                    return "Turn off offline progress"
                }
                else {
                    return "In Settings"
                }
            },
        },
        14: {
            name: "Not annoying anymore",
            done() {
                if(options.hideMilestonePopups == true) {
                   return true
                }
               },
           tooltip() {
               if (hasAchievement('sa', 14)) {
                   return "Hide popups"
               }
               else {
                   return "In Settings"
               }
           },
        },
        15: {
            name: "Infinite possibilities",
            done() {
                if(options.notation == 'infinity') {
                   return true
                }
               },
           tooltip() {
               if (hasAchievement('sa', 15)) {
                   return "Infinite Notation"
               }
               else {
                   return "Antimatter Dimensions"
               }
           },
        },
        16: {
            name: "Verdantly beautiful",
            done() {
                 if(options.theme == "verdant") {
                    return true
                 }
                },
            tooltip() {
                if (hasAchievement('sa', 16)) {
                    return "Switch to Verdant theme"
                }
                else {
                    return "Trees."
                }
            },
        },
        21: {
            name: "no rebirth basic",
            done() {
                 if(player.rebirth.best.lte(0)) {
                    if (player.points.gte(5e8)) {
                        return true
                    }
                 }
            },
            tooltip() {
                if (hasAchievement('sa', 21)) {
                    return "Req: 5e8 PF, without any best RP. (Reward: x1.1 RP)"
                }
                else {
                    return "no rebirth get point (Reward: x1.1 RP)"
                }
            },
        },
        22: {
            name: "no rebirth rebirth",
            done() {
                 if(player.rebirth.best.lte(0)) {
                    if (player.points.gte(4e9)) {
                        return true
                    }
                 }
                },
            tooltip() {
                if (hasAchievement('sa', 22)) {
                    return "Req: 4e9 PF, without any best RP. (Reward: x1.25 RP)"
                }
                else {
                    return "=XReb (Reward: x1.25 RP)"
                }
            },
        },
        23: {
            name: "e78,000 PF but... (find the catch)",
            done() {
                 if(player.sac.best.lte(1)) {
                    if (player.points.gte("e78000")) {
                        return true
                    }
                 }
                },
            tooltip() {
                if (hasAchievement('sa', 23)) {
                    return "Req: e78e3 PF, with less than 2 Sacrifice. (Reward: x1.2 MP)"
                }
                else {
                    return "e78000 point fragments. (Reward: x1.2 MP)"
                }
            },
            unlocked() {
                return hasMilestone("sac", 1)
            }
        },
        24: {
            name: "It's just e250 higher. What's the big deal?",
            done() {
                if (!(hasChallenge('sac', 13))) {
                    if (inChallenge("sac", 13)) {
                        if (player.points.gte("e191450")) {
                            return true
                        }
                    }
                 }
                },
            tooltip() {
                if (hasAchievement('sa', 24)) {
                    return "Req: In Sac Challenge 3, without completing it before, get e191,450 PF. (Reward: x1.1 Energy)"
                }
                else {
                    return "soCmething3. (Reward: x1.1 Energy)"
                }
            },
            unlocked() {
                return hasMilestone("sac", 1)
            }
        },
        25: {
            name: ".--- ..- ... - / ... - .- .-.. .-.. / ... ..- .--. .-. . -- .",
            done() {
                if(player.s.best.lte(0)) {
                   if (player.points.gte("e152980000")) {
                       return true
                   }
                }
            },
            tooltip() {
                if (hasAchievement('sa', 25)) {
                    return "Req: Get e152,980,000 PF, without any supreme (Reward: x1.04 SP)"
                }
                else {
                    return "Morse Code (Reward: x1.04 SP)"
                }
            },
            unlocked() {
                return hasMilestone("sac", 30)
            }
        },
        26: {
            name: "Something to do with DS3, well, we gotta wait and see",
            done() {
                if(!(hasUpgrade('prestige', 55))) {
                   if (player.points.gte("e388100000")) {
                       return true
                   }
                }
            },
            tooltip() {
                if (hasAchievement('sa', 26)) {
                    return "Req: Before Getting Pres Upg 55, get e388.1e6 PF. (Reward: x1.05 SP)"
                }
                else {
                    return " (Reward: x1.05 SP)"
                }
            },
            unlocked() {
                return hasMilestone("sac", 30)
            }
        },
        31: {
            name: "How many? So fast?!",
            done() {
                if(!(hasChallenge('m', 11))) {
                    if (player.m.points.gte(5e27)) {
                        return true
                    }
                }
                if (hasMilestone("era", 1)) {
                    return true
                }
            },
            tooltip() {
                if (hasAchievement('sa', 31)) {
                    return "Get 5Oc Mastery Points without completing the Mastery Challenge [OR GET ERA 1] (Reward: x1.05 Mastery Points)"
                }
                else {
                    return "Hint: Get a ton of MaP before you complete MC1...(Reward: x1.05 Mastery Points)"
                }
            },
            unlocked() {
                return (hasMilestone("sac", 40) || inChallenge("m", 11))
            }
        },
        32: {
            name: "Stall before Era Layer.",
            done() {
                 if(!(player.era.points.gte(1))) {
                    if (player.points.gte("e29245225e6")) {
                        return true
                    }
                 }
                 if (hasAchievement("a", 243)) {
                    return true
                 }
                },
            tooltip() {
                if (hasAchievement('sa', 32)) {
                    return "Get e29,245,225e6 PF before Era 1 (Reward: x1.04 Era Crystals)"
                }
                else {
                    return "It is also High Endgame in v2.5! (Reward: x1.04 Era Crystals)"
                }
            },
            unlocked() {
                return hasMilestone("sac", 40)
            }
        },
        33: {
            name: "Low Endgame [Changes Every Update]",
            done() {
                   if (player.bacteria.maxsp.gte(10) && (player.bacteria.fastestreset < 20)) {
                       return true
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 33)) {
                    return "Congrats! You have reached low endgame at least once. (Reward: x1.02 Era Crystals)"
                }
                else {
                    return "Reach Low Endgame (Requires maxSP to be above/equal to 10 and fastest bacteria reset to be below a certain time). (Reward: x1.02 Era Crystals)"
                }
            },
        },
        34: {
            name: "Endgame [Changes Every Update]",
            done() {
                   if (player.bacteria.maxsp.gte(11) && (player.bacteria.fastestreset < 7)) {
                       return true
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 34)) {
                    return "Congrats! You have reached endgame at least once. (Reward: x1.04 Era Crystals, x1.02 Mastery Points)"
                }
                else {
                    return "Reach Endgame (Requires maxSP to be above/equal to 11 and fastest bacteria reset to be below a certain time). (Reward: x1.04 Era Crystals, x1.02 Mastery Points)"
                }
            },
        },
        35: {
            name: "High Endgame [Changes Every Update]",
            done() {
                   if (player.bacteria.maxsp.gte(11) && (player.bacteria.fastestreset < 5) && (player.bacteria.points.gte(5e7))) {
                       return true
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 35)) {
                    return "Congrats! You have reached High Endgame at least once. (Reward: x1.07 Era Crystals, x1.06 Mastery Points, x1.01 Cell Base Multiplier)"
                }
                else {
                    return "Reach High Endgame (Requires maxSP to be above/equal to 11 with a certain amount of bacteria and fastest bacteria reset to be below a certain time). (Reward: x1.07 Era Crystals, x1.06 Mastery Points, x1.01 Cell Base Multiplier)"
                }
            },
        },
        36: {
            name: "True Endgame [Changes Every Update]",
            done() {
                   if (player.bacteria.maxsp.gte(12) && (player.bacteria.fastestreset < 3) && (player.bacteria.points.gte(2e8))) {
                       return true
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 36)) {
                    return "Congrats! You have reached True endgame at least once. This was the best endgame tier (Reward: x1.1 Era Crystals, x1.07 Mastery Points, x1.04 Cell Base Multiplier, x1.02 Era Fragments [AFTER NERF])"
                }
                else {
                    return "Reach True Endgame (Requires maxSP to be above/equal to 12 with a certain amount of bacteria and fastest bacteria reset to be below a certain time). (Reward: x1.1 Era Crystals, x1.07 Mastery Points, x1.04 Cell Base Multiplier, x1.02 Era Fragments [AFTER NERF])"
                }
            },
        },
        37: {
            name: "[Wait, how is this possible?] Absolute True Endgame [Changes Every Update]",
            done() {
                   if (player.bacteria.maxsp.gte(13) && (player.bacteria.fastestreset < 2)) {
                       return true
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 36)) {
                    return "Congrats! You have reached Absolute True endgame at least once. This will be the best endgame tier! (Reward: x1.1 Era Fragments before nerf, and this achievement)"
                }
                else {
                    return "Reach Absolute True Endgame (Requires maxSP to be above/equal to 13 and fastest bacteria reset to be below a certain time). (Reward: x1.1 Era Fragments before nerf, and this achievement)"
                }
            },
            unlocked() {
                return hasAchievement("sa", 36)
            }
        },
        41: {
            name: "Overload I",
            done() {
                if(inChallenge('m', 12)) {
                    if (player.points.gte("ee20")) {
                        return true
                    }
                }
            },
            tooltip() {
                if (hasAchievement('sa', 41)) {
                    return "Get ee20 Points in Mastery Challenge 2 (Reward: x1.02 Era Fragments AFTER NERF, x1.05 Era Crystals)"
                }
                else {
                    return "Something x2 Mastery (Reward: x1.02 Era Fragments AFTER NERF, x1.05 Era Crystals)"
                }
            },
            unlocked() {
                return hasMilestone("era", 3)
            }
        },
        42: {
            name: "Overload II",
            done() {
                if(inChallenge('m', 13)) {
                    if (player.m.rngpower.gte(0.616)) {
                        return true
                    }
                }
            },
            tooltip() {
                if (hasAchievement('sa', 42)) {
                    return "Get 0.616 Exponent in Mastery Challenge 3 (Reward: x1.05 Era Fragments AFTER NERF)"
                }
                else {
                    return "What more can I get? (Reward: x1.04 Era Fragments AFTER NERF, x1.1 Cell Softcap Delay)"
                }
            },
            unlocked() {
                return hasMilestone("era", 3)
            }
        },
        43: {
            name: "Can I just buy MAX eras?",
            done() {
                if(player.era.points.eq(0)) {
                    if (player.points.gte("e2.4e22")) {
                        return true
                    }
                }
            },
            tooltip() {
                if (hasAchievement('sa', 43)) {
                    return "Get e2.4e22 PF without any Eras (Reward: x1.02 Era Fragments AFTER NERF and unlock the ability to buy MAX Eras)"
                }
                else {
                    return "no, i dont believe in getting era... (Reward: x1.02 Era Fragments AFTER NERF and unlock the ability to buy MAX Eras)"
                }
            },
            unlocked() {
                return hasMilestone("era", 3)
            }
        },
        44: {
            name: "[RNG SA-1] Rare... but not rare enough!",
            done() {
                 if(player.rng.maxidx >= 16) {
                    return true
                 }
                },
            tooltip() {
                if (hasAchievement('sa', 44)) {
                    return "Get Rare Rarity (ID16). (x1.02 Era Crystals)"
                }
                else {
                    return "(x1.02 Era Crystals)"
                }
            },
            unlocked() {
                return hasMilestone("era", 3)
            }
        },
        45: {
            name: "[RNG SA-2] Karity",
            done() {
                 if(player.rng.maxidx >= 1000) {
                    return true
                 }
                },
            tooltip() {
                if (hasAchievement('sa', 45)) {
                    return "RarityID 1000. (x1.04 Era Crystals)"
                }
                else {
                    return "(x1.04 Era Crystals)"
                }
            },
            unlocked() {
                return hasMilestone("era", 3)
            }
        },
        46: {
            name: "[RNG SA-3] Endarity",
            done() {
                 if(player.rng.maxidx >= 411400) {
                    return true
                 }
                },
            tooltip() {
                if (hasAchievement('sa', 46)) {
                    return "RarityID 411,400. (x1.07 Era Crystals, x1.02 Mastery Points)"
                }
                else {
                    return "(x1.07 Era Crystals, x1.02 Mastery Points)"
                }
            },
            unlocked() {
                return hasMilestone("era", 3)
            }
        },
        111: {
            name: "Reach the nice number",
            done() {
                   if ((player.sa.minigameNum.gte(68.9999)) && (player.sa.minigameNum.lte(69.0001))) {
                       return true
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 111)) {
                    return "nice"
                }
                else {
                    return "Which numbers do you think is nice?"
                }
            },
        },
        112: {
            name: "Reach the leet number",
            done() {
                   if ((player.sa.minigameNum.gte(1336.999)) && (player.sa.minigameNum.lte(1337.001))) {
                        if (hasAchievement("sa", 111)) {
                            return true
                        }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 112)) {
                    return "very nsfw"
                }
                else {
                    return "hint: 4 digits"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 111)) return true
            }
        },
        113: {
            name: "Reach the very nice number",
            done() {
                   if ((player.sa.minigameNum.gte(69419.999)) && (player.sa.minigameNum.lte(69420.001))) {
                    if (hasAchievement("sa", 112)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 113)) {
                    return "very nice (Reward: Add a x69 button)"
                }
                else {
                    return "Which numbers do you think is very nice?"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 112)) return true
            }
        },
        114: {
            name: "Reach the Dragon Ball Z number",
            done() {
                   if ((player.sa.minigameNum.gte(9000.99)) && (player.sa.minigameNum.lte(9001.001))) {
                    if (hasAchievement("sa", 113)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 114)) {
                    return "funny?"
                }
                else {
                    return "It's over ___! (add 1 to it)"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 113)) return true
            }
        },
        115: {
            name: "Reach the Insanity Number (10^69)",
            done() {
                   if ((player.sa.minigameNum.gte(9.999e68)) && (player.sa.minigameNum.lte(1.0001e69))) {
                    if (hasAchievement("sa", 114)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 115)) {
                    return "funny?"
                }
                else {
                    return "now 10^"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 114)) return true
            }
        },
        116: {
            name: "Reach the ULTIMATE LEET Number",
            done() {
                   if ((player.sa.minigameNum.gte("9.99e1336")) && (player.sa.minigameNum.lte("1.01e1337"))) {
                    if (hasAchievement("sa", 115)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 116)) {
                    return "funny? [Reward: get a x911 button and a /3 button]"
                }
                else {
                    return "now 10^"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 115)) return true
            }
        },
        121: {
            name: "Exceeding 10^10",
            done() {
                   if (player.sa.minigameNum.gte(1e10)) {
                       return true
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 121)) {
                    return "a bit big"
                }
                else {
                    return "more"
                }
            },
        },
        122: {
            name: "Exceeding 10^100",
            done() {
                   if (player.sa.minigameNum.gte(1e100)) {
                       return true
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 122)) {
                    return "big"
                }
                else {
                    return "even more"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 121)) return true
            }
        },
        123: {
            name: "Exceeding 10^1,000",
            done() {
                   if (player.sa.minigameNum.gte("1e1000")) {
                       return true
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 123)) {
                    return "very big"
                }
                else {
                    return "way more"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 122)) return true
            }
        },
        124: {
            name: "Exceeding 10^4,000",
            done() {
                   if (player.sa.minigameNum.gte("1e4000")) {
                       return true
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 124)) {
                    return "hugely big (Reward: x1e10 button)"
                }
                else {
                    return "grind"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 123)) return true
            }
        },
        125: {
            name: "Exceeding 10^14,000",
            done() {
                   if (player.sa.minigameNum.gte("1e14000")) {
                       return true
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 125)) {
                    return "insanely big"
                }
                else {
                    return "very grindy"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 124)) return true
            }
        },
        126: {
            name: "Exceeding 10^40,000",
            done() {
                   if (player.sa.minigameNum.gte("1e40000")) {
                       return true
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 126)) {
                    return "insanely big (Reward: x3, /2 button)"
                }
                else {
                    return "grind ^2"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 125)) return true
            }
        },
        131: {
            name: "Reach 207480.25 (829921/4)",
            done() {
                   if ((player.sa.minigameNum.gte(207480.249)) && (player.sa.minigameNum.lte(207480.251))) {
                       return true
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 131)) {
                    return "good job [1/5 HARD]"
                }
                else {
                    return "how do you get below 1?? Hint: Hard achievements require working backwards, and using different operations."
                }
            },
        },
        132: {
            name: "Reach 512.4375 (8199/16)",
            done() {
                   if ((player.sa.minigameNum.gte(512.4374)) && (player.sa.minigameNum.lte(512.4376))) {
                    if (hasAchievement("sa", 131)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 132)) {
                    return "good job [2/5 HARD]"
                }
                else {
                    return "how so specific?"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 131)) return true
            }
        },
        133: {
            name: "Reach 209960100",
            done() {
                   if ((player.sa.minigameNum.gte(209960099)) && (player.sa.minigameNum.lte(209960101))) {
                    if (hasAchievement("sa", 132)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 133)) {
                    return "good job [3/5 HARD] (Reward: x10 button)"
                }
                else {
                    return "how?"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 132)) return true
            }
        },
        134: {
            name: "Reach 82.630 [6sf] (6693/81) {When all previous achievements are done, Unlock The LAST HARD ACHIEVEMENT.}",
            done() {
                if ((player.sa.minigameNum.gte(82.629)) && (player.sa.minigameNum.lte(82.631))) {
                    if (hasAchievement("sa", 133)) {
                        return true
                    }
                }
               },
            tooltip() {
                if (hasAchievement('sa', 134)) {
                    return "good job [4/5 HARD]"
                }
                else {
                    return "how?"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 133)) return true
            }
        },
        135: {
            name: "Reach 1e-200 and lower.",
            done() {
                if (player.sa.minigameNum.lte(1e-200)) {
                    if(hasAchievement("sa", 134) && hasAchievement("sa", 126) && hasAchievement("sa", 116)) {
                        return true
                    }
                }
               },
            tooltip() {
                if (hasAchievement('sa', 135)) {
                    return "good job [ALL HARD COMPLETE], Unlock ^1.01 button, ^0.99 button"
                }
                else {
                    return "how?"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 134) && hasAchievement("sa", 126) && hasAchievement("sa", 116)) return true
            }
        },
        136: {
            name: "Reach 3.029679879579 [some buffer] (Extreme 01/07)",
            done() {
                if ((player.sa.minigameNum.gte(3.02967987)) && (player.sa.minigameNum.lte(3.02967988))) {
                    if (hasAchievement("sa", 146)) {
                        return true
                    }
                }
               },
            tooltip() {
                if (hasAchievement('sa', 136)) {
                    return "good job [Extreme 01]"
                }
                else {
                    return "Hint: 7 buttons [not including =1], usage of ^0.99 needed"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 146)) return true
            }
        },
        141: {
            name: "Even higher (e1e6/ee6)",
            done() {
                   if (player.sa.minigameNum.gte("ee6")) {
                    if (hasAchievement("sa", 135)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 141)) {
                    return "megaly big"
                }
                else {
                    return "straightforward"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 135)) return true
            }
        },
        142: {
            name: "Even higher (e100e9/ee11)",
            done() {
                   if (player.sa.minigameNum.gte("ee11")) {
                    if (hasAchievement("sa", 141)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 142)) {
                    return "supremely big"
                }
                else {
                    return "grind starts"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 141)) return true
            }
        },
        143: {
            name: "Even higher (e100Qt/e1e20)",
            done() {
                   if (player.sa.minigameNum.gte("ee20")) {
                    if (hasAchievement("sa", 142)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 143)) {
                    return "very insanely big (Reward: Unlock ^1.1 button)"
                }
                else {
                    return "long time, isn't it?"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 142)) return true
            }
        },
        144: {
            name: "Even higher (ee50)",
            done() {
                   if (player.sa.minigameNum.gte("ee50")) {
                    if (hasAchievement("sa", 143)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 144)) {
                    return "breaking bounds"
                }
                else {
                    return "passing EEs like nothing"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 143)) return true
            }
        },
        145: {
            name: "Much higher (ee250)",
            done() {
                   if (player.sa.minigameNum.gte("ee250")) {
                    if (hasAchievement("sa", 144)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 145)) {
                    return "breaking bounds"
                }
                else {
                    return "theres more???"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 144)) return true
            }
        },
        146: {
            name: "Insanely High (EE500)",
            done() {
                   if (player.sa.minigameNum.gte("ee500")) {
                    if (hasAchievement("sa", 145)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 146)) {
                    return "now get all titles [Reward: ^2 button!! and /7 and x1.01 PF!!]"
                }
                else {
                    return "straightforward"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 145)) return true
            }
        },
        151: {
            name: "Reach 8.856444797045 [some buffer] (Extreme 02/07)",
            done() {
                if ((player.sa.minigameNum.gte(8.8564447970)) && (player.sa.minigameNum.lte(8.8564447971))) {
                    if (hasAchievement("sa", 136)) {
                        return true
                    }
                }
               },
            tooltip() {
                if (hasAchievement('sa', 151)) {
                    return "nicely done [Extreme 02]. Unlock /10 button"
                }
                else {
                    return "Hint: 1 button, then press and hold a button"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 136)) return true
            }
        },
        152: {
            name: "Reach pi (wait what, pi??) yes, to 15 digits [3.14159265358979] (Extreme 03/07)",
            done() {
                if ((player.sa.minigameNum.gte(3.14159265358979)) && (player.sa.minigameNum.lte(3.1415926535898))) {
                    if (hasAchievement("sa", 151)) {
                        return true
                    }
                }
               },
            tooltip() {
                if (hasAchievement('sa', 152)) {
                    return "nicely done [Extreme 03] Unlock pdx value show up"
                }
                else {
                    return "Hint: Only need 2 unique buttons!"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 151)) return true
            }
        },
        153: {
            name: "Get less than 1.0000000001, and more than 1.000000000001, without using more than 3 pdx.",
            done() {
                if ((player.sa.minigameNum.lte(1.0000000001)) && (player.sa.minigameNum.gte(1.000000000001)) && (player.sa.pdx.lte(3))) {
                    if (hasAchievement("sa", 152)) {
                        return true
                    }
                }
               },
            tooltip() {
                if (hasAchievement('sa', 153)) {
                    return "nicely done [Extreme 04]"
                }
                else {
                    return "Hint: 1 button, then press and hold a button"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 152)) return true
            }
        },
        154: {
            name: "Get less than 1e-1e15",
            done() {
                let MNL = player.sa.minigameNum.layer
                let MNM = player.sa.minigameNum.mag
                if ((MNL >= 2) && (MNM < -15)) {
                    if (hasAchievement("sa", 153)) {
                        return true
                    }
                }
               },
            tooltip() {
                if (hasAchievement('sa', 154)) {
                    return "nicely done [Extreme 05] Unlock ^10 button :)"
                }
                else {
                    return "might take a while"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 153)) return true
            }
        },
        155: {
            name: "Astronomical (ee15e)",
            done() {
                   if (player.sa.minigameNum.gte("ee15000")) {
                    if (hasAchievement("sa", 154)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 155)) {
                    return "insane [unlock: ^1e10 button]"
                }
                else {
                    return "thats crazy [Extreme 06]"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 154)) return true
            }
        },
        156: {
            name: "UTTER INSANITY (ee250e3)",
            done() {
                   if (player.sa.minigameNum.gte("ee250e3")) {
                    if (hasAchievement("sa", 155)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 156)) {
                    return "stupidly insane [unlock: ^e250 button - this button is boosted by button presses!, -0.01 button, x2 PF!!!! wow thats a lot of boosts!!]"
                }
                else {
                    return "who would grind this? [Extreme 07]"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 155)) return true
            }
        },
        161: {
            name: "-Infinity (-1.797693e308, -2^1024)",
            done() {
                   if ((player.sa.minigameNum.gte("-1.797694e308")) && (player.sa.minigameNum.lte("-1.797693e308"))) {
                    if (hasAchievement("sa", 156)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 161)) {
                    return "Row 6: Into the negatives"
                }
                else {
                    return "Negative Error?"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 156)) return true
            }
        },
        162: {
            name: "Get -2284.73015 (Some buffer)",
            done() {
                   if ((player.sa.minigameNum.gte("-2284.73016")) && (player.sa.minigameNum.lte("-2284.73015"))) {
                    if (hasAchievement("sa", 161)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 162)) {
                    return "Wow! You master the +1 at random spots feature. Reward: Gain a *-1 button, and a x5 button."
                }
                else {
                    return "Hint: After getting -1, use 9 buttons. "
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 161)) return true
            }
        },
        163: {
            name: "-3^1000 x 5^1000 [-1.23384e1176] [Exactly 1000 presses of x3 and x5 are required]",
            done() {
                   if ((player.sa.minigameNum.gte("-1.233841e1176")) && (player.sa.minigameNum.lte("-1.2338399e1176"))) {
                    if (hasAchievement("sa", 162)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 163)) {
                    return "That's very precise."
                }
                else {
                    return "Torturous. Hint: Get 3^1000 first, which is exactly 1.322e477, then spam x5"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 162)) return true
            }
        },
        164: {
            name: "We love the x5 very much. (Get -6.003e3882)",
            done() {
                   if ((player.sa.minigameNum.gte("-6.004e3882")) && (player.sa.minigameNum.lte("-6.003e3882"))) {
                    if (hasAchievement("sa", 163)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 164)) {
                    return "AAAAAAA (Unlock the x7 button)"
                }
                else {
                    return "Press the x5 button 5,555 times, and then *-1."
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 162)) return true
            }
        },
        165: {
            name: "Now PUSH. [Get 1ee15e6]",
            done() {
                   if ((player.sa.minigameNum.gte("ee1.5e7"))) {
                    if (hasAchievement("sa", 164)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 165)) {
                    return "Unlock the ^1e5,000 button [also boosted by button presses, albeit at a weaker rate]!"
                }
                else {
                    return "Insane, but flipped, so its super bad"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 164)) return true
            }
        },
        166: {
            name: "NYOOM [Get ee400e6]",
            done() {
                   if ((player.sa.minigameNum.gte("ee400e6"))) {
                    if (hasAchievement("sa", 165)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 166)) {
                    return "Great job for spending ~5 hours on this minigame. Add a new sub-currency and x2 MP."
                }
                else {
                    return "HOW the fk.."
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 165)) return true
            }
        },
        171: {
            name: "Less Button Press 1 (LBP1): Get 207480.25 (829921/4) in less than 4 button presses",
            done() {
                   if ((player.sa.minigameNum.gt(207480.249)) && (player.sa.minigameNum.lt(207480.251)) && (player.sa.bp.lt(4))) {
                    if (hasAchievement("sa", 166)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 171)) {
                    return "Oh, so now you are doing this."
                }
                else {
                    return "Semi-easy Difficulty"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 166)) return true
            }
        },
        172: {
            name: "LBP2: Get 512.4375 (8199/16) in less than 6 button presses",
            done() {
                   if ((player.sa.minigameNum.gt(512.4374)) && (player.sa.minigameNum.lt(512.4376)) && (player.sa.bp.lt(6))) {
                    if (hasAchievement("sa", 171)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (!hasAchievement('sa', 172)) {
                    return "Reward: Add 2 buttons"
                }
                else {
                    return "Medium Difficulty"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 171)) return true
            }
        },
        173: {
            name: "LBP3: Get 209960100 in less than 6 button presses",
            done() {
                   if ((player.sa.minigameNum.gt(209960099)) && (player.sa.minigameNum.lt(209960101)) && (player.sa.bp.lt(6))) {
                    if (hasAchievement("sa", 172)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 173)) {
                    return "Now more complex!"
                }
                else {
                    return "Looks simple at first"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 172)) return true
            }
        },
        174: {
            name: "LBP4: Get 82.630 [5sf] (6693/81) in less than 7 button presses",
            done() {
                   if ((player.sa.minigameNum.gt(82.629)) && (player.sa.minigameNum.lt(82.631)) && (player.sa.bp.lt(7))) {
                    if (hasAchievement("sa", 173)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (!hasAchievement('sa', 174)) {
                    return "Add 2 more buttons :)"
                }
                else {
                    return "Semi-Hard Difficulty"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 173)) return true
            }
        },
        175: {
            name: "LBP5: Get 1.658207 Oc [e27] in less than 7 button presses",
            done() {
                   if ((player.sa.minigameNum.gt(1.658206e27)) && (player.sa.minigameNum.lt(1.658208e27)) && (player.sa.bp.lt(7))) {
                    if (hasAchievement("sa", 174)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 175)) {
                    return "Now you are prepared for the final challenge."
                }
                else {
                    return "Hard Difficulty"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 174)) return true
            }
        },
        176: {
            name: "LBP6: Get 3.5643742e23 in less than 8 button presses",
            done() {
                   if ((player.sa.minigameNum.gt(3.56437415e23)) && (player.sa.minigameNum.lt(3.56437425e23)) && (player.sa.bp.lt(8))) {
                    if (hasAchievement("sa", 175)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 176)) {
                    return "CONGRATS! You finished Minigame Part 5! Unlock Minigame Points (replaces pdx) and the next row of achievements... Also a ^e50e3 button and x2 SP"
                }
                else {
                    return "Very Hard Difficulty"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 175)) return true
            }
        },
        181: {
            name: "Unlock the Minigame Upgrades section.",
            done() {
                   if ((player.sa.minigamePoints.gte(100000))) {
                    if (hasAchievement("sa", 176)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 181)) {
                    return "Now, its time. Go on child, get the highest number!"
                }
                else {
                    return "HOW the fk.."
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 176)) return true
            }
        },
        182: {
            name: "Get 10^^4.",
            done() {
                   if ((player.sa.minigameNum.gte("eee10"))) {
                    if (hasAchievement("sa", 181)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 182)) {
                    return "Continue."
                }
                else {
                    return "HOW the fk.."
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 176)) return true
            }
        },
        183: {
            name: "Get 500,000 Minigame Points.",
            done() {
                   if ((player.sa.minigamePoints.gte(500000))) {
                    if (hasAchievement("sa", 182)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 183)) {
                    return "Go on, there is 20 upgrades."
                }
                else {
                    return "Yes."
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 182)) return true
            }
        },
        184: {
            name: "Get ee5e12.",
            done() {
                   if ((player.sa.minigameNum.gte("ee5e12"))) {
                    if (hasAchievement("sa", 183)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 184)) {
                    return "Continue."
                }
                else {
                    return "Yup, don't get bored."
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 183)) return true
            }
        },
        185: {
            name: "Get 25,000,000 Minigame Points.",
            done() {
                   if ((player.sa.minigamePoints.gte(25e6))) {
                    if (hasAchievement("sa", 184)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 185)) {
                    return "Go on, there is 20 upgrades."
                }
                else {
                    return "Yes."
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 184)) return true
            }
        },
        186: {
            name: "Get eee16.",
            done() {
                   if ((player.sa.minigameNum.gte("eee16"))) {
                    if (hasAchievement("sa", 185)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 186)) {
                    return "Push on! Don't give up! (Reward: x1.02 Mastery Points, x2 Water)"
                }
                else {
                    return "Yup, don't get bored."
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 185)) return true
            }
        },
        191: {
            name: "Get 500,000,000 Minigame Points.",
            done() {
                   if ((player.sa.minigamePoints.gte(500e6))) {
                    if (hasAchievement("sa", 186)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 191)) {
                    return "Let's go!!"
                }
                else {
                    return "Yes. Yes. Yes."
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 186)) return true
            }
        },
        192: {
            name: "Get eee70.",
            done() {
                   if ((player.sa.minigameNum.gte("eee70"))) {
                    if (hasAchievement("sa", 191)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 192)) {
                    return "Push on! Don't give up!"
                }
                else {
                    return "Continue, something's waiting."
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 191)) return true
            }
        },
        193: {
            name: "Get 5B Minigame Points.",
            done() {
                   if ((player.sa.minigamePoints.gte(5e9))) {
                    if (hasAchievement("sa", 192)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 193)) {
                    return "Way to go!"
                }
                else {
                    return "Yes. (repeats it 100 times)"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 192)) return true
            }
        },
        194: {
            name: "Get eee1,000.",
            done() {
                   if ((player.sa.minigameNum.gte("eee1000"))) {
                    if (hasAchievement("sa", 193)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 194)) {
                    return "You're on the express route"
                }
                else {
                    return "To grind or not to grind, that is the question."
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 193)) return true
            }
        },
        195: {
            name: "Get eeee1,000.",
            done() {
                   if ((player.sa.minigameNum.gte("eeee1000"))) {
                    if (hasAchievement("sa", 194)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 195)) {
                    return "Get the 'Infinite Void' title!"
                }
                else {
                    return "Wat, a whole e from the previous achievement?"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 194)) return true
            }
        },
        196: {
            name: "Get e(20)10.",
            done() {
                   if ((player.sa.minigameNum.gte("eeeeeeeeeeeeeeeeeeee10"))) {
                    if (hasAchievement("sa", 195)) {
                        return true
                    }
                   }
               },
            tooltip() {
                if (hasAchievement('sa', 196)) {
                    return "Get the 'Infinite Void' title! (Reward: x1.05 EC, x100 BP-MP, x10 Energy)"
                }
                else {
                    return "Thats the last achievement!"
                }
            },
            unlocked() { 
                if(hasAchievement("sa", 195)) return true
            }
        },
    },
    clickables: {
        // Minigame Savebanks
        1001: {
            title: "Reset Minigame Progress",
            onClick() {
                if(!confirm("Your current minigame progress will be reset! Do this ONLY IF you want to experience Minigame again.")) return;
                if(!confirm("Are you sure? This cannot be undone! This is your final reminder! Your progress will be reset!")) return;
                let tX = ['111', '112', '113', '114', '115', '116', '121', '122', '123', '124', '125', '126', '131', '132', '133', '134', '135', '136', '141', '142', '143', '144', '145', '146', '151', '152', '153', '154', '155', '156', '161', '162', '163', '164', '165', '166', '171', '172', '173', '174', '175', '176', '181', '182', '183', '184', '185', '186', '191', '192', '193', '194', '195', '196']
                let pX = ['111', '112', '113', '114', '115', '116']

                player.sa.minigamePoints = new Decimal(0)
                player.sa.minigameNum = new Decimal(1)
                player.sa.upgrades = []
                player.sa.milestones = []
                
                // Remove all tX values from the array
                player.sa.achievements = player.sa.achievements.filter(x => !tX.includes(x))
            },
            canClick: true,
        },
        1002: {
            title: "First 3 rows of achievements complete",
            onClick() {
                if(!confirm("Your current minigame progress will be reset to first 3 rows of Achievements being completed! Do this if you want to restore your minigame progress after save wipe OR want to experience Minigame again.")) return;
                let tX = ['111', '112', '113', '114', '115', '116', '121', '122', '123', '124', '125', '126', '131', '132', '133', '134', '135', '136', '141', '142', '143', '144', '145', '146', '151', '152', '153', '154', '155', '156', '161', '162', '163', '164', '165', '166', '171', '172', '173', '174', '175', '176', '181', '182', '183', '184', '185', '186', '191', '192', '193', '194', '195', '196']
                let pX = ['111', '112', '113', '114', '115', '116', '121', '122', '123', '124', '125', '126', '131', '132', '133', '134', '135', '136']

                player.sa.minigamePoints = new Decimal(0)
                player.sa.minigameNum = new Decimal(1)
                player.sa.upgrades = []
                player.sa.milestones = []
                // Remove all tX values from the array
                player.sa.achievements = player.sa.achievements.filter(x => !tX.includes(x))

                // Then add pX
                player.sa.achievements.push(...pX)
            },
            canClick: true,
        },
        1003: {
            title: "First 5 rows of achievements complete",
            onClick() {
                if(!confirm("Your current minigame progress will be reset to first 5 rows of Achievements being completed! Do this if you want to restore your minigame progress after save wipe OR want to experience Minigame again.")) return;
                let tX = ['111', '112', '113', '114', '115', '116', '121', '122', '123', '124', '125', '126', '131', '132', '133', '134', '135', '136', '141', '142', '143', '144', '145', '146', '151', '152', '153', '154', '155', '156', '161', '162', '163', '164', '165', '166', '171', '172', '173', '174', '175', '176', '181', '182', '183', '184', '185', '186', '191', '192', '193', '194', '195', '196']
                let pX = ['111', '112', '113', '114', '115', '116', '121', '122', '123', '124', '125', '126', '131', '132', '133', '134', '135', '136', '141', '142', '143', '144', '145', '146', '151', '152', '153', '154', '155', '156']

                player.sa.minigamePoints = new Decimal(0)
                player.sa.minigameNum = new Decimal(1)
                player.sa.upgrades = []
                player.sa.milestones = []
                // Remove all tX values from the array
                player.sa.achievements = player.sa.achievements.filter(x => !tX.includes(x))

                // Then add pX
                player.sa.achievements.push(...pX)
            },
            canClick: true,
        },
        1004: {
            title: "First 7 rows of achievements complete (NOTE: ZERO MINIGAME POINTS)",
            onClick() {
                if(!confirm("Your current minigame progress will be reset to first 7 rows of Achievements being completed! Do this if you want to restore your minigame progress after save wipe OR want to experience Minigame again.")) return;
                let tX = ['111', '112', '113', '114', '115', '116', '121', '122', '123', '124', '125', '126', '131', '132', '133', '134', '135', '136', '141', '142', '143', '144', '145', '146', '151', '152', '153', '154', '155', '156', '161', '162', '163', '164', '165', '166', '171', '172', '173', '174', '175', '176', '181', '182', '183', '184', '185', '186', '191', '192', '193', '194', '195', '196']
                let pX = ['111', '112', '113', '114', '115', '116', '121', '122', '123', '124', '125', '126', '131', '132', '133', '134', '135', '136', '141', '142', '143', '144', '145', '146', '151', '152', '153', '154', '155', '156', '161', '162', '163', '164', '165', '166', '171', '172', '173', '174', '175', '176']

                player.sa.minigamePoints = new Decimal(0)
                player.sa.minigameNum = new Decimal(1)
                player.sa.upgrades = []
                player.sa.milestones = []
                // Remove all tX values from the array
                player.sa.achievements = player.sa.achievements.filter(x => !tX.includes(x))

                // Then add pX
                player.sa.achievements.push(...pX)
            },
            canClick: true,
        },
        1005: {
            title: "First 7 rows of achievements complete WITH 10 MINIGAME UPGRADES (NOTE: Only 100,000 MINIGAME POINTS)",
            onClick() {
                if(!confirm("Your current minigame progress will be reset to first 7 rows of Achievements being completed with 10 Minigame Upgrades! Do this if you want to restore your minigame progress after save wipe OR want to experience Minigame again.")) return;
                let tX = ['111', '112', '113', '114', '115', '116', '121', '122', '123', '124', '125', '126', '131', '132', '133', '134', '135', '136', '141', '142', '143', '144', '145', '146', '151', '152', '153', '154', '155', '156', '161', '162', '163', '164', '165', '166', '171', '172', '173', '174', '175', '176', '181', '182', '183', '184', '185', '186', '191', '192', '193', '194', '195', '196']
                let pX = ['111', '112', '113', '114', '115', '116', '121', '122', '123', '124', '125', '126', '131', '132', '133', '134', '135', '136', '141', '142', '143', '144', '145', '146', '151', '152', '153', '154', '155', '156', '161', '162', '163', '164', '165', '166', '171', '172', '173', '174', '175', '176']

                player.sa.minigamePoints = new Decimal(100000)
                player.sa.minigameNum = new Decimal(1)
                player.sa.upgrades = [11,12,13,14,15,21,22,23,24,25]
                player.sa.milestones = []
                // Remove all tX values from the array
                player.sa.achievements = player.sa.achievements.filter(x => !tX.includes(x))

                // Then add pX
                player.sa.achievements.push(...pX)
            },
            canClick: true,
        },
        1006: {
            title: "First 8 rows of achievements complete WITH ALL MINIGAME UPGRADES (NOTE: Only 100,000 MINIGAME POINTS)",
            onClick() {
                if(!confirm("Your current minigame progress will be reset/advanced to first 8 rows of Achievements being completed with all Minigame upgrades! Do this if you want to restore your minigame progress after save wipe OR want to experience Minigame again.")) return;
                let tX = ['111', '112', '113', '114', '115', '116', '121', '122', '123', '124', '125', '126', '131', '132', '133', '134', '135', '136', '141', '142', '143', '144', '145', '146', '151', '152', '153', '154', '155', '156', '161', '162', '163', '164', '165', '166', '171', '172', '173', '174', '175', '176', '181', '182', '183', '184', '185', '186', '191', '192', '193', '194', '195', '196']
                let pX = ['111', '112', '113', '114', '115', '116', '121', '122', '123', '124', '125', '126', '131', '132', '133', '134', '135', '136', '141', '142', '143', '144', '145', '146', '151', '152', '153', '154', '155', '156', '161', '162', '163', '164', '165', '166', '171', '172', '173', '174', '175', '176', '181', '182', '183', '184', '185', '186']

                player.sa.minigamePoints = new Decimal(100000)
                player.sa.minigameNum = new Decimal(1)
                player.sa.upgrades = [11,12,13,14,15,21,22,23,24,25,31,32,33,34,35,41,42,43,44,45]
                player.sa.milestones = []
                // Remove all tX values from the array
                player.sa.achievements = player.sa.achievements.filter(x => !tX.includes(x))

                // Then add pX
                player.sa.achievements.push(...pX)
            },
            canClick: true,
        },
        1007: {
            title: "ALL rows of achievements complete WITH ALL MINIGAME UPGRADES, 5 MINIGAME MILESTONES (NOTE: Only 100,000 MINIGAME POINTS)",
            onClick() {
                if(!confirm("Your current minigame progress will be reset/advanced to ALL rows of Achievements being completed with all Minigame upgrades and 5 Minigame Milestones! Do this if you want to restore your minigame progress after save wipe OR want to experience Minigame again.")) return;
                let tX = ['111', '112', '113', '114', '115', '116', '121', '122', '123', '124', '125', '126', '131', '132', '133', '134', '135', '136', '141', '142', '143', '144', '145', '146', '151', '152', '153', '154', '155', '156', '161', '162', '163', '164', '165', '166', '171', '172', '173', '174', '175', '176', '181', '182', '183', '184', '185', '186', '191', '192', '193', '194', '195', '196']
                let pX = ['111', '112', '113', '114', '115', '116', '121', '122', '123', '124', '125', '126', '131', '132', '133', '134', '135', '136', '141', '142', '143', '144', '145', '146', '151', '152', '153', '154', '155', '156', '161', '162', '163', '164', '165', '166', '171', '172', '173', '174', '175', '176', '181', '182', '183', '184', '185', '186', '191', '192', '193', '194', '195', '196']
                let mX = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16']
                let gX = ['1', '2', '3', '4', '5']

                player.sa.minigamePoints = new Decimal(100000)
                player.sa.minigameNum = new Decimal(10)
                player.sa.minigameNum.layer = 30000
                player.sa.upgrades = [11,12,13,14,15,21,22,23,24,25,31,32,33,34,35,41,42,43,44,45]
                player.sa.milestones = []
                // Remove all tX values from the array
                player.sa.achievements = player.sa.achievements.filter(x => !tX.includes(x))

                // Then add pX
                player.sa.achievements.push(...pX)

                // Then add gX
                player.sa.milestones.push(...gX)
            },
            canClick: true,
        },
        1008: {
            title: "ALL rows of achievements complete WITH ALL MINIGAME UPGRADES, 11 MINIGAME MILESTONES (NOTE: Only 100,000 MINIGAME POINTS)",
            onClick() {
                if(!confirm("Your current minigame progress will be reset/advanced to ALL rows of Achievements being completed with all Minigame upgrades and 11 Minigame Milestones! Do this if you want to restore your minigame progress after save wipe")) return;
                let tX = ['111', '112', '113', '114', '115', '116', '121', '122', '123', '124', '125', '126', '131', '132', '133', '134', '135', '136', '141', '142', '143', '144', '145', '146', '151', '152', '153', '154', '155', '156', '161', '162', '163', '164', '165', '166', '171', '172', '173', '174', '175', '176', '181', '182', '183', '184', '185', '186', '191', '192', '193', '194', '195', '196']
                let pX = ['111', '112', '113', '114', '115', '116', '121', '122', '123', '124', '125', '126', '131', '132', '133', '134', '135', '136', '141', '142', '143', '144', '145', '146', '151', '152', '153', '154', '155', '156', '161', '162', '163', '164', '165', '166', '171', '172', '173', '174', '175', '176', '181', '182', '183', '184', '185', '186', '191', '192', '193', '194', '195', '196']
                let mX = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16']
                let gX = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11']

                player.sa.minigamePoints = new Decimal(100000)
                player.sa.minigameNum = new Decimal(10)
                player.sa.minigameNum.layer = 2e8
                player.sa.upgrades = [11,12,13,14,15,21,22,23,24,25,31,32,33,34,35,41,42,43,44,45]
                player.sa.milestones = []
                // Remove all tX values from the array
                player.sa.achievements = player.sa.achievements.filter(x => !tX.includes(x))

                // Then add pX
                player.sa.achievements.push(...pX)

                // Then add gX
                player.sa.milestones.push(...gX)
            },
            canClick: true,
        },
        1009: {
            title: "MINIGAME TRUE COMPLETION [MiP set to 100,000]",
            onClick() {
                if(!confirm("Your current minigame progress will be reset/advanced to ALL rows of Achievements being completed with all Minigame upgrades and 16 Minigame Milestones! Do this if you want to restore your minigame progress after save wipe")) return;
                let tX = ['111', '112', '113', '114', '115', '116', '121', '122', '123', '124', '125', '126', '131', '132', '133', '134', '135', '136', '141', '142', '143', '144', '145', '146', '151', '152', '153', '154', '155', '156', '161', '162', '163', '164', '165', '166', '171', '172', '173', '174', '175', '176', '181', '182', '183', '184', '185', '186', '191', '192', '193', '194', '195', '196']
                let pX = ['111', '112', '113', '114', '115', '116', '121', '122', '123', '124', '125', '126', '131', '132', '133', '134', '135', '136', '141', '142', '143', '144', '145', '146', '151', '152', '153', '154', '155', '156', '161', '162', '163', '164', '165', '166', '171', '172', '173', '174', '175', '176', '181', '182', '183', '184', '185', '186', '191', '192', '193', '194', '195', '196']
                let mX = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16']
                let gX = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16']

                player.sa.minigamePoints = new Decimal(100000)
                player.sa.minigameNum = new Decimal(10)
                player.sa.minigameNum.layer = 1e308
                player.sa.upgrades = [11,12,13,14,15,21,22,23,24,25,31,32,33,34,35,41,42,43,44,45]
                player.sa.milestones = []
                // Remove all tX values from the array
                player.sa.achievements = player.sa.achievements.filter(x => !tX.includes(x))

                // Then add pX
                player.sa.achievements.push(...pX)

                // Then add gX
                player.sa.milestones.push(...gX)
            },
            canClick: true,
        },
        11: {
            title(){
                title = notationChooserMinigame(player[this.layer].minigameNum)
                return title
            },
            display() { dis = ""
                if (player.sa.minigameNum.eq(0)) dis = "how"
                if (player.sa.minigameNum.eq(1)) dis = "The Start"
                if (player.sa.minigameNum.eq(2)) dis = "Doing a double (or +1)"
                if (player.sa.minigameNum.eq(10)) dis = "10^Start"
                if (player.sa.minigameNum.eq(10000000000)) dis = "10^10^Start"
                if ((player.sa.minigameNum.gte(0.30102)) && (player.sa.minigameNum.lte(0.30103))) dis = "log(2)"
                if ((player.sa.minigameNum.gte(1.41421)) && (player.sa.minigameNum.lte(1.41422))) dis = "sqrt(2)"
                if ((player.sa.minigameNum.gte(1.61803)) && (player.sa.minigameNum.lte(1.61804))) dis = "The Golden Ratio"
                if ((player.sa.minigameNum.gte(2.71828)) && (player.sa.minigameNum.lte(2.71829))) dis = "e"
                if ((player.sa.minigameNum.gte(3.14159)) && (player.sa.minigameNum.lte(3.1416))) dis = "pi"
                if ((player.sa.minigameNum.gte(6.28318)) && (player.sa.minigameNum.lte(6.28319))) dis = "tau"
                if (player.sa.minigameNum.eq(69)) dis = "nice"
                if (player.sa.minigameNum.eq(100)) dis = "100 years makes a century"
                if (player.sa.minigameNum.eq(365)) dis = "Days in a standard year"
                if (player.sa.minigameNum.eq(404)) dis = "404 ERROR"
                if (player.sa.minigameNum.eq(420)) dis = "not funny"
                if (player.sa.minigameNum.eq(666)) dis = "devil"
                if (player.sa.minigameNum.eq(777)) dis = "lucky"
                if (player.sa.minigameNum.eq(911)) dis = "what's your emergency?"
                if (player.sa.minigameNum.eq(1000)) dis = "The first suffix (K)"
                if (player.sa.minigameNum.eq(1337)) dis = "leet"
                if (player.sa.minigameNum.eq(69420)) dis = "very nice"
                if (player.sa.minigameNum.eq(86400)) dis = "Seconds in a day"
                if (player.sa.minigameNum.eq(31536000)) dis = "Seconds in a year"
                if (player.sa.minigameNum.eq(123456789)) dis = "Every number, 0 to 9"
                if (player.sa.minigameNum.eq(9223372036854775807)) dis = "if you know, you know."
                if (player.sa.minigameNum.eq(new Decimal(10).pow(69))) dis = "10^Nice"
                if (player.sa.minigameNum.eq(new Decimal(2).pow(1024))) dis = "Infinite"
                if (player.sa.minigameNum.eq(new Decimal(2).pow(2).pow(1024))) dis = "Eternal"
                if (player.sa.minigameNum.eq(new Decimal(2).pow(2).pow(2).pow(1024))) dis = "Transcend"
                if (player.sa.minigameNum.eq(new Decimal(2).pow(2).pow(2).pow(2).pow(1024))) dis = "Quantum"
                if (player.sa.minigameNum.gte("1e25")) dis = "Pushing through"
                if (player.sa.minigameNum.gte("1e100")) dis = "Breaking bounds"
                if (player.sa.minigameNum.gte("1e1000")) dis = "Increasing faster"
                if (player.sa.minigameNum.gte("1e10000")) dis = "Order of Exponentiating Magnitude"
                if (player.sa.minigameNum.gte("1e100000")) dis = "Speeding Up"
                if (player.sa.minigameNum.gte("ee6")) dis = "Great."
                if (player.sa.minigameNum.gte("ee8")) dis = "Impressive."
                if (player.sa.minigameNum.gte("ee10")) dis = "Hyperion"
                if (player.sa.minigameNum.gte("ee15")) dis = "Insanity"
                if (player.sa.minigameNum.gte("ee25")) dis = "Super Insanity"
                if (player.sa.minigameNum.gte("ee50")) dis = "Mega Insanity"
                if (player.sa.minigameNum.gte("ee75")) dis = "Giga Insanity"
                if (player.sa.minigameNum.gte("e5.011135425235e19")) dis = "Past the Endgame"
                if (player.sa.minigameNum.gte("ee100")) dis = "Transcending"
                if (player.sa.minigameNum.gte("ee200")) dis = "Transcending Mk.2"
                if (player.sa.minigameNum.gte("ee500")) dis = "Omega"
                if (player.sa.minigameNum.gte("ee1000")) dis = "Epsilon"
                if (player.sa.minigameNum.gte("ee2000")) dis = "Infinite"
                if (player.sa.minigameNum.gte("ee5000")) dis = "Infinite+"
                if (player.sa.minigameNum.gte("ee10000")) dis = "Inter-finite"
                if (player.sa.minigameNum.gte("ee25000")) dis = "Crazed Eternal"
                if (player.sa.minigameNum.gte("ee150000")) dis = "Infinite Eternal"
                if (player.sa.minigameNum.gte("eee6")) dis = "Utter Infinite Eternal"
                if (player.sa.minigameNum.gte("eee7")) dis = "oNlY 1% oF pEoPlE cAn gEt ThIs!"
                if (player.sa.minigameNum.gte("eee8")) dis = "True No-Life"
                if (player.sa.minigameNum.gte("eee10")) dis = "Absolute True No-Life"
                if (player.sa.minigameNum.gte("eee11")) dis = "Eternal No-Life"
                if (player.sa.minigameNum.gte("eee12")) dis = "True Eternal No-Life"
                if (player.sa.minigameNum.gte("eee13")) dis = "Greater-Infinity"
                if (player.sa.minigameNum.gte("eee14")) dis = "Meta-Infinity"
                if (player.sa.minigameNum.gte("eee15")) dis = "Transcending Infinity"
                if (player.sa.minigameNum.gte("eee17")) dis = "Eternity"
                if (player.sa.minigameNum.gte("eee20")) dis = "Supra-Eternity"
                if (player.sa.minigameNum.gte("eee24")) dis = "Greater-Eternity"
                if (player.sa.minigameNum.gte("eee30")) dis = "Meta-Eternity"
                if (player.sa.minigameNum.gte("eee40")) dis = "Transcending Eternity"
                if (player.sa.minigameNum.gte("eee50")) dis = "Reality"
                if (player.sa.minigameNum.gte("eee60")) dis = "Supra-Reality"
                if (player.sa.minigameNum.gte("eee70")) dis = "Greater-Reality"
                if (player.sa.minigameNum.gte("eee85")) dis = "Meta-Reality"
                if (player.sa.minigameNum.gte("eee100")) dis = "Transcending Reality"
                if (player.sa.minigameNum.gte("eee150")) dis = "Infinite Reality"
                if (player.sa.minigameNum.gte("eee200")) dis = "Eternal Reality"
                if (player.sa.minigameNum.gte("eee250")) dis = "Infinite Eternal Reality"
                if (player.sa.minigameNum.gte("eee500")) dis = "Infinite Eternal Transcending Reality"
                if (player.sa.minigameNum.gte("eee1000")) dis = "Dimensional"
                if (player.sa.minigameNum.gte("eee1500")) dis = "Greater-Dimensional"
                if (player.sa.minigameNum.gte("eee5000")) dis = "Multi-Dimensional"
                if (player.sa.minigameNum.gte("eeee4")) dis = "Mega-Dimensional"
                if (player.sa.minigameNum.gte("eeee5")) dis = "Ultra-Dimensional"
                if (player.sa.minigameNum.gte("eeee6")) dis = "Meta-Dimensional"
                if (player.sa.minigameNum.gte("eeee9")) dis = "Transcending-Dimensional"
                if (player.sa.minigameNum.gte("eeee15")) dis = "Infinite Dimensional"
                if (player.sa.minigameNum.gte("eeee40")) dis = "Eternal Dimensional"
                if (player.sa.minigameNum.gte("eeee100")) dis = "Reality Dimensional"
                if (player.sa.minigameNum.gte("eeee500")) dis = "I.E.R. Dimensional"
                if (player.sa.minigameNum.gte("eeeee6")) dis = "T.I.E.R. Dimensional"
                if (player.sa.minigameNum.gte("eeeee9")) dis = "M.T.I.E.R. Dimensional"
                if (player.sa.minigameNum.gte("eeeee15")) dis = "S.M.T.I.E.R. Dimensional"
                if (player.sa.minigameNum.gte("eeeeee3")) dis = "U.S.M.T.I.E.R. Dimensional"
                if (player.sa.minigameNum.gte("eeeeee10")) dis = "A.T.U.S.M.T.I.E.R Dimensional"
                if (player.sa.minigameNum.gte("eeeeee100")) dis = "C.A.T.U.I.S.M.T.I.E.R. Dimensional"
                if (player.sa.minigameNum.gte("eeeeeee10")) dis = "C.A.T.H.U.I.S.M.T.I.E.R. Dimensional"
                if (player.sa.minigameNum.layer > 10) dis = "Void"
                if (player.sa.minigameNum.layer > 50) dis = "Vast Void"
                if (player.sa.minigameNum.layer > 250) dis = "Boundless Void"
                if (player.sa.minigameNum.layer > 1000) dis = "Endless Void"
                if (player.sa.minigameNum.layer > 3000) dis = "Unlimited Void"
                if (player.sa.minigameNum.layer > 10000) dis = "Immense Void"
                if (player.sa.minigameNum.layer > 50000) dis = "Infinite Void"
                if (player.sa.minigameNum.layer > 200000) dis = "Infinite Vast Void"
                if (player.sa.minigameNum.layer > 1000000) dis = "Eternal Void"
                if (player.sa.minigameNum.layer > 3e6) dis = "Eternal Vast Void"
                if (player.sa.minigameNum.layer > 10e6) dis = "Infinite Eternal Void"
                if (player.sa.minigameNum.layer > 50e6) dis = "Transcending Void"
                if (player.sa.minigameNum.layer > 300e6) dis = "Transcending Vast Void"
                if (player.sa.minigameNum.layer > 2e9) dis = "Transcending Infinite Void"
                if (player.sa.minigameNum.layer > 1e10) dis = "Transcending Eternal Void"
                if (player.sa.minigameNum.layer > 1e12) dis = "Transcending Infinite Eternal Void"
                if (player.sa.minigameNum.layer > 1e14) dis = "Transcending Infinite Eternal Vast Void"
                if (player.sa.minigameNum.layer > 1e16) dis = "Transcending Infinite Eternal Unlimited Vast Void"
                if (player.sa.minigameNum.layer > 1e18) dis = "Reality Void"
                if (player.sa.minigameNum.layer > 1e19) dis = "Reality Vast Void"
                if (player.sa.minigameNum.layer > 1e21) dis = "Reality Infinite Void"
                if (player.sa.minigameNum.layer > 1e23) dis = "Reality Eternal Void"
                if (player.sa.minigameNum.layer > 1e25) dis = "Reality Infinite Eternal Void"
                if (player.sa.minigameNum.layer > 1e26) dis = "Reality Infinite Eternal Vast Void"
                if (player.sa.minigameNum.layer > 1e28) dis = "Reality Transcending Void"
                if (player.sa.minigameNum.layer > 1e29) dis = "Reality Transcending Vast Void"
                if (player.sa.minigameNum.layer > 1e32) dis = "Reality Transcending Infinite Void"
                if (player.sa.minigameNum.layer > 1e33) dis = "Reality Transcending Eternal Void"
                if (player.sa.minigameNum.layer > 1e35) dis = "Reality Transcending Infinite Eternal Void"
                if (player.sa.minigameNum.layer > 1e36) dis = "Reality Transcending Infinite Eternal Vast Void"
                if (player.sa.minigameNum.layer > 1e39) dis = "Reality Transcending Infinite Eternal Endless Vast Void"
                if (player.sa.minigameNum.layer > 1e42) dis = "Reality Transcending Infinite Eternal Endless Unlimited Vast Void"
                if (player.sa.minigameNum.layer > 1e45) dis = "Beyond Reality Transcending Infinite Eternal Endless Unlimited Vast Void (BRTIEEUV Void)"
                if (player.sa.minigameNum.layer > 1e48) dis = "Ultra BRTIEEUV Void"
                if (player.sa.minigameNum.layer > 1e51) dis = "Supreme BRTIEEUV Void"
                if (player.sa.minigameNum.layer > 1e55) dis = "Infinite BRTIEEUV Void"
                if (player.sa.minigameNum.layer > 1e60) dis = "Transcending BRTIEEUV Void"
                if (player.sa.minigameNum.layer > 1e65) dis = "Reality BRTIEEUV Void"
                if (player.sa.minigameNum.layer > 1e70) dis = "Beyond Reality Transcending Infinite Eternal Supreme (BRTIES) BRTIEEUV Void"
                if (player.sa.minigameNum.layer > 1e75) dis = "BRTIES^2 BRTIEEUV Void"
                if (player.sa.minigameNum.layer > 1e82) dis = "BRTIES^5 BRTIEEUV Void"
                if (player.sa.minigameNum.layer > 1e90) dis = "BRTIES^100 BRTIEEUV Void"
                if (player.sa.minigameNum.layer > 1e100) dis = "BRTIES BRTIEEUV Void (Myriad-Stacked!)"
                if (player.sa.minigameNum.layer > 1e110) dis = "BRTIES BRTIEEUV Void (Alpha-Stacked!)"
                if (player.sa.minigameNum.layer > 1e120) dis = "BRTIES BRTIEEUV Void (Omega-Stacked!)"
                if (player.sa.minigameNum.layer > 1e140) dis = "BRTIES BRTIEEUV Void (Infini-Stacked!)"
                if (player.sa.minigameNum.layer > 1e150) dis = "BRTIES BRTIEEUV Void (Absolute Infini-Stacked!)"
                if (player.sa.minigameNum.layer > 1e160) dis = "BRTIES BRTIEEUV Void (True Absolute Infini-Stacked!)"
                if (player.sa.minigameNum.layer > 1e180) dis = "BRTIES BRTIEEUV Void (True Absolute Infini-Stacked!) [TIER II]"
                if (player.sa.minigameNum.layer > 1e200) dis = "BRTIES BRTIEEUV Void (True Absolute Infini-Stacked!) [TETR II]"
                if (player.sa.minigameNum.layer > 1e220) dis = "BRTIES BRTIEEUV Void (True Absolute Infini-Stacked!) [PENT II]"
                if (player.sa.minigameNum.layer > 1e240) dis = "BRTIES BRTIEEUV Void (True Absolute Infini-Stacked!) [HYPR II]"
                if (player.sa.minigameNum.layer > 1e260) dis = "BRTIES BRTIEEUV Void (True Absolute Infini-Stacked!) [SAC II]"
                if (player.sa.minigameNum.layer > 1e280) dis = "BRTIES BRTIEEUV Void (True Absolute Infini-Stacked!) [ERA II]"
                if (player.sa.minigameNum.layer > 1e300) dis = "BRTIES BRTIEEUV Void (True Absolute Infini-Stacked!) [ERA 100]"
                if (player.sa.minigameNum.layer > 1e308) dis = "BRTIES BRTIEEUV Void (True Absolute Infini-Stacked!) [INFINITE-TIER]"
                if (player.sa.minigameNum.lt(0)) dis = "negative?"
                if (player.sa.minigameNum.lt("-1e10")) dis = "big negative"
                if (player.sa.minigameNum.lt("-e100")) dis = "nega-megative"
                if (player.sa.minigameNum.lt("-ee6")) dis = "nega-hypertive"
                if (player.sa.minigameNum.lt("-eee2")) dis = "negodtive"
                if (player.sa.minigameNum.lt("-eee4")) dis = "negativextreme"
                if (player.sa.minigameNum.lt("-eee10")) dis = "negodtivextremega"
                if (player.sa.minigameNum.lt("-eee25")) dis = "negodtivextremegabsolute"
                return dis
            },
            style() {return {
                'width': '267px',
            }},
            canClick() {return false},
        },
        12: {
            title(){
                if (hasAchievement("sa", 176)) {
                    title = notationChooser(player[this.layer].minigamePoints) + " Minigame Points"
                } else {
                    title = notationChooser(player[this.layer].pdx) + " pdx"
                }
                return title
            },
            display() { 
                if (hasAchievement("sa", 176)) {
                    dis = "Minigame Points are given when you press certain buttons. The gain of Minigame Points can be seen in the subtab 'Minigame Points and Upgrades'."
                } else {dis = "A new feature, pdx, has appeared. PDX is gained by clicking the divide buttons. Some clickables needs you to stay below a certain pdx. /3 and /7: +1 pdx. /2: +3 pdx. /10: +10 pdx"}
                return dis
            },
            unlocked() {return hasAchievement("sa", 151)},
            canClick() {return false},
        },
        13: {
            title(){
                title = notationChooser(player[this.layer].bp) + " button presses"
                return title
            },
            display() { 
                dis = "Any operation gives +1 button press."
                return dis
            },
            unlocked() {return hasAchievement("sa", 166)},
            canClick() {return false},
        },
        14: {
            title: "Minigame Points becomes 50,000; Number layer decreases by 1",
            canClick() {return (!(hasUpgrade("sa", 45)))},
            onClick() {
                player[this.layer].minigameNum.layer = player[this.layer].minigameNum.layer - 1
                player[this.layer].minigamePoints = new Decimal(50000)
            },
            unlocked() {return hasUpgrade("sa", 25)},
        },
        21: {
            title() { return "+1" + (hasAchievement("sa", 176) ? " [" + minigamePointsChangeText(1) + "]" : "") },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.add(1)
                player[this.layer].bp = player[this.layer].bp.add(1)
                if (hasAchievement("sa", 176)) { player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(1).mul(player.sa.minigamePtsMult)) }
            },
            onHold() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.add(1)
                player[this.layer].bp = player[this.layer].bp.add(1)
                if (hasAchievement("sa", 176)) { player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(1).mul(player.sa.minigamePtsMult)) }
            }
        },
        22: {
            title: "x2 [Holding Boost: x2]",
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times(2)
                player[this.layer].bp = player[this.layer].bp.add(1)
            },
            onHold() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times(4)
                player[this.layer].bp = player[this.layer].bp.add(2)
            }
        },
        23: {
            title: "=1",
            canClick() {return player.sa.minigameNum.layer < 5},
            onClick() {
                player[this.layer].minigameNum = decimalOne
                player[this.layer].pdx = new Decimal(0)
                player[this.layer].bp = new Decimal(0)
            },
        },
        24: {
            title() { return "-0.01" + (hasAchievement("sa", 176) ? " [" + minigamePointsChangeText(1) + "]" : "") },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.sub(0.01)
                player[this.layer].bp = player[this.layer].bp.add(1)
                if (hasAchievement("sa", 176)) { player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(1).mul(player.sa.minigamePtsMult)) }
            },
            unlocked() {return hasAchievement("sa", 156)},
            onHold() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.sub(0.01)
                player[this.layer].bp = player[this.layer].bp.add(1)
                if (hasAchievement("sa", 176)) { player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(1).mul(player.sa.minigamePtsMult)) }
            }
        },
        31: {
            title: "x69 [Holding Boost: x2]",
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times(69)
                player[this.layer].bp = player[this.layer].bp.add(1)
            },
            unlocked() {return hasAchievement("sa", 113)},
            onHold() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times(4761)
                player[this.layer].bp = player[this.layer].bp.add(2)
            }
        },
        32: {
            title: "x911 [Holding Boost: x2]",
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times(911)
                player[this.layer].bp = player[this.layer].bp.add(1)
            },
            unlocked() {return hasAchievement("sa", 116)},
            onHold() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times(911 ** 2)
                player[this.layer].bp = player[this.layer].bp.add(2)
            }
        },
        33: {
            title() { return "/3 [Holding Boost: x2" + (hasAchievement("sa", 176) ? "; " + minigamePointsChangeText(2) : "") + "]" },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.div(3)
                player[this.layer].pdx = player[this.layer].pdx.add(1)
                player[this.layer].bp = player[this.layer].bp.add(1)
                if (hasAchievement("sa", 176)) { player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(2).mul(player.sa.minigamePtsMult)) }
            },
            unlocked() {return hasAchievement("sa", 116)},
            onHold() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.div(9)
                player[this.layer].pdx = player[this.layer].pdx.add(2)
                player[this.layer].bp = player[this.layer].bp.add(2)
                if (hasAchievement("sa", 176)) { player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(4).mul(player.sa.minigamePtsMult)) }
            }
        },
        34: {
            title: "x(-1)",
            canClick() {
                if (player.sa.minigameNum.add(1).lte(0)) return false
                return (!(hasMilestone("sa", 17))) && (player.sa.minigameNum.add(1).slog().mag < 3)
            },
            onClick() {
                if (player.sa.minigameNum.add(1).lte(0)) return
                if (player.sa.minigameNum.add(1).slog().mag < 3) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.times(-1)
                    player[this.layer].bp = player[this.layer].bp.add(1)
                }
            },
            unlocked() {return hasAchievement("sa", 162)},
        },
        41: {
            title: "x10^10 [Holding Boost: x2]",
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times("1e10")
                player[this.layer].bp = player[this.layer].bp.add(1)
            },
            unlocked() {return hasAchievement("sa", 124)},
            onHold() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times("1e20")
                player[this.layer].bp = player[this.layer].bp.add(2)
            }
        },
        42: {
            title: "x3 [Holding Boost: x2]",
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times(3)
                player[this.layer].bp = player[this.layer].bp.add(1)
            },
            unlocked() {return hasAchievement("sa", 126)},
            onHold() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times(9)
                player[this.layer].bp = player[this.layer].bp.add(2)
            }
        },
        43: {
            title() { return "/2 [Holding Boost: x2" + (hasAchievement("sa", 176) ? "; " + minigamePointsChangeText(2) : "") + "]" },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.div(2)
                player[this.layer].pdx = player[this.layer].pdx.add(3)
                player[this.layer].bp = player[this.layer].bp.add(1)
                if (hasAchievement("sa", 176)) { player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(2).mul(player.sa.minigamePtsMult)) }
            },
            unlocked() {return hasAchievement("sa", 126)},
            onHold() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.div(4)
                player[this.layer].pdx = player[this.layer].pdx.add(6)
                player[this.layer].bp = player[this.layer].bp.add(2)
                if (hasAchievement("sa", 176)) { player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(4).mul(player.sa.minigamePtsMult)) }
            }
        },
        44: {
            title: "x5 [Holding Boost: x2]",
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times(5)
                player[this.layer].bp = player[this.layer].bp.add(1)
            },
            unlocked() {return hasAchievement("sa", 162)},
            onHold() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times(25)
                player[this.layer].bp = player[this.layer].bp.add(2)
            }
        },
        51: {
            title: "x10 [Holding Boost: x2]",
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times(10)
                player[this.layer].bp = player[this.layer].bp.add(1)
            },
            unlocked() {return hasAchievement("sa", 133)},
            onHold() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times(100)
                player[this.layer].bp = player[this.layer].bp.add(2)
            }
        },
        52: {
            title: "^1.01 [Holding Boost: x3]",
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(1.01)
                    player[this.layer].bp = player[this.layer].bp.add(1)
                }
            },
            unlocked() {return hasAchievement("sa", 135)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(1.01 ** 3)
                    player[this.layer].bp = player[this.layer].bp.add(3)
                }
            }
        },
        53: {
            title() { return "^0.99 [Holding Boost: x2" + (hasUpgrade("sa", 25) ? "; " + minigamePointsChangeText(30) : "") + "]" },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(0.99)
                    player[this.layer].bp = player[this.layer].bp.add(1)
                    if (hasUpgrade("sa", 25)) player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(30).mul(player.sa.minigamePtsMult))
                }
            },
            unlocked() {return hasAchievement("sa", 135)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(0.99 ** 2)
                    player[this.layer].bp = player[this.layer].bp.add(2)
                    if (hasUpgrade("sa", 25)) player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(60).mul(player.sa.minigamePtsMult))
                }
            }
        },
        54: {
            title: "x7 [Holding Boost: x2]",
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times(7)
                player[this.layer].bp = player[this.layer].bp.add(1)
            },
            unlocked() {return hasAchievement("sa", 164)},
            onHold() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times(7 ** 2)
                player[this.layer].bp = player[this.layer].bp.add(2)
            }
        },
        61: {
            title() { return "^1.1 [Holding Boost: x3" + (hasUpgrade("sa", 42) ? "; " + minigamePointsChangeText(1000) : "") + "]" },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(1.1)
                    player[this.layer].bp = player[this.layer].bp.add(1)
                    if (hasUpgrade("sa", 42)) player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(1000).mul(player.sa.minigamePtsMult))
                    
                }
            },
            unlocked() {return hasAchievement("sa", 143)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(1.1 ** 3)
                    player[this.layer].bp = player[this.layer].bp.add(3)
                    if (hasUpgrade("sa", 42)) player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(3000).mul(player.sa.minigamePtsMult))
                }
            }
        },
        62: {
            title: "^2 [Holding Boost: x3]",
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(2)
                    player[this.layer].bp = player[this.layer].bp.add(1)
                }
            },
            unlocked() {return hasAchievement("sa", 146)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(2 ** 3)
                    player[this.layer].bp = player[this.layer].bp.add(3)
                }
            }
        },
        63: {
            title() { return "/7 [Holding Boost: x2" + (hasAchievement("sa", 176) ? "; " + minigamePointsChangeText(2) : "") + "]" },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.div(7)
                player[this.layer].pdx = player[this.layer].pdx.add(1)
                player[this.layer].bp = player[this.layer].bp.add(1)
                if (hasAchievement("sa", 176)) { player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(2).mul(player.sa.minigamePtsMult)) }
            },
            unlocked() {return hasAchievement("sa", 146)},
            onHold() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.div(7 ** 2)
                player[this.layer].pdx = player[this.layer].pdx.add(2)
                player[this.layer].bp = player[this.layer].bp.add(2)
                if (hasAchievement("sa", 176)) { player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(4).mul(player.sa.minigamePtsMult)) }
            }
        },
        64: {
            title() {
                let mipChange = hasUpgrade("sa", 23) ? 5 : hasUpgrade("sa", 15) ? 3 : 0
                return "^1e5,000 [Holding Boost: x3" + (mipChange ? "; " + minigamePointsChangeText(mipChange) : "") + "]"
            },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(new Decimal("e5000").pow(player.sa.bp.div(67676).add(1)))
                    player[this.layer].bp = player[this.layer].bp.add(1)
                    if (hasUpgrade("sa", 23)) {
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(5).mul(player.sa.minigamePtsMult))
                    } else if (hasUpgrade("sa", 15)) {
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(3).mul(player.sa.minigamePtsMult))
                    }
                }
            },
            unlocked() {return hasAchievement("sa", 165)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(new Decimal("e5000").pow(player.sa.bp.div(67676).add(1)).pow(3))
                    player[this.layer].bp = player[this.layer].bp.add(3)
                    if (hasUpgrade("sa", 23)) {
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(15).mul(player.sa.minigamePtsMult))
                    } else if (hasUpgrade("sa", 15)) {
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(9).mul(player.sa.minigamePtsMult))
                    }
                }
            }
        },
        71: {
            title() { return "/10 [Holding Boost: x2" + (hasAchievement("sa", 176) ? "; " + minigamePointsChangeText(2) : "") + "]" },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.div(10)
                player[this.layer].pdx = player[this.layer].pdx.add(10)
                player[this.layer].bp = player[this.layer].bp.add(1)
                if (hasAchievement("sa", 176)) { player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(2).mul(player.sa.minigamePtsMult)) }
            },
            unlocked() {return hasAchievement("sa", 151)},
            onHold() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.div(10 ** 2)
                player[this.layer].pdx = player[this.layer].pdx.add(20)
                player[this.layer].bp = player[this.layer].bp.add(2)
                if (hasAchievement("sa", 176)) { player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(4).mul(player.sa.minigamePtsMult)) }
            }
        },
        72: {
            title: "^10 [Holding Boost: x2]",
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(10)
                    player[this.layer].bp = player[this.layer].bp.add(1)
                }
            },
            unlocked() {return hasAchievement("sa", 154)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(10 ** 2)
                    player[this.layer].bp = player[this.layer].bp.add(2)
                }
            }
        },
        73: {
            title() { return "^1e10 [Holding Boost: x2" + (hasUpgrade("sa", 15) ? "; " + minigamePointsChangeText(1) : "") + "]" },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(1e10)
                    player[this.layer].bp = player[this.layer].bp.add(1)
                    if (hasUpgrade("sa", 15)) player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(1).mul(player.sa.minigamePtsMult))
                }
            },
            unlocked() {return hasAchievement("sa", 155)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(new Decimal(1e10).pow(2))
                    player[this.layer].bp = player[this.layer].bp.add(2)
                    if (hasUpgrade("sa", 15)) player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(2).mul(player.sa.minigamePtsMult))
                }
            }
        },
        74: {
            title() { return "^1e250 (Boosted by Button Presses!) [Holding Boost: x3" + (hasUpgrade("sa", 15) ? "; " + minigamePointsChangeText(3) : "") + "]" },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(new Decimal(1e250).pow(player.sa.bp.div(50000).add(1)))
                    player[this.layer].bp = player[this.layer].bp.add(1)
                    if (hasUpgrade("sa", 15)) player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(3).mul(player.sa.minigamePtsMult))
                }
            },
            unlocked() {return hasAchievement("sa", 156)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(new Decimal(1e250).pow(player.sa.bp.div(50000).add(1)).pow(3))
                    player[this.layer].bp = player[this.layer].bp.add(3)
                    if (hasUpgrade("sa", 15)) player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(9).mul(player.sa.minigamePtsMult))
                }
            }
        },
        81: {
            title: "x13 [Holding Boost: x2]",
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times(13)
                player[this.layer].bp = player[this.layer].bp.add(1)
            },
            unlocked() {return hasAchievement("sa", 172)},
            onHold() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.times(13 ** 2)
                player[this.layer].bp = player[this.layer].bp.add(2)
            }
        },
        82: {
            title() { return "/99 [Holding Boost: x2" + (hasAchievement("sa", 176) ? "; " + minigamePointsChangeText(2) : "") + "]" },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.div(99)
                player[this.layer].bp = player[this.layer].bp.add(1)
                if (hasAchievement("sa", 176)) { player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(2).mul(player.sa.minigamePtsMult)) }
            },
            unlocked() {return hasAchievement("sa", 174)},
            onHold() {
                player[this.layer].minigameNum = player[this.layer].minigameNum.div(99 ** 2)
                player[this.layer].bp = player[this.layer].bp.add(2)
                if (hasAchievement("sa", 176)) { player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(4).mul(player.sa.minigamePtsMult)) }
            }
        },
        83: {
            title: "^3 [Holding Boost: x2]",
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(3)
                    player[this.layer].bp = player[this.layer].bp.add(1)
                }
            },
            unlocked() {return hasAchievement("sa", 174)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(3 ** 2)
                    player[this.layer].bp = player[this.layer].bp.add(2)
                }
            }
        },
        84: {
            title() { return "^0.5 [Holding Boost: x2" + (hasUpgrade("sa", 35) ? "; " + minigamePointsChangeText(100) : "") + "]" },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(0.5)
                    player[this.layer].bp = player[this.layer].bp.add(1)
                    if (hasUpgrade("sa", 35)) player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(100).mul(player.sa.minigamePtsMult))
                }
            },
            unlocked() {return hasAchievement("sa", 172)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(0.5 ** 2)
                    player[this.layer].bp = player[this.layer].bp.add(2)
                    if (hasUpgrade("sa", 35)) player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(200).mul(player.sa.minigamePtsMult))
                }
            }
        },
        91: {
            title() {
                let mipChange = hasUpgrade("sa", 23) ? 3 : hasUpgrade("sa", 15) ? 1 : 0
                return "^1e50,000 [Holding multiplier: x3; " + minigamePointsChangeText(mipChange) + "]"
            },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    let multiplier = hasUpgrade(this.layer, 11) ? 1.5 : 1
                    if (hasUpgrade("sa", 12)) multiplier = multiplier * ((Math.log(player.timePlayed,3)/7)+1)
                    if (hasUpgrade("sa", 13)) multiplier = multiplier * Math.max(player.sa.minigameNum.add(1).slog(), 1)
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(new Decimal(10).pow(new Decimal(50000).mul(multiplier)))
                    player[this.layer].bp = player[this.layer].bp.add(1)
                    if (hasUpgrade("sa", 23)) {
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(3).mul(player.sa.minigamePtsMult))
                    } else if (hasUpgrade("sa", 15)) {
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(1).mul(player.sa.minigamePtsMult))
                    }
                }
            },
            unlocked() {return hasAchievement("sa", 176)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    let multiplier = hasUpgrade(this.layer, 11) ? 4.5 : 3
                    if (hasUpgrade("sa", 12)) multiplier = multiplier * ((Math.log(player.timePlayed,3)/7)+1)
                    if (hasUpgrade("sa", 13)) multiplier = multiplier * Math.max(player.sa.minigameNum.add(1).slog(), 1)
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(new Decimal(10).pow(new Decimal(50000).mul(multiplier)))
                    player[this.layer].bp = player[this.layer].bp.add(1)
                    if (hasUpgrade("sa", 23)) {
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(9).mul(player.sa.minigamePtsMult))
                    } else if (hasUpgrade("sa", 15)) {
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(3).mul(player.sa.minigamePtsMult))
                    }
                }
            }
        },
        92: {
            title() {
                let mipChange = hasUpgrade("sa", 23) ? 1 : hasUpgrade("sa", 15) ? -1 : 0
                return "^1e500,000 [Holding multiplier: x2.5; " + minigamePointsChangeText(mipChange) + "]"
            },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    let multiplier = ((Math.log2(player.timePlayed)/13)+1)
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(new Decimal(10).pow(new Decimal(500000).mul(multiplier)))
                    player[this.layer].bp = player[this.layer].bp.add(1)
                    if (hasUpgrade("sa", 23)) {
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(1).mul(player.sa.minigamePtsMult))
                    } else if (hasUpgrade("sa", 15)) {
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.sub(new Decimal(1).mul(player.sa.minigamePtsMult))
                    }
                }
            },
            unlocked() {return hasUpgrade("sa", 14)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    let multiplier = ((Math.log2(player.timePlayed)/13)+1)
                    player[this.layer].minigameNum = player[this.layer].minigameNum.pow(new Decimal(10).pow(new Decimal(1250000).mul(multiplier)))
                    player[this.layer].bp = player[this.layer].bp.add(2.5)
                    if (hasUpgrade("sa", 23)) {
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.add(new Decimal(2.5).mul(player.sa.minigamePtsMult))
                    } else if (hasUpgrade("sa", 15)) {
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.sub(new Decimal(2.5).mul(player.sa.minigamePtsMult))
                    }
                }
            }
        },
        93: {
            title() { return "^1e1,500,000 [Holding multiplier: x3.5; " + minigamePointsChangeText(-0.25) + "]" },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    if (player[this.layer].minigamePoints.sub(new Decimal(0.25).mul(player.sa.minigamePtsMult)).gt(0)) {
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.sub(new Decimal(0.25).mul(player.sa.minigamePtsMult))
                        let multiplier = ((Math.log(player.timePlayed)/10)+1)
                        multiplier = multiplier * Math.max((Math.log10(player.sa.minigamePoints)-4.5)*3, 1)
                        if (hasUpgrade("sa", 22)) multiplier = multiplier * Math.max(player.points.add(1).slog(), 2)
                        player[this.layer].minigameNum = player[this.layer].minigameNum.pow(new Decimal(10).pow(new Decimal(1500000).mul(multiplier)))
                        player[this.layer].bp = player[this.layer].bp.add(1)
                    }
                }
            },
            unlocked() {return hasUpgrade("sa", 21)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    if (player[this.layer].minigamePoints.sub(new Decimal(0.875).mul(player.sa.minigamePtsMult)).gt(0)) {
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.sub(new Decimal(0.875).mul(player.sa.minigamePtsMult))
                        let multiplier = ((Math.log(player.timePlayed)/10)+1)*3.5
                        multiplier = multiplier * Math.max((Math.log10(player.sa.minigamePoints)-4.5)*3, 1)
                        if (hasUpgrade("sa", 22)) multiplier = multiplier * Math.max(player.points.add(1).slog(), 2)
                        player[this.layer].minigameNum = player[this.layer].minigameNum.pow(new Decimal(10).pow(new Decimal(1500000).mul(multiplier)))
                        player[this.layer].bp = player[this.layer].bp.add(3.5)
                    }
                }
            }
        },
        94: {
            title() { return "^1e10e6 [Holding multiplier: x3; " + minigamePointsChangeText(-0.5) + "]" },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    if (player[this.layer].minigamePoints.sub(new Decimal(0.5).mul(player.sa.minigamePtsMult)).gt(0)) {
                        let multiplier = ((Math.log10(player.timePlayed)/10)+1)
                        multiplier = multiplier * Math.max((Math.log10(player.sa.minigamePoints)-3.5)*0.5, 0.5)
                        multiplier = multiplier * Math.max(player.points.add(1).slog(), 2)
                        multiplier = multiplier * Math.max(player.sa.minigameNum.add(1).slog(), 1)
                        player[this.layer].minigameNum = player[this.layer].minigameNum.pow(new Decimal(10).pow(new Decimal(10e6).mul(multiplier)))
                        player[this.layer].bp = player[this.layer].bp.add(1)
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.sub(new Decimal(0.5).mul(player.sa.minigamePtsMult))
                    }
                }
            },
            unlocked() {return hasUpgrade("sa", 24)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    if (player[this.layer].minigamePoints.sub(new Decimal(1.5).mul(player.sa.minigamePtsMult)).gt(0)) {
                        let multiplier = ((Math.log10(player.timePlayed)/10)+1)*3
                        multiplier = multiplier * Math.max((Math.log10(player.sa.minigamePoints)-3.5)*0.5, 0.5)
                        multiplier = multiplier * Math.max(player.points.add(1).slog(), 2)
                        multiplier = multiplier * Math.max(player.sa.minigameNum.add(1).slog(), 1)
                        player[this.layer].minigameNum = player[this.layer].minigameNum.pow(new Decimal(10).pow(new Decimal(10e6).mul(multiplier)))
                        player[this.layer].bp = player[this.layer].bp.add(3)
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.sub(new Decimal(1.5).mul(player.sa.minigamePtsMult))
                    }
                }
            }
        },
        101: {
            title() { return "^e1e10 [Hold multiplier: x3; " + minigamePointsChangeText(-15) + "]" },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    if (player[this.layer].minigamePoints.sub(new Decimal(15).mul(player.sa.minigamePtsMult)).gt(0)) {
                        let multiplier = Math.max(player.points.add(1).slog(), 2)
                        multiplier = multiplier * Math.max(player.sa.minigameNum.add(1).slog()-0.75, 1)
                        player[this.layer].minigameNum = player[this.layer].minigameNum.pow(new Decimal(10).pow(new Decimal(1e10).mul(multiplier)))
                        player[this.layer].bp = player[this.layer].bp.add(1)
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.sub(new Decimal(15).mul(player.sa.minigamePtsMult))
                    }
                }
            },
            unlocked() {return hasUpgrade("sa", 31)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    if (player[this.layer].minigamePoints.sub(new Decimal(45).mul(player.sa.minigamePtsMult)).gt(0)) {
                        let multiplier = Math.max(player.points.add(1).slog(), 2)*3
                        multiplier = multiplier * Math.max(player.sa.minigameNum.add(1).slog()-0.75, 1)
                        player[this.layer].minigameNum = player[this.layer].minigameNum.pow(new Decimal(10).pow(new Decimal(1e10).mul(multiplier)))
                        player[this.layer].bp = player[this.layer].bp.add(3)
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.sub(new Decimal(45).mul(player.sa.minigamePtsMult))
                    }
                }
            }
        },
        102: {
            title() {
                let mult = 1
                let cost = 25
                let holdmult = hasUpgrade("sa", 34) ? 4 : 2.5
                if (hasUpgrade("sa", 34)) {
                    cost = 10
                    mult *= 4
                    mult *= (Math.max(player.sa.minigameNum.add(1).slog() - 1, 1) / 6) + 1
                }
                if (hasUpgrade("sa", 33)) {
                    mult *= 3
                    mult *= (Math.max(player.points.add(1).slog(), 2) / 20) + 1
                    mult *= (Math.log(player.timePlayed) / 25) + 1
                }
                if (hasUpgrade("sa", 35)) {
                    cost = 4
                    mult *= 5
                    mult *= Math.max((Math.log10(player.sa.minigamePoints) - 3.5) * 0.26, 0.5)
                }
                if (hasUpgrade("sa", 41)) {
                    cost = 1
                    mult *= 8
                }
                let mipChange = minigamePointsChangeText(-cost * mult)
                return "Mag += 0.00005 [Holding multiplier: x" + holdmult + " for Mag increase; +1 Button Press; " + mipChange + "]"
            },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    let mult = 1
                    let cost = 25
                    if (hasUpgrade("sa", 34)) {
                        cost = 10
                        mult = mult * 4
                        mult = mult * (Math.max(player.sa.minigameNum.add(1).slog()-1, 1)/6)+1
                    }
                    if (hasUpgrade("sa", 33)) {
                        mult = mult * 3
                        mult = mult * (Math.max(player.points.add(1).slog(), 2)/20)+1
                        mult = mult * ((Math.log(player.timePlayed)/25)+1)
                    }
                    if (hasUpgrade("sa", 35)) {
                        cost = 4
                        mult = mult * 5
                        mult = mult * (Math.max((Math.log10(player.sa.minigamePoints)-3.5)*0.26, 0.5))
                    }
                    if (hasUpgrade("sa", 41)) {
                        cost = 1
                        mult = mult * 8
                    }
                    if (player[this.layer].minigamePoints.sub(new Decimal(cost).mul(mult).mul(player.sa.minigamePtsMult)).gt(0) && updateMinigameMagnitude(0.00005 * mult)) {
                        player[this.layer].bp = player[this.layer].bp.add(1)
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.sub(new Decimal(cost).mul(mult).mul(player.sa.minigamePtsMult))
                    }
                }
            },
            unlocked() {return hasUpgrade("sa", 32)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    let mult = 1
                    let cost = 25
                    let holdmult = 2.5
                    if (hasUpgrade("sa", 34)) {
                        cost = 10
                        mult = mult * 4
                        mult = mult * (Math.max(player.sa.minigameNum.add(1).slog()-1, 1)/6)+1
                        holdmult = 4
                    }
                    if (hasUpgrade("sa", 33)) {
                        mult = mult * 3
                        mult = mult * (Math.max(player.points.add(1).slog(), 2)/20)+1
                        mult = mult * ((Math.log(player.timePlayed)/25)+1)
                    }
                    if (hasUpgrade("sa", 35)) {
                        cost = 4
                        mult = mult * 5
                        mult = mult * (Math.max((Math.log10(player.sa.minigamePoints)-3.5)*0.26, 0.5))
                    }
                    if (hasUpgrade("sa", 41)) {
                        cost = 1
                        mult = mult * 8
                    }
                    if (player[this.layer].minigamePoints.sub(new Decimal(cost).mul(mult).mul(player.sa.minigamePtsMult)).gt(0) && updateMinigameMagnitude(0.00005 * mult * holdmult)) {
                        player[this.layer].bp = player[this.layer].bp.add(holdmult)
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.sub(new Decimal(cost).mul(mult).mul(player.sa.minigamePtsMult))
                    }
                }
            }
        },
        103: {
            title() {
                let holdmult = hasMilestone("sa", 6) ? 7 : 3
                let clickCost = hasUpgrade("sa", 45) ? 0 : hasUpgrade("sa", 44) ? 250 : hasUpgrade("sa", 43) ? 1000 : 5000
                let holdCost = hasUpgrade("sa", 45) ? 0 : hasUpgrade("sa", 44) ? 250 : hasUpgrade("sa", 43) ? 1500 : 5000
                let layerIncrease = hasMilestone("sa", 9) ? 2 : hasMilestone("sa", 8) ? 1 : 0
                let mipText = minigamePointsChangeText(-clickCost) + (holdCost !== clickCost ? "; hold " + minigamePointsChangeText(-holdCost).replace("MiP/click", "MiP/hold") : "")
                return "Mag *= 1.0001 [Holding multiplier: x" + holdmult + "; points factor uses slog(points)/10 (click: /6); +1 Button Press; " + mipText + (layerIncrease ? "; +" + layerIncrease + " layers" : "") + "]"
            },
            canClick() {return (!(hasMilestone("sa", 17)))},
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    let mult = 1
                    mult = mult * (Math.max(player.sa.minigameNum.add(1).slog()-1, 1)/9)+1
                    mult = mult * (Math.max(player.points.add(1).slog(), 2)/6)+1
                    let cost = 5000
                    if (hasUpgrade("sa", 43)) {
                        cost = 1000
                        mult = mult * 1.5
                    }
                    if (hasUpgrade("sa", 44)) {
                        cost = 250
                        mult = mult * 2.5
                    }
                    if (hasUpgrade("sa", 45)) {
                        cost = 0
                        mult = mult * 7
                    }
                    if (hasMilestone("sa", 1)) mult = mult * 1.2
                    if (hasMilestone("sa", 2)) mult = mult * Math.log10(player.timePlayed)/10*1.2+1
                    if (hasMilestone("sa", 4)) mult = mult * Math.log10(player.sa.minigamePoints)/20+1
                    if (hasMilestone("sa", 4)) mult = mult * 2
                    if (hasMilestone("sa", 3)) mult = mult * (Math.max(player.points.add(1).slog(), 2)/5)+1
                    if (hasMilestone("sa", 3)) mult = mult * 1.5
                    if (hasMilestone("sa", 5)) mult = mult * 3
                    if (hasMilestone("sa", 6)) mult = mult * 2
                    if (hasMilestone("sa", 6)) mult = mult * Math.log10(player.timePlayed)/10*1.2+1
                    if (hasMilestone("sa", 7)) mult = mult * 4
                    if (hasMilestone("sa", 8)) mult = mult * 5
                    if (hasMilestone("sa", 9)) mult = mult * 10
                    if (player[this.layer].minigamePoints.sub(new Decimal(cost).mul(player.sa.minigamePtsMult)).gt(0) && updateMinigameMagnitude(1 + (0.0001 * mult), true)) {
                        player[this.layer].bp = player[this.layer].bp.add(1)
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.sub(new Decimal(cost).mul(player.sa.minigamePtsMult))
                    }
                }
            },
            unlocked() {return hasUpgrade("sa", 42)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    let mult = 1
                    let einc = 0
                    let holdmult = 3
                    mult = mult * (Math.max(player.sa.minigameNum.add(1).slog()-1, 1)/9)+1
                    mult = mult * (Math.max(player.points.add(1).slog(), 2)/10)+1
                    let cost = 5000
                    if (hasUpgrade("sa", 43)) {
                        cost = 1500
                        mult = mult * 1.5
                    }
                    if (hasUpgrade("sa", 44)) {
                        cost = 250
                        mult = mult * 2.5
                    }
                    if (hasUpgrade("sa", 45)) {
                        cost = 0
                        mult = mult * 7
                    }
                    if (hasMilestone("sa", 6)) holdmult = 7
                    if (hasMilestone("sa", 1)) mult = mult * 1.2
                    if (hasMilestone("sa", 2)) mult = mult * Math.log10(player.timePlayed)/10*1.2+1
                    if (hasMilestone("sa", 4)) mult = mult * Math.log10(player.sa.minigamePoints)/20+1
                    if (hasMilestone("sa", 4)) mult = mult * 2
                    if (hasMilestone("sa", 3)) mult = mult * (Math.max(player.points.add(1).slog(), 2)/5)+1
                    if (hasMilestone("sa", 3)) mult = mult * 1.5
                    if (hasMilestone("sa", 5)) mult = mult * 3
                    if (hasMilestone("sa", 6)) mult = mult * 2
                    if (hasMilestone("sa", 6)) mult = mult * Math.log10(player.timePlayed)/10*1.2+1
                    if (hasMilestone("sa", 7)) mult = mult * 4
                    if (hasMilestone("sa", 8)) mult = mult * 5
                    if (hasMilestone("sa", 9)) mult = mult * 10
                    if (hasMilestone("sa", 8)) einc = 1
                    if (hasMilestone("sa", 9)) einc = 2
                    if (player[this.layer].minigamePoints.sub(new Decimal(cost).mul(player.sa.minigamePtsMult)).gt(0) && updateMinigameMagnitude(1 + (0.0001 * mult * holdmult), true)) {
                        player[this.layer].minigameNum.layer = player[this.layer].minigameNum.layer + einc
                        player[this.layer].bp = player[this.layer].bp.add(holdmult)
                        player[this.layer].minigamePoints = player[this.layer].minigamePoints.sub(new Decimal(cost).mul(player.sa.minigamePtsMult))
                    }
                }
            }
        },
        104: {
            title() {
                let holdmult = 3
                if (hasMilestone("sa", 11)) holdmult = 5
                if (hasMilestone("sa", 12)) holdmult = 7
                if (hasMilestone("sa", 13)) holdmult = 8
                if (hasMilestone("sa", 14)) holdmult = 10
                if (hasMilestone("sa", 15)) holdmult = 12
                if (hasMilestone("sa", 16)) holdmult = 18
                return "Layer *= 1 + (1/200K) [Holding multiplier: x" + holdmult + "; MiP/click: 0; cannot click if layer is 1e308]"
            },
            canClick() {
                if (player.sa.minigameNum.layer > 1e308) {
                    return false
                } else {
                    return true
                }
            },
            onClick() {
                if (player[this.layer].minigameNum.gte(0)) {
                    let mult = 1
                    if (hasMilestone("sa", 11)) {
                        mult = mult * (Math.max(player.points.add(1).slog(), 2)/50)+1
                        mult = mult * (Math.max(player.sa.minigamePoints.add(1).slog(), 1)/15)+1
                        mult = mult * 1.8
                    }
                    if (hasMilestone("sa", 12)) mult = mult * 1.5
                    if (hasMilestone("sa", 13)) mult = mult * 1.6
                    if (hasMilestone("sa", 14)) mult = mult * 1.75
                    if (hasMilestone("sa", 15)) mult = mult * 1.2
                    player[this.layer].minigameNum.layer = player[this.layer].minigameNum.layer * (1 + (0.000005 * mult))
                    player[this.layer].bp = player[this.layer].bp.add(1)
                }
            },
            unlocked() {return hasMilestone("sa", 10)},
            onHold() {
                if (player[this.layer].minigameNum.gte(0)) {
                    let mult = 1
                    let holdmult = 3
                    if (hasMilestone("sa", 11)) {
                        mult = mult * (Math.max(player.points.add(1).slog(), 2)/50)+1
                        mult = mult * (Math.max(player.sa.minigamePoints.add(1).slog(), 1)/15)+1
                        mult = mult * 1.8
                        holdmult = 5
                    }
                    if (hasMilestone("sa", 12)) mult = mult * 1.5
                    if (hasMilestone("sa", 12)) holdmult = 7
                    if (hasMilestone("sa", 13)) mult = mult * 1.6
                    if (hasMilestone("sa", 13)) holdmult = 8
                    if (hasMilestone("sa", 14)) holdmult = 10
                    if (hasMilestone("sa", 14)) mult = mult * 1.75
                    if (hasMilestone("sa", 15)) mult = mult * 1.2
                    if (hasMilestone("sa", 15)) holdmult = 12
                    if (hasMilestone("sa", 16)) mult = mult * 6
                    if (hasMilestone("sa", 16)) holdmult = 20
                    player[this.layer].minigameNum.layer = player[this.layer].minigameNum.layer * (1 + (0.000005 * mult * holdmult))
                    player[this.layer].bp = player[this.layer].bp.add(holdmult)
                }
            }
        },

        // superminigame
        201: {
            title: "Unlock the SUPERMINIGAME.",
            canClick() {return (player.rng.maxidx>=1000 && !player.superMinigameUnlocked)},
            onClick() {
                player.sa.superMinigameUnlocked = true
            },
            unlocked() {return (!player.sa.superMinigameUnlocked)},
            style() {
                if (player.rng.maxidx>=1000 && !player.superMinigameUnlocked) {
                    return {
                        'color': '#EFBF04',
                        'font-size': '35px',
                        'height': '400px',
                        'width': '700px',
                    }
                } else {
                    return {
                        'color': 'black',
                        'font-size': '30px',
                        'height': '400px',
                        'width': '700px',
                    }
                }
            },
        },
        202: {
            title(){
                title = "F".repeat(player.sa.fNumber.toNumber()) + notationChooserMinigame(player.sa.baseNum)
                return title
            },
            display() { dis = " Aether"
                predis = ""
                if (player.sa.fNumber.eq(1)) {
                    if (player.sa.baseNum.gte("e350")) predis = "Great"
                    if (player.sa.baseNum.gte("e400")) predis = "Greater"
                    if (player.sa.baseNum.gte("e500")) predis = "Insane"
                    if (player.sa.baseNum.gte("e650")) predis = "Godlike"
                    if (player.sa.baseNum.gte("e800")) predis = "Transcendent"
                    if (player.sa.baseNum.gte("e1000")) predis = "Greater Transcendent"
                    if (player.sa.baseNum.gte("e1250")) predis = "Beyond"
                    if (player.sa.baseNum.gte("e1500")) predis = "Great Beyond"
                    if (player.sa.baseNum.gte("e2000")) predis = "Greater Beyond"
                    if (player.sa.baseNum.gte("e2500")) predis = "Ascended"
                    if (player.sa.baseNum.gte("e3200")) predis = "Insane Ascended"
                    if (player.sa.baseNum.gte("e4000")) predis = "Beyond Ascended"
                    if (player.sa.baseNum.gte("e5000")) predis = "Greater Beyond Ascended"
                    if (player.sa.baseNum.gte("e7000")) predis = "True"
                    if (player.sa.baseNum.gte("e9000")) predis = "True Insane"
                    if (player.sa.baseNum.gte("e10000")) predis = "Greater True Insane"
                    if (player.sa.baseNum.gte("e12000")) predis = "Greater True Insane Beyond"
                    if (player.sa.baseNum.gte("e14000")) predis = "Greater True Godlike Beyond"
                    if (player.sa.baseNum.gte("e16000")) predis = "True Transcended"
                    if (player.sa.baseNum.gte("e18000")) predis = "True Ascended"
                    if (player.sa.baseNum.gte("e20000")) predis = "Beyond True Ascended"
                    if (player.sa.baseNum.gte("e23000")) predis = "Greater Beyond True Ascended"
                    if (player.sa.baseNum.gte("e26000")) predis = "True Transcended-Ascended"
                    if (player.sa.baseNum.gte("e30000")) predis = "Beyond True Transcended-Ascended"
                    if (player.sa.baseNum.gte("e35000")) predis = "Godlike True Transcended-Ascended"
                    if (player.sa.baseNum.gte("e40000")) predis = "Beyond Godlike True Transcended-Ascended"
                    if (player.sa.baseNum.gte("e44000")) predis = "Greater Beyond Godlike True Transcended-Ascended"
                    if (player.sa.baseNum.gte("e50000")) predis = "Absolution"
                }
                return predis + dis
            },
            style() {return {
                'width': '267px',
            }},
            unlocked() {return player.sa.superMinigameUnlocked},
            canClick() {return false},
        },
        251: {
            title: "F amount * 1.002 [Hold Multiplier: x5]",
            canClick() {return true},
            onClick() {
                player.sa.baseNum = player.sa.baseNum.mul(1.002)
            },
            unlocked() {return player.sa.superMinigameUnlocked},
            onHold() {
                player.sa.baseNum = player.sa.baseNum.mul(new Decimal(1.002).pow(5))
                player[this.layer].bp = player[this.layer].bp.add(5)
            }
        },
        301: {
            title(){
                title = "Dice Rolling Simulator"
                return title
            },
            display() { dis = "TBA"
                return "Roll: " + dis
            },
            style() {return {
                'width': '267px',
            }},
            unlocked() {return player.sa.superMinigameUnlocked},
            canClick() {return false},
        },
    },
    upgrades: {
        11: {
            title: "MiUp 1: Passive Numbers?",
            description: "Multiply the exponent of the ^e50e3 button by 1.5, and add passive generation. Passive Generation: Every 1.0 seconds, ^e200e3 the Number.",
            cost: new Decimal("ee1.2e9"),
            currencyDisplayName: "Number",
            currencyInternalName: "minigameNum",
            currencyLayer: "sa",
            unlocked() {return (hasAchievement("sa", 176) && player.sa.minigamePoints.gte(100000))}
        },
        12: {
            title: "MiUp 2: I want you to play more.",
            description: "Multiply the exponent of the ^e50e3 button based on your playtime.",
            cost: new Decimal("ee3e9"),
            currencyDisplayName: "Number",
            currencyInternalName: "minigameNum",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 11) && player.sa.minigamePoints.gte(100000))}
        },
        13: {
            title: "MiUp 3: Numbered Number",
            description: "Multiply the exponent of the ^e50e3 button based on your Number. Also, passive generation increases to Every 0.90 seconds, ^e1.8e6 Number.",
            cost: new Decimal("ee1e10"),
            currencyDisplayName: "Number",
            currencyInternalName: "minigameNum",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 12) && player.sa.minigamePoints.gte(100000))}
        },
        14: {
            title: "MiUp 4: Finally, a new button!",
            description: "Unlock a new ^e500e3 button. MU2 affects it at a decreasing rate while MU3 does not affect it.",
            cost: new Decimal("ee3.5e10"),
            currencyDisplayName: "Number",
            currencyInternalName: "minigameNum",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 13) && player.sa.minigamePoints.gte(100000))}
        },
        15: {
            title: "MiUp 5: Minigame Points Renaissance",
            description: "x2.25 Minigame Points. Also, unlock more buttons for Minigame Points (shown on top)",
            cost: new Decimal("ee8e10"),
            currencyDisplayName: "Number",
            currencyInternalName: "minigameNum",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 14) && player.sa.minigamePoints.gte(100000))}
        },
        21: {
            title: "MiUp 6: Minigame Number",
            description: "x5 Minigame Points when below 100,000. x3 Minigame Points when below 1,000,000. Unlock a new ^e1.5e6 button. MU2 affects it at a reduced rate and Minigame Points affect it. Passive generation increases to Every 0.75 seconds, ^e10e6 Number. [-0.25 MiP per press!]",
            cost: new Decimal("267000"),
            currencyDisplayName: "Minigame Points",
            currencyInternalName: "minigamePoints",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 15) && player.sa.minigamePoints.gte(100000))}
        },
        22: {
            title: "MiUp 7: Point Fragment-Number",
            description: "Point Fragments affect the ^e1.5e6 button and Minigame Points at a low rate. [NEXT UP REQUIRES eee12 Minigame Number to Unlock]",
            cost: new Decimal("ee3.5e11"),
            currencyDisplayName: "Number",
            currencyInternalName: "minigameNum",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 21) && player.sa.minigamePoints.gte(100000))}
        },
        23: {
            title: "MiUp 8: Minigame Points Insanity",
            description: "x3 MiP when below 10M. ^e5000 to ^e500e3 buttons +2 MiP per. Passive Gen increases to Every 0.60 seconds, ^e40e6 Number. [Cost ee1e12 Number and 1M Minigame Points]",
            cost: new Decimal(1e6),
            currencyDisplayName: "Minigame Points",
            currencyInternalName: "minigamePoints",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 22) && player.sa.minigamePoints.gte(100000) && player.sa.minigameNum.gte("ee1e12"))}
        },
        24: {
            title: "MiUp 9: Well, that's a big jump.",
            description: "x2.9 MiP. Also, passively generate 3 MiP every 0.50 seconds. Unlock a new ^e10e6 Button! MU2, Minigame Points, Point Fragments and Number affect it. [-0.50 MiP per press!] Passive gen increases to Every 0.50 seconds, ^e500e6 Number.",
            cost: new Decimal(5e6),
            currencyDisplayName: "Minigame Points",
            currencyInternalName: "minigamePoints",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 23) && player.sa.minigamePoints.gte(100000))}
        },
        25: {
            title: "MiUp 10: Minigame Points Supremacy",
            description: "The ^0.99 button now has +30 minigame points... and x5 minigame points. Also x5 the passive gen MiP amount :) Add a new button to facilitate MiP going below 0",
            cost: new Decimal("ee2.3e13"),
            currencyDisplayName: "Number",
            currencyInternalName: "minigameNum",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 24) && player.sa.minigamePoints.gte(100000))}
        },
        31: {
            title: "MiUp 11: Big boost, big nerf",
            description: "Adds a new ^ee10 button. This button is boosted by PF and Number only. It decreases your MiP by 15 every press...",
            cost: new Decimal(140e6),
            currencyDisplayName: "Minigame Points",
            currencyInternalName: "minigamePoints",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 25) && player.sa.minigamePoints.gte(100000))}
        },
        32: {
            title: "MiUp 12: Wheres the exponential?",
            description: "Adds a new button, called 'Mag += 0.00005'... but decreases your MiP by 25 per press. This is the start of the rapid inflation series.",
            cost: new Decimal("eee16"),
            currencyDisplayName: "Number",
            currencyInternalName: "minigameNum",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 31) && player.sa.minigamePoints.gte(100000))}
        },
        33: {
            title: "MiUp 13: With more power comes greater costs...",
            description: "The button's effect is multiplied by 3, but the cost is also multiplied by 3. Playtime and PF also affects it, very slightly. Half all passive generation times, and buff passive generation to ^ee19/0.25s.",
            cost: new Decimal("eee20"),
            currencyDisplayName: "Number",
            currencyInternalName: "minigameNum",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 32) && player.sa.minigamePoints.gte(100000))}
        },
        34: {
            title: "MiUp 14: EVEN HIGHER!!",
            description: "x14 Minigame Points, The button's cost is decreased to 10 per press, but the cost is also multiplied by 4 together with the effect. Number affects it. Buff passive generation to ^ee29/0.2s and +25/0.2s respectively. When you hold the button, it gives x4 multiplier (doesn't increase MiP cost)",
            cost: new Decimal("eee30"),
            currencyDisplayName: "Number",
            currencyInternalName: "minigameNum",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 33) && player.sa.minigamePoints.gte(100000))}
        },
        35: {
            title: "MiUp 15: WAY HIGHER!!",
            description: "x5 Minigame Points, The button's cost is decreased to 4 per press, but the cost is also multiplied by 5 together with the effect. Minigame Points affects it. Buff passive generation to ^ee49/0.1s and +35/0.1s respectively. The ^0.5 button now gives +100 MiP.",
            cost: new Decimal("eee50"),
            currencyDisplayName: "Number",
            currencyInternalName: "minigameNum",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 34) && player.sa.minigamePoints.gte(100000))}
        },
        41: {
            title: "MiUp 16: SHEER BOOST!!",
            description: "The button's cost is decreased to 1 per press, but the cost is also multiplied by 8 together with the effect. Buff passive generation to ^ee111/0.05s and +50/0.05s respectively.",
            cost: new Decimal("ee1.11e111"),
            currencyDisplayName: "Number",
            currencyInternalName: "minigameNum",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 35) && player.sa.minigamePoints.gte(100000))}
        },
        42: {
            title: "MiUp 17: Wait, what's that? A glimmer of hope, any hope needed to reach e(1M)10...",
            description: "Buff passive generation to ^ee500/0.05s. ^1.1 button now gives +1,000 MiP on click. Add a new button, which deletes 5,000 MiP on click (Number and PF boosts it).",
            cost: new Decimal("eee500"),
            currencyDisplayName: "Number",
            currencyInternalName: "minigameNum",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 41) && player.sa.minigamePoints.gte(100000))}
        },
        43: {
            title: "MiUp 18: Sky HIGH",
            description: "Buff passive generation to ^ee11111/0.05s. The Mag *= 1.0001 button now costs only 1,000 MiP, and the effect is x1.5.",
            cost: new Decimal("eee10000"),
            currencyDisplayName: "Number",
            currencyInternalName: "minigameNum",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 42) && player.sa.minigamePoints.gte(100000))}
        },
        44: {
            title: "MiUp 19: To the MOON!",
            description: "Buff passive generation to ^ee2e9/0.05s. The Mag *= 1.0001 button now costs only 250 MiP, and the effect is x2.5.",
            cost: new Decimal("eeee9"),
            currencyDisplayName: "Number",
            currencyInternalName: "minigameNum",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 43) && player.sa.minigamePoints.gte(100000))}
        },
        45: {
            title: "MiUp 20: That's the game. We are at the edge of the universe. Want to go further?",
            description: "The Mag *= 1.0001 button does not cost ANY MiP, and the effect is x7. Unlock some Minigame Milestones. (You have to get Era 1 to unlock them)",
            cost: new Decimal("eeeee1000000"),
            currencyDisplayName: "Number",
            currencyInternalName: "minigameNum",
            currencyLayer: "sa",
            unlocked() {return (hasUpgrade("sa", 44) && player.sa.minigamePoints.gte(100000))}
        },
    },
    milestones: {
        1: {
            requirementDescription: "Minigame Milestone 1: e(10) 10 Number",
            effectDescription: "Make the *= mag button 1.2 times stronger!",
            done() { return player.sa.minigameNum.layer > 9.9 },
            unlocked() { return hasMilestone("era", 1)},
        },
        2: {
            requirementDescription: "Minigame Milestone 2: e(100) 10 Number",
            effectDescription: "Make the *= mag button be based on your playtime",
            done() { return player.sa.minigameNum.layer > 99.9 },
            unlocked() { return (hasMilestone("sa", 1) && hasMilestone("era", 1))},
        },
        3: {
            requirementDescription: "Minigame Milestone 3: e(750) 10 Number",
            effectDescription: "Make the *= button 1.5 times stronger, and be based on Point Fragments",
            done() { return player.sa.minigameNum.layer > 749.9 },
            unlocked() { return (hasMilestone("sa", 2) && hasMilestone("era", 1))},
        },
        4: {
            requirementDescription: "Minigame Milestone 4: e(4,000) 10 Number",
            effectDescription: "Make the *= button 2 times stronger, and be based on Minigame Points",
            done() { return player.sa.minigameNum.layer > 3999.9 },
            unlocked() { return (hasMilestone("sa", 3) && hasMilestone("era", 1))},
        },
        5: {
            requirementDescription: "Minigame Milestone 5: e(17,500) 10 Number",
            effectDescription: "Make the *= button 3 times stronger, and boost Minigame Points by 10x",
            done() { return player.sa.minigameNum.layer > 17499.9 },
            unlocked() { return (hasMilestone("sa", 4) && hasMilestone("era", 1))},
        },
        6: {
            requirementDescription: "Minigame Milestone 6: e(47,000) 10 Number",
            effectDescription: "Make the *= button be based on Playtime again (same effect) and make it 2 times stronger. Minigame Points gets boosted by 100x. Every 10 seconds, increase the amount of e by 1. When you hold the button, it is 7 times stronger (from 3).",
            done() { return player.sa.minigameNum.layer > 46999.9 },
            unlocked() { return (hasMilestone("sa", 5) && hasMilestone("era", 1))},
        },
        7: {
            requirementDescription: "Minigame Milestone 7: e(100,000) 10 Number",
            effectDescription: "Make the *= button 4 times stronger!! Minigame Points x1,000!!! Passive generation is 10 times stronger.",
            done() { return player.sa.minigameNum.layer > 99999.9 },
            unlocked() { return (hasMilestone("sa", 6) && hasMilestone("era", 1))},
        },
        8: {
            requirementDescription: "Minigame Milestone 8: e(250,000) 10 Number",
            effectDescription: "Make the *= button 5 times stronger… Passive generation is 5 times stronger... The *= button adds 1 'e' on click. Also, gain a x1.5 multiplier on RNG Points.",
            done() { return player.sa.minigameNum.layer > 249999.9 },
            unlocked() { return (hasMilestone("sa", 7) && hasMilestone("era", 1))},
        },
        9: {
            requirementDescription: "Minigame Milestone 9: e(900,000) 10 Number [FOR THE NEXT 3 MILESTONES, REQUIRES ERA 2]",
            effectDescription: "Make the mag part of the *= button 10 times stronger… Passive generation is now 8 times stronger. The *= button adds 1 more 'e' on click. Also, total multiplier on RNG Points is now 2x.",
            done() { return player.sa.minigameNum.layer > 899999.9 },
            unlocked() { return (hasMilestone("sa", 8) && hasMilestone("era", 1))},
        },
        10: {
            requirementDescription: "Minigame Milestone 10: e(2,800,000) 10 Number",
            effectDescription: "Unlock a new button. Passive generation is now 100 times stronger. (Reward: x1.05 EC) Hold Mult is 3. Also, total multiplier on RNG Points is now 2.5x.",
            done() { return player.sa.minigameNum.layer > 2799999.9 },
            unlocked() { return (hasMilestone("sa", 9) && hasMilestone("era", 2))},
        },
        11: {
            requirementDescription: "Minigame Milestone 11: F5e7, or e(50M) Number",
            effectDescription: "Passive generation is now 300 times stronger. Layer *= button is now 1.8 times stronger, and based on PF and Minigame Points. Hold mult is increased to 5. Also, total multiplier on RNG Points is now 3x.",
            done() { return player.sa.minigameNum.layer >= 49999999.99 },
            unlocked() { return (hasMilestone("sa", 10) && hasMilestone("era", 2))},
        },
        12: {
            requirementDescription: "Minigame Milestone 12: F1e12, or e(1e12) Number",
            effectDescription: "The layer *= button is now 1.5 times stronger. Every 0.05 seconds, passively generates the Layer *= button (click, not hold part) [doesn't work if layer>e308], with 1/20 of the effect. Hold mult is increased to 7. Also, total multiplier on RNG Points is now 3.5x.",
            done() { return player.sa.minigameNum.layer >= 999999999999.99 },
            unlocked() { return (hasMilestone("sa", 11) && hasMilestone("era", 2))},
        },
        13: {
            requirementDescription: "Minigame Milestone 13: F1e20, or e(1e20) Number [NEXT 4 MILESTONES, REQUIRES ERA 3]",
            effectDescription: "The layer *= button is now 2 times stronger. Passive button has 4x the effect. Hold mult is increased to 8. Also, total multiplier on RNG Points is now 4x.",
            done() { return player.sa.minigameNum.layer >= 99999999999999999999.99 },
            unlocked() { return (hasMilestone("sa", 12) && hasMilestone("era", 2))},
        },
        14: {
            requirementDescription: "Minigame Milestone 14: F1e40, or e(1e40) Number",
            effectDescription: "Passive button has 1.25x the effect. The layer *= button is now 1.75 times stronger. Hold mult is increased to 10. Also, total multiplier on RNG Points is now 5x. RNG Minigame Luck (Milestone 19) is also multiplied by 1.1.",
            done() { return player.sa.minigameNum.layer >= 9999999999999999999999999999999999999999.99 },
            unlocked() { return (hasMilestone("sa", 13) && hasMilestone("era", 3))},
        },
        15: {
            requirementDescription: "Minigame Milestone 15: F1e75, or e(1e75) Number",
            effectDescription: "The layer *= button is now 40% stronger. Hold mult is increased to 12! Also, total multiplier on RNG Points is now 6x RNG Minigame Luck (Milestone 19) is also multiplied by 1.3.",
            done() { return player.sa.minigameNum.layer >= 999999999999999999999999999999999999999999999999999999999999999999999999.99 },
            unlocked() { return (hasMilestone("sa", 14) && hasMilestone("era", 3))},
        },
        16: {
            requirementDescription: "Minigame Milestone 16: Fe150, or e(1e150) Number",
            effectDescription: "THE LAST PUSH. The Layer *= button is now SIX TIMES STRONGER. HOLD MULT IS NOW 20. Also, total multiplier on RNG Points is now 10x. RNG Minigame Luck (Milestone 19) is also multiplied by 1.6.",
            done() { return player.sa.minigameNum.layer >= 1e150 },
            unlocked() { return (hasMilestone("sa", 15) && hasMilestone("era", 3))},
        },
        17: {
            requirementDescription: "Minigame Milestone 17: Fe308, or e(1e308) Number [Completion of Minigame 1]",
            effectDescription: "wait theres more?? Unlock a new Super Minigame tab. Lock all previous Minigame1 buttons. Also, total multiplier on RNG Points is now 15x. RNG Minigame Luck (Milestone 19) is also multiplied by 2.",
            done() { return player.sa.minigameNum.layer >= 1e308 },
            unlocked() { return (hasMilestone("sa", 16) && hasMilestone("era", 3))},
        },
    },
    update(diff) {
        if (player.sa.minigameNum.gt(-1)) {
            player.sa.minigamePtsMult = new Decimal(1)
            if (hasUpgrade("sa", 15)) player.sa.minigamePtsMult = player.sa.minigamePtsMult.mul(2.25)
            if (hasUpgrade("sa", 24)) player.sa.minigamePtsMult = player.sa.minigamePtsMult.mul(2.9)
            if (hasUpgrade("sa", 25)) player.sa.minigamePtsMult = player.sa.minigamePtsMult.mul(5)
            if (hasUpgrade("sa", 34)) player.sa.minigamePtsMult = player.sa.minigamePtsMult.mul(14)
            if (hasUpgrade("sa", 35)) player.sa.minigamePtsMult = player.sa.minigamePtsMult.mul(5)
            if (hasMilestone("sa", 5)) player.sa.minigamePtsMult = player.sa.minigamePtsMult.mul(10)
            if (hasMilestone("sa", 6)) player.sa.minigamePtsMult = player.sa.minigamePtsMult.mul(100)
            if (hasMilestone("sa", 7)) player.sa.minigamePtsMult = player.sa.minigamePtsMult.mul(1000)
            if (hasUpgrade("sa", 21)) {
                if (player.sa.minigamePoints.lt(99999)) {
                    player.sa.minigamePtsMult = player.sa.minigamePtsMult.mul(5)
                }
                if (player.sa.minigamePoints.lt(999999)) {
                    player.sa.minigamePtsMult = player.sa.minigamePtsMult.mul(3)
                }
                if (hasUpgrade("sa", 23)) {
                    if (player.sa.minigamePoints.lt(9999999)) {
                        player.sa.minigamePtsMult = player.sa.minigamePtsMult.mul(3)
                    }
                }
            }
            if (hasUpgrade("sa", 22)) {
                player.sa.minigamePtsMult = player.sa.minigamePtsMult.mul(Math.max(player.points.add(1).slog(), 2))
            }
            if (hasUpgrade("sa", 11) && (!(hasMilestone("sa", 17)))) {
                let expopow = new Decimal(200000)
                let minigameinc = new Decimal(0)
                let egain = 0
                let mult = 0
                let butdiv = 1
                if (hasMilestone("sa", 12)) mult = 1
                if (hasMilestone("sa", 11)) {
                    mult = mult * (Math.max(player.points.add(1).slog(), 2)/50)+1
                    mult = mult * (Math.max(player.sa.minigamePoints.add(1).slog(), 1)/15)+1
                    mult = mult * 1.8
                }
                if (hasMilestone("sa", 12)) mult = mult * 1.5
                if (hasMilestone("sa", 13)) mult = mult * 2
                if (hasMilestone("sa", 14)) mult = mult * 1.75
                if (hasMilestone("sa", 15)) mult = mult * 1.2
                if (hasUpgrade("sa", 24)) minigameinc = new Decimal(3)
                if (hasUpgrade("sa", 25)) minigameinc = new Decimal(15) 
                if (hasUpgrade("sa", 34)) minigameinc = new Decimal(25) 
                if (hasUpgrade("sa", 35)) minigameinc = new Decimal(35) 
                if (hasUpgrade("sa", 41)) minigameinc = new Decimal(50)
                if (hasUpgrade("sa", 13)) {
                    player.sa.baseUpdateFreq = new Decimal(0.90)
                    expopow = new Decimal(1800000)
                }
                if (hasUpgrade("sa", 21)) {
                    player.sa.baseUpdateFreq = new Decimal(0.75)
                    expopow = new Decimal(10000000)
                }
                if (hasUpgrade("sa", 22)) {
                    player.sa.baseUpdateFreq = new Decimal(0.6)
                    expopow = new Decimal(40000000)
                }
                if (hasUpgrade("sa", 24)) {
                    player.sa.baseUpdateFreq = new Decimal(0.5)
                    expopow = new Decimal(500e6)
                }
                if (hasUpgrade("sa", 33)) {
                    player.sa.baseUpdateFreq = new Decimal(0.25)
                    expopow = new Decimal(1e19)
                }
                if (hasUpgrade("sa", 34)) {
                    player.sa.baseUpdateFreq = new Decimal(0.2)
                    expopow = new Decimal(1e29)
                }
                if (hasUpgrade("sa", 35)) {
                    player.sa.baseUpdateFreq = new Decimal(0.1)
                    expopow = new Decimal(1e49)
                }
                if (hasUpgrade("sa", 41)) {
                    player.sa.baseUpdateFreq = new Decimal(0.05)
                    expopow = new Decimal(1e111)
                }
                if (hasUpgrade("sa", 42)) {
                    expopow = new Decimal("1e500")
                }
                if (hasUpgrade("sa", 43)) {
                    expopow = new Decimal("1e11111")
                }
                if (hasUpgrade("sa", 44)) {
                    expopow = new Decimal("e2e9")
                }
                if (player.sa.minigameNum.add(1).gt(0)) {
                    player.sa.baseUpdateFreq = new Decimal(1).div(new Decimal(1).add(player.sa.minigameNum.add(1).slog().mag / 5))
                }
                if (hasMilestone("sa", 6)) {
                    player.sa.baseUpdateFreq = new Decimal(0.05)
                    egain = 1/200
                }
                if (hasMilestone("sa", 7)) {
                    egain = 1/20
                }
                if (hasMilestone("sa", 8)) {
                    egain = 1/4
                }
                if (hasMilestone("sa", 9)) {
                    egain = 2
                }
                if (hasMilestone("sa", 10)) {
                    egain = 200
                }
                if (hasMilestone("sa", 11)) {
                    egain = 60000
                }
                if (hasMilestone("sa", 13)) {
                    butdiv = 4
                }
                if (hasMilestone("sa", 14)) {
                    butdiv = 5
                }
                player.sa.updateFreq = player.sa.updateFreq.sub(diff)
                if (player.sa.updateFreq.lt(0)) {
                    if (player.sa.minigameNum.gte(0)) player.sa.minigameNum = player.sa.minigameNum.pow(new Decimal(10).pow(expopow))
                    player.sa.minigamePoints = player.sa.minigamePoints.add(minigameinc.mul(player.sa.minigamePtsMult))
                    player.sa.minigameNum = Decimal.fromComponents(player.sa.minigameNum.sign, player.sa.minigameNum.layer + egain, player.sa.minigameNum.mag)
                    if (hasMilestone("sa", 12)) {
                        if (player.sa.minigameNum.layer < 1e308) {
                            player.sa.minigameNum = Decimal.fromComponents(player.sa.minigameNum.sign, player.sa.minigameNum.layer * (1 + (0.000005 * mult / (20 / butdiv))), player.sa.minigameNum.mag)
                        }
                    }
                    player.sa.updateFreq = player.sa.baseUpdateFreq
                }
            }
        }
        if (isNaN(player.sa.minigameNum.mag) || isNaN(player.sa.minigameNum.layer)) player.sa.minigameNum = new Decimal(1)
        if (player.sa.minigameNum.layer == "NaN") player.sa.minigameNum = new Decimal(1)
        if (player.sa.minigamePoints.layer == "NaN") player.sa.minigamePoints = new Decimal(1)
    },
    infoboxes: {
        sa: {
            title: "The secret achievement layer [achievements part] (just some hints)",
            body() { return "Row 1: In the options. <br> Row 2 and the first 2 achievements of Row 3: Stalling before certain upgrade/milestone/reset layer. [IF YOU MISS THEM, YOU CAN GET THEM BY CURRENT ENDGAME]<br> The last four achievements in Row 3 is endgame achievements, which require quite alot of PF...<br> Row 4 Achievements are unlocked after Era 3, with the v4.0 update. There are 6 achievements in this row, with the last 3 relying on the RNG Minigame. Ach 43 [intended way] is to stall after a huge challenge but also can be gotten ANYTIME in Era 4/post MC3 (enter Mastery Challenge, exit, buy all ups (dont get era), get Ach). Also, Overload means 'staying in a mastery challenge longer than intended/going back to a mastery challenge long after you have already beaten it'" },
        },
        main: {
            title: "Welcome to The Minigame Layer!",
            body() { return "This is a side layer. It is not needed to progress. The Minigame Layer in The Point Tree encompasses 8 rows of achievements, 30+ buttons, 6 parts, huge numbers, strategic manipulation, and MORE! Unlock new buttons from most achievements. The last achivement of rows 4-8 gives boosts. p.s. For Rows 1-3, order matters. You are not supposed to get all in order but when you can get them. Buttons from some achievements will be useful in other rows." },
        },
        r1: {
            title: "Row 1 is the 'Funny Number' row.",
            body() { return "haha funny number i.e. 69, 420. will only occur in row 1 achievements." },
        },
        r2: {
            title: "Row 2 is the start of the Big Numbers",
            body() { return "Woah! These are so big! Progressively gets bigger. Will go beyond TPT's ENDGAME in PF eventually." },
        },
        r3: {
            title: "Row 3 is the start of the Strategic Manipulation row.",
            body() { return "The first layer of the game, requires 10 Point Fragments. The start to big numbers." },
        },
        r4: {
            title: "Row 4",
            body() { return "Row 4 pushes the boundaries of earlier achievements with bigger numbers into the double-es! (10^10^x)" },
            unlocked() { return (hasAchievement('sa', 136))}
        },
        r5: {
            title: "Row 5",
            body() { return "Unlock a new currency that is used for only 1 upgrade. Some strategic manipulation, low numbers of 1e-1ex and higher numbers" },
            unlocked() { return (hasAchievement('sa', 146))}
        },
        r6: {
            title: "Row 6",
            body() { return "Adds Negative Numbers! Row 6 also has HUGE numbers of over eee8!" },
            unlocked() { return (hasAchievement('sa', 156))}
        },
        r7: {
            title: "Row 7",
            body() { return "The Least Button Presses Series continues, and is the finale of the Strategic Manipulation series." },
            unlocked() { return (hasAchievement('sa', 166))}
        },
        r8: {
            title: "Row 8 [Early, before 1,000,000 Minigame Points]",
            body() { return "Introduces Minigame Points, where it can be used to buy Minigame Upgrades together with Number. Unlocks boosts to buttons, passive generation, and more!" },
            unlocked() { return (hasAchievement('sa', 176))}
        },
        r9: {
            title: "Row 9",
            body() { return "There are only 4 new buttons here. Buttons now decrease your Minigame Point amount alot, you may have to keep your Minigame Points at a suitable level. The mag buttons will be the star of the show, pushing you from MU12 to MM8. Also, the number after 'F' shows the amount of 'e's there are in the number. Thus, F2 = ee10, F3 = eee10, F10 = eeeeeeeeee10 (am i right??)" },
            unlocked() { return (hasAchievement('sa', 186))}
        },
    },
    tooltip() {
        let relev = 0
        for (const achievementId of player.sa.achievements) {
            const achievementNum = parseInt(achievementId);
            if (achievementNum > 100) {
                relev = relev + 1;
            }
        } 
        if (relev > 42) relev = 42
        relev = relev + player.sa.upgrades.length
        relev = relev + player.sa.milestones.length
        relev = relev + player.sa.superMinigameUnlocked
        let tt = "Your Number is " + notationChooser(new Decimal(player.sa.minigameNum)) + ". [" + relev + "/80 Relevant Milestones]"
        return tt
    },
})
