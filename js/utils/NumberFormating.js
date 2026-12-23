

function exponentialFormat(num, precision, mantissa = true) {
   let e = num.log10().floor()
   let m = num.div(Decimal.pow(10, e))
   if (m.toStringWithDecimalPlaces(precision) == 10) {
       m = decimalOne
       e = e.add(1)
   }
   let mantissaText = m.toStringWithDecimalPlaces(precision)
   if (Number(mantissaText) === 1) mantissaText = "1"
   else mantissaText = mantissaText.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "")
   if (options.notation === 'mixed scientific' || options.notation === 'default') {
       if (e.gte(1e6) && e.lt("1e100")) {
           e = standardFormat(e, 7)
       } else if (e.gte("1e100")) {
           let exponentMagnitude = e.log10().floor()
           let exponentMantissa = e.div(Decimal.pow(10, exponentMagnitude))
           let exponentMantissaText = exponentMantissa.toStringWithDecimalPlaces(7)
           exponentMantissaText = exponentMantissaText.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "")
           e = exponentMantissaText + "e" + exponentMagnitude.toStringWithDecimalPlaces(0)
       } else {
           e = e.toStringWithDecimalPlaces(0)
       }
   } else {
       if (e.gte(1e4)) {
           let exponentMagnitude = e.log10().floor()
           let exponentMantissa = e.div(Decimal.pow(10, exponentMagnitude))
           let exponentMantissaText = exponentMantissa.toStringWithDecimalPlaces(7)
           exponentMantissaText = exponentMantissaText.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "")
           const exponentSeparator = options.notation === 'scientific2' ? "x10^" : "e"
           e = exponentMantissaText + exponentSeparator + exponentMagnitude.toStringWithDecimalPlaces(0)
       } else {
           e = e.toStringWithDecimalPlaces(0)
       }
   }
   if (options.notation === 'mixed scientific' || options.notation === 'default') {
       if (mantissa && mantissaText !== "1") return mantissaText + "e" + e
       return "e" + e
   }
   if (options.notation === 'scientific2'){
       if (mantissa && mantissaText !== "1")
           return mantissaText + "x10^" + e
       else return "10^" + e
   } else {
       if (mantissa && mantissaText !== "1")
           return mantissaText + "e" +e
       else return "e" + e
   }
}


