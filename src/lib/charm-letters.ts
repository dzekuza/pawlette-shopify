/** Letter charms are A–Z without accents, so a typed name keeps its base letters: "Žara" becomes "ZARA", not "ARA". */
export const toCharmLetters = (raw: string) => raw.toUpperCase().normalize('NFD').replace(/[^A-Z0-9]/g, '')