function standardFormat(num, precision = 3) {
   if (num === null || num === undefined) return "NaN"
   if (num.mag < 0.0001) return (0).toFixed(precision)
   if (num.lt(1e3)) return num.toStringWithDecimalPlaces(precision)


   const STANDARD_SUFFIXES = [
       "", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No",
       "De", "Ud", "Dd", "Td", "Qad", "Qid", "Sxd", "Spd", "Ocd", "Nod",
       "Vg", "UVg", "DVg", "TVg", "QaVg", "QiVg", "SxVg", "SpVg", "OcVg", "NoVg"
   ];


   let e = num.log10().floor().toNumber();
   let tier = Math.floor(e / 3);


   if (tier < STANDARD_SUFFIXES.length) {
       let m = num.div(Decimal.pow(10, tier * 3)).toStringWithDecimalPlaces(precision);
       return `${m}${STANDARD_SUFFIXES[tier]}`
   }


   const ONES = ["", "U", "D", "T", "Qd", "Qt", "Sx", "Sp", "Oc", "No"]
   const TENS = ["", "De", "Vg", "Tg", "Qa", "Qn", "Sxg", "Spg", "Ocg", "Ng"]
   const HUNDREDS = ["", "Ce", "Dn", "Tc", "Qe", "Qu", "Sc", "Si", "Oe", "Ne"]


   function generateSuffix(tier) {
       tier -= 1
       if (tier < 1000) {
           let one = tier % 10
           let ten = Math.floor(tier / 10) % 10
           let hundred = Math.floor(tier / 100) % 10


           let suffix = ONES[one] + TENS[ten] + HUNDREDS[hundred]
           return suffix
       } else {
           let one = tier % 10;
           let ten = Math.floor(tier / 10) % 10;
           let hundred = Math.floor(tier / 100) % 10;
           let thousand = Math.floor(tier / 1000) % 10;
           let tthousand = Math.floor(tier / 10000) % 10;
           let hthousand = Math.floor(tier / 1e5) % 10;
           let million = Math.floor(tier / 1e6) % 10;
           let tmillion = Math.floor(tier / 1e7) % 10;
           let hmillion = Math.floor(tier / 1e8) % 10;
           let billion = Math.floor(tier / 1e9) % 10;
           let tbillion = Math.floor(tier / 1e10) % 10;
           let hbillion = Math.floor(tier / 1e11) % 10;
           let trillion = Math.floor(tier / 1e12) % 10;
           let ttrillion = Math.floor(tier / 1e13) % 10;
           let htrillion = Math.floor(tier / 1e14) % 10;
           let quintillion = Math.floor(tier / 1e15) % 10;
           let tquintillion = Math.floor(tier / 1e16) % 10;
           let hquintillion = Math.floor(tier / 1e17) % 10;
           let sextillion = Math.floor(tier / 1e18) % 10;
           let tsextillion = Math.floor(tier / 1e19) % 10;
           let hsextillion = Math.floor(tier / 1e20) % 10;
           let septillion = Math.floor(tier / 1e21) % 10;
           let tseptillion = Math.floor(tier / 1e22) % 10;
           let hseptillion = Math.floor(tier / 1e23) % 10;
           let octillion = Math.floor(tier / 1e24) % 10;
           let toctillion = Math.floor(tier / 1e25) % 10;
           let hoctillion = Math.floor(tier / 1e26) % 10;
           if (tier < 1e6) {
               let suffix = ONES[thousand] + TENS[tthousand] + HUNDREDS[hthousand] + "Mi" + ONES[one] + TENS[ten] + HUNDREDS[hundred];
               return suffix;
           } else if (tier < 1e9) {
               let suffix = ONES[million] + TENS[tmillion] + HUNDREDS[hmillion] + "Mc" + ONES[thousand] + TENS[tthousand] + HUNDREDS[hthousand] + "Mi" + ONES[one] + TENS[ten] + HUNDREDS[hundred];
               return suffix;
           } else if (tier < 1e12) {
               let suffix = ONES[billion] + TENS[tbillion] + HUNDREDS[hbillion] + "Na" + ONES[million] + TENS[tmillion] + HUNDREDS[hmillion] + "Mc" + ONES[thousand] + TENS[tthousand] + HUNDREDS[hthousand] + "Mi" + ONES[one] + TENS[ten] + HUNDREDS[hundred];
               return suffix;
           } else if (tier < 1e15) {
               let suffix = ONES[trillion] + TENS[ttrillion] + HUNDREDS[htrillion] + "Pc" + ONES[billion] + TENS[tbillion] + HUNDREDS[hbillion] + "Na" + ONES[million] + TENS[tmillion] + HUNDREDS[hmillion] + "Mc" + ONES[thousand] + TENS[tthousand] + HUNDREDS[hthousand] + "Mi" + "...";
               return suffix;
           } else if (tier < 1e18) {
               let suffix = ONES[quintillion] + TENS[tquintillion] + HUNDREDS[hquintillion] + "Fm" + ONES[trillion] + TENS[ttrillion] + HUNDREDS[htrillion] + "Pc" + ONES[billion] + TENS[tbillion] + HUNDREDS[hbillion] + "Na" + ONES[million] + TENS[tmillion] + HUNDREDS[hmillion] + "Mc" + "...";
               return suffix;
           } else if (tier < 1e21) {
               let suffix = ONES[sextillion] + TENS[tsextillion] + HUNDREDS[hsextillion] + "At" + ONES[quintillion] + TENS[tquintillion] + HUNDREDS[hquintillion] + "Fm" + ONES[trillion] + TENS[ttrillion] + HUNDREDS[htrillion] + "Pc" + ONES[billion] + TENS[tbillion] + HUNDREDS[hbillion] + "Na" + "...";
               return suffix;
           } else if (tier < 1e24) {
               let suffix = ONES[septillion] + TENS[tseptillion] + HUNDREDS[hseptillion] + "Zp" + ONES[sextillion] + TENS[tsextillion] + HUNDREDS[hsextillion] + "At" + ONES[quintillion] + TENS[tquintillion] + HUNDREDS[hquintillion] + "Fm" + ONES[trillion] + TENS[ttrillion] + HUNDREDS[htrillion] + "Pc" + "...";
               return suffix;
           } else if (tier < 1e27) {
               let suffix = ONES[octillion] + TENS[toctillion] + HUNDREDS[hoctillion] + "Yc" + ONES[septillion] + TENS[tseptillion] + HUNDREDS[hseptillion] + "Zp" + ONES[sextillion] + TENS[tsextillion] + HUNDREDS[hsextillion] + "At" + ONES[quintillion] + TENS[tquintillion] + HUNDREDS[hquintillion] + "Fm" + "...";
               return suffix;
           }
       }
   }


   if (tier < 1e27) {
       let m = num.div(Decimal.pow(10, tier * 3)).toStringWithDecimalPlaces(precision);
       return `${m}${generateSuffix(tier)}`
   }
  
   return exponentialFormat(num, precision, true)
}




function commaFormat(num, precision) {
   if (num === null || num === undefined) return "NaN"
   if (num.mag < 0.001) return (0).toFixed(precision)
   let init = num.toStringWithDecimalPlaces(precision)
   let portions = init.split(".")
   portions[0] = portions[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,")
   if (portions.length == 1) return portions[0]
   return portions[0] + "." + portions[1]
}


function regularFormat(num, precision) {
   if (num === null || num === undefined) return "NaN"
   if (num.mag < 0.0001) return (0).toFixed(precision)
   if (num.mag < 0.1 && precision !==0) precision = Math.max(precision, 4)
   return num.toStringWithDecimalPlaces(precision)
}


function fixValue(x, y = 0) {
   return x || new Decimal(y)
}


function formatBAN(decimal, precision) {
   decimal = new Decimal(decimal);
   if (decimal.lt(1e6)) return format(decimal, precision);
   const entry = value => formatBAN(value, precision);
   if (decimal.layer === 0 || (decimal.layer === 1 && decimal.mag < 1e9)) {
       return `{10, ${entry(decimal.log10())}}`;
   }

   // Tetration:{10, height, 2}.
   let slog = decimal.slog();
   if (slog.lt(1e12)) return `{10, ${entry(slog)}, 2}`;

   // If the tower height is huge, format the height recursively.
   return `{10, ${formatBAN(slog, precision)}, 2}`;
}


function sumValues(x) {
   x = Object.values(x)
   if (!x[0]) return decimalZero
   return x.reduce((a, b) => Decimal.add(a, b))
}


function notationChooser(decimal, precision=3) {
   decimal = new Decimal(decimal)
   if (decimal.abs().lt(1)) {
       if (decimal.eq(0)) return regularFormat(decimal, precision)
       const smallPrecision = Math.max(precision, Math.ceil(-decimal.abs().log10().toNumber()) + 1)
       return decimal.toStringWithDecimalPlaces(Math.min(smallPrecision, 100))
   }
   let formatted
   if (options.notation === 'infinity') {
       formatted = infinityFormat(decimal)
   } else if (options.notation === 'scientific'){
       formatted = format(decimal, precision)
   } else if (options.notation === 'scientific2'){
       formatted = format(decimal, precision)
   } else if (options.notation === 'birds array'){
       formatted = formatBAN(decimal, precision=4)
   } else if (options.notation === 'blind'){
       formatted = ""
   } else if (options.notation === 'mixed scientific' || options.notation === 'default'){
       formatted = format(decimal, precision)
   } else {
       formatted = standardFormat(decimal, precision)
   }
   return formatted
}

function notationChooserText(text) {
   if (typeof text !== "string") return text
   // Alphabetic tokens survive the numeric formatting pass unchanged.
   const tokenLabel = index => {
       let label = ""
       do {
           label = String.fromCharCode(65 + index % 26) + label
           index = Math.floor(index / 26) - 1
       } while (index >= 0)
       return label
   }
   const labelIndex = label => {
       let index = 0
       for (const character of label) index = index * 26 + character.charCodeAt(0) - 64
       return index - 1
   }
   const mixedValues = []
   // Exponents with standard suffixes are already formatted. Keep the entire
   // expression together when a tooltip is formatted a second time.
   if (options.notation === "mixed scientific" || options.notation === "default")
       text = text.replace(/(?<![A-WYZa-wyz0-9.])(?:\d+(?:\.\d+)?)?e\d+(?:\.\d+)?(?:QaVg|QiVg|SxVg|SpVg|OcVg|NoVg|Qad|Qid|Sxd|Spd|Ocd|Nod|Qd|Qn|Qa|Qi|Qt|Sx|Sp|Oc|No|De|Ud|Dd|Td|UVg|DVg|TVg|Vg|[KMBT])(?![A-Za-z0-9])/g, value => {
       const compact = value.replace(/(\.\d*?[1-9])0+(?=[A-Za-z])/, "$1").replace(/\.0+(?=[A-Za-z])/, ".0")
       mixedValues.push(compact)
       return "__MIXED_VALUE_" + tokenLabel(mixedValues.length - 1) + "__"
   })
   const compactValues = []
   text = text.replace(/e?\d+\.\d*?0+(?:QaVg|QiVg|SxVg|SpVg|OcVg|NoVg|Qad|Qid|Sxd|Spd|Ocd|Nod|Qd|Qn|Qa|Qi|Qt|Sx|Sp|Oc|No|De|Ud|Dd|Td|UVg|DVg|TVg|Vg|[KMBT])/g, value => {
       const compact = value.replace(/(\.\d*?[1-9])0+(?=[A-Za-z])/, "$1").replace(/\.0+(?=[A-Za-z])/, ".0")
       compactValues.push(compact)
       return "__COMPACT_VALUE_" + tokenLabel(compactValues.length - 1) + "__"
   })
   const layeredValues = []
   text = text.replace(/\(e\^[\d,.eE+-]+\)[\d.eE+-]+/g, value => {
       layeredValues.push(value)
       return "__LAYER_VALUE_" + tokenLabel(layeredValues.length - 1) + "__"
   })

   const birdArrayNotation = []
   const birdArrayToken = index => {
       let label = ""
       do {
           label = String.fromCharCode(65 + (index % 26)) + label
           index = Math.floor(index / 26) - 1
       } while (index >= 0)
       return `__BIRD_ARRAY_${label}__`
   }
   let protectedText = ""
   for (let index = 0; index < text.length;) {
       if (text.startsWith("{10,", index)) {
           let depth = 0
           let end = index
           while (end < text.length) {
               if (text.startsWith("{10,", end)) {
                   depth++
                   end += 4
               } else if (text[end] === "}") {
                   depth--
                   end++
                   if (depth === 0) break
               } else {
                   end++
               }
           }
           if (depth === 0) {
               birdArrayNotation.push(text.slice(index, end))
               protectedText += birdArrayToken(birdArrayNotation.length - 1)
               index = end
               continue
           }
       }
       protectedText += text[index]
       index++
   }

   const formatLiteral = literal => {
       try {
           let value = literal.replace(/[,\s]/g, "")
           const suffixPowers = { K: 3, M: 6, B: 9, T: 12, Qd: 15, Qa: 15, Qi: 18, Qt: 18, Qn: 18, Sx: 21, Sp: 24, Oc: 27, No: 30, De: 33, Ud: 36, Dd: 39, Td: 42, Qad: 45, Qid: 48, Sxd: 51, Spd: 54, Ocd: 57, Nod: 60, Vg: 63, UVg: 66, DVg: 69, TVg: 72, QaVg: 75, QiVg: 78, SxVg: 81, SpVg: 84, OcVg: 87, NoVg: 90 }
           const shorthand = value.match(/^(e)?([\d.]+)(QaVg|QiVg|SxVg|SpVg|OcVg|NoVg|Qad|Qid|Sxd|Spd|Ocd|Nod|Qd|Qn|Qa|Qi|Qt|Sx|Sp|Oc|No|De|Ud|Dd|Td|UVg|DVg|TVg|Vg|[KMBT])$/i)
           if (shorthand) {
               const prefix = shorthand[1]
               const suffixKey = Object.keys(suffixPowers).find(key => key.toUpperCase() === shorthand[3].toUpperCase())
               const power = suffixPowers[suffixKey]
               const amount = new Decimal(shorthand[2]).times(Decimal.pow(10, power))
               value = prefix ? "e" + amount.toString() : amount.toString()
           }
           return notationChooser(new Decimal(value))
       } catch (error) {
           return literal
       }
   }

   let formatted = protectedText.replace(/(?<![A-WYZa-wyz0-9.])(?:e{1,2}[+-]?[\d,]+(?:\.\d+)?|\d[\d,]*(?:\.\d+)?)(?:e{1,2}[+-]?[\d,]+(?:\.\d+)?)*(?:\s*(?:QaVg|QiVg|SxVg|SpVg|OcVg|NoVg|Qad|Qid|Sxd|Spd|Ocd|Nod|Qd|Qn|Qa|Qi|Qt|Sx|Sp|Oc|No|De|Ud|Dd|Td|UVg|DVg|TVg|Vg|[KMBT]))?(?![A-Za-z0-9.])/gi, (literal, offset, whole) => {
       const before = whole.slice(Math.max(0, offset - 1), offset)
       const after = whole.slice(offset + literal.length, offset + literal.length + 1)
       const isValue = /[xe+\-^]/i.test(before) || /[xe]/i.test(after) || /Sacrifice\s*$/i.test(whole.slice(0, offset)) || /\s*(?:PF|BP|RP|PP|MP|SP|EP|EC|Cells?|Water|Energy|Era|Mega|Supreme|Rebirth|Prestige|Basic|Mastery|Luck|RNG|Void|Sac(?:rifices?)?|Points?|Watts?|Crystals?)\b/i.test(whole.slice(offset + literal.length))
       return isValue ? formatLiteral(literal) : literal
   })

   formatted = formatted.replace(/__BIRD_ARRAY_([A-Z]+)__/g, (placeholder, label) => {
       let index = 0
       for (const character of label) index = (index * 26) + character.charCodeAt(0) - 64
       return birdArrayNotation[index - 1] || placeholder
   })

   return formatted
       .replace(/__LAYER_VALUE_([A-Z]+)__/g, (token, label) => layeredValues[labelIndex(label)] || token)
       .replace(/__COMPACT_VALUE_([A-Z]+)__/g, (token, label) => compactValues[labelIndex(label)] || token)
       .replace(/__MIXED_VALUE_([A-Z]+)__/g, (token, label) => mixedValues[labelIndex(label)] || token)
}


function notationChooserMinigame(decimal) {
   decimal = new Decimal(decimal)
   if (options.notation === 'infinity') {
       return infinityFormat(decimal, precision=10)
   } else if (options.notation === 'scientific'){
       return format(decimal, precision=10)
   } else if (options.notation === 'scientific2'){
       return format(decimal, precision=10)
   } else if (options.notation === 'blind'){
       return ""
   } else if (options.notation === 'birds array'){
       return formatBAN(decimal, precision=10)
   } else if (options.notation === 'mixed scientific' || options.notation === 'default'){
       return format(decimal, precision=10)
   } else {
       return standardFormat(decimal, precision=10)
   }
}


function infinityFormat(decimal, precision=3) {
   const pow1024 = new Decimal(2).pow(1024);
   if (decimal.lt(pow1024)) {
       return formatWhole(decimal);
   }
   if (decimal.lt(pow1024.pow(1e12))) {
       return formatWhole(decimal.div(pow1024.pow(decimal.log(pow1024).floor()))) + "*" + format(decimal.log(pow1024).floor(), precision) + "∞"
   }
   if (decimal.lt(pow1024.tetrate(4))) {
       return format(decimal.log(pow1024).floor()) + "∞" // added beacuse what's the point of showing 1* at the start
   }
   return "∞^(" + decimal.slog(pow1024) + ")" // very specific
}




// Keep the lowest exponent's significant digits when formatting layered numbers.
function formatScientificNumber(num, precision = 3) {
    const mixed = options.notation === "mixed scientific" || options.notation === "default"
    const scientific2 = options.notation === "scientific2"
    const digits = Math.min(Math.max(precision, 0), 12)
    const trim = value => value.toFixed(digits).replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "")
    const mixedExponent = exponent => standardFormat(new Decimal(exponent), 7)
        .replace(/(\.\d*?[1-9])0+(?=[A-Za-z]|$)/g, "$1")
        .replace(/\.0+(?=[A-Za-z]|$)/g, "")
        .replace(/Qi$/, "Qt")
    const exponentText = exponent => {
        if (mixed && exponent >= 1e6 && exponent < 1e15) {
            return mixedExponent(exponent)
        }
        return exponent.toLocaleString("en-US", { useGrouping: true, maximumFractionDigits: 0 })
    }
    const parts = magnitude => {
        let exponent = Math.floor(magnitude)
        let coefficient = Math.pow(10, magnitude - exponent)
        if (Number(coefficient.toFixed(digits)) >= 10) {
            coefficient = 1
            exponent++
        }
        return trim(coefficient) + (scientific2 ? "x10^" : "e") + exponentText(exponent)
    }
    if (num.layer <= 1) {
        return parts(num.layer === 0 ? Math.log10(num.toNumber()) : num.mag)
    }
    // A layered value has an exponent that can itself be shown in standard
    // notation. For example, 10^(10^20) is 1e100Qt.
    if (mixed && num.mag >= 0 && num.mag < 100 && num.layer <= 12) {
        return "1e".repeat(num.layer - 1) + mixedExponent(Decimal.pow(10, num.mag))
    }
    if (num.layer > 12) {
        return "(e^" + num.layer.toLocaleString("en-US") + ")" + Number(num.mag.toPrecision(digits + 1))
    }
    let result = parts(num.mag)
    if (scientific2) {
        for (let layer = 1; layer < num.layer; layer++) result = "10^(" + result + ")"
        return result
    }
    return "e1".repeat(num.layer - 2) + "e" + result
}

function format(decimal, precision = 3, small) {
   small = small || modInfo.allowSmall
   decimal = new Decimal(decimal)
   if (isNaN(decimal.sign) || isNaN(decimal.layer) || isNaN(decimal.mag)) {
       player.hasNaN = true;
       return "NaN"
   }
   if (decimal.sign < 0) return "-" + format(decimal.neg(), precision, small)
   if (decimal.mag == Number.POSITIVE_INFINITY) return "Infinity"
   if ((options.notation === "scientific" || options.notation === "scientific2" || options.notation === "mixed scientific" || options.notation === "default") &&
       decimal.gte(1e9) && !(decimal.lt("1e100") &&
       (options.notation === "mixed scientific" || options.notation === "default"))) {
       return formatScientificNumber(decimal, precision)
   }
   if (options.notation === 'mixed scientific' || options.notation === 'default') {
       if (decimal.lt("1e100") && decimal.gte(1e9)) return standardFormat(decimal, precision)
   }
   if (decimal.gte("eeee1000")) {
       var slog = decimal.slog()
       if (slog.gte(1e6)) return "F" + format(slog.floor())
       else return Decimal.pow(10, slog.sub(slog.floor())).toStringWithDecimalPlaces(3) + "F" + commaFormat(slog.floor(), 0)
   }
   else if ((options.notation === 'mixed scientific' || options.notation === 'default') && decimal.gte("1e1000000")) return exponentialFormat(decimal, 0, false)
   else if ((options.notation === 'mixed scientific' || options.notation === 'default') && decimal.gte("1e10000")) return exponentialFormat(decimal, 0)
   else if (decimal.gte("1e1e9")) return exponentialFormat(decimal, 0, false)
   else if (decimal.gte("1e1e6")) return exponentialFormat(decimal, 0)
   else if (decimal.gte("1e10000")) return exponentialFormat(decimal, 1)
   else if (decimal.gte(1e9)) return exponentialFormat(decimal, precision)
   else if (decimal.gte(1e3)) return commaFormat(decimal, 0)
   else if (decimal.gte(1)) {
       if ((decimal.sub(Math.floor(decimal))).eq(0)) {
           return commaFormat(decimal, 0)
       } else {
           return commaFormat(decimal, 3)
       }
   }
   else if (decimal.gte(0.0001) || !small) return regularFormat(decimal, precision)
   else if (decimal.eq(0)) return (0).toFixed(precision)


   decimal = invertOOM(decimal)
   let val = ""
   if (decimal.lt("1e1000")){
       val = exponentialFormat(decimal, precision)
       return val.replace(/([^(?:e|F)]*)$/, '-$1')
   }
   else  
       return format(decimal, precision) + "⁻¹"
}

function formatWhole(decimal) {
   decimal = new Decimal(decimal)
   if (decimal.gte(1e9)) return format(decimal, 2)
   if (decimal.lte(0.99) && !decimal.eq(0)) return format(decimal, 2)
   return format(decimal, 0)
}

function formatTime(s) {
   if (s < 60) return (Math.floor(s)) + "s " + ((s % 1) * 1000).toPrecision(3) + "ms"
   else if (s < 3600) return formatWhole(Math.floor(s / 60)) + "m " + format(s % 60) + "s"
   else if (s < 86400) return formatWhole(Math.floor(s / 3600)) + "h " + formatWhole(Math.floor(s / 60) % 60) + "m " + format(s % 60) + "s"
   else if (s < 31536000) return formatWhole(Math.floor(s / 86400) % 365) + "d " + formatWhole(Math.floor(s / 3600) % 24) + "h " + formatWhole(Math.floor(s / 60) % 60) + "m " + format(s % 60) + "s"
   else return formatWhole(Math.floor(s / 31536000)) + "yrs " + formatWhole(Math.floor(s / 86400) % 365) + "d " + formatWhole(Math.floor(s / 3600) % 24) + "h " + formatWhole(Math.floor(s / 60) % 60) + "m " + format(s % 60) + "s"
}

function toPlaces(x, precision, maxAccepted) {
   if (precision > 100) precision = 100
   if (precision < 0) precision = 0
   x = new Decimal(x)
   let result = x.toStringWithDecimalPlaces(precision)
   if (new Decimal(result).gte(maxAccepted)) {
       result = new Decimal(maxAccepted - Math.pow(0.1, precision)).toStringWithDecimalPlaces(precision)
   }
   return result
}

// Will also display very small numbers
function formatSmall(x, precision=2) {
   return format(x, precision, true)   
}

function invertOOM(x){
   let e = x.log10().ceil()
   let m = x.div(Decimal.pow(10, e))
   e = e.neg()
   x = new Decimal(10).pow(e).times(m)
   return x
}
