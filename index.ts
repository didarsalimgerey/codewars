declare global {
  interface String {
    isUpperCase(): boolean
  }
}
type CaseCipher = {
  shift: number
}
type CaseCipherConstructor = {
  new (shift: number): CaseCipher
}
const isUppercaseASCII = (ch: string): boolean => ch >= 'A' && ch <= 'Z'
Object.defineProperty(String.prototype, 'isUpperCase', {
  value: function () {
    return String(this) === this.toUpperCase()
  }
})
const CaseCipher: CaseCipherConstructor = function (this: CaseCipher, shift: number) {
	this.shift = shift	
} as any
CaseCipher.prototype.encode = function(str: string): string {
	const res = []
	for (let i = 0; i < str.length; i++) {
		const ch = str.charCodeAt(i) + this.shift
		if (ch > 122) {
			const overflow = Math.abs(122 - ch)
			res.push(String.fromCharCode(96 + overflow))
			// console.log('overflow', overflow, 96 + overflow, String.fromCharCode(96 + overflow))
		} else res.push(String.fromCharCode(ch))
	}
	return res.join('')
}
CaseCipher.prototype.decode = function(str: string): string {
	// console.log('shift ', this.shift)
	const res = []
	for (let i = 0; i < str.length; i++) {
		const ch = str.charCodeAt(i) - this.shift
		if ((ch >= 65 && ch <= 90) || (ch >= 97 && ch <= 122)) {
			res.push(String.fromCharCode(ch))
		} else {
			const overflow = Math.abs(96 - ch)
			res.push(String.fromCharCode(122 - overflow))
		}
	}
	return res.join('')
}
/**
 * @param {string} str 
 * @returns {string}
 */
function pigIt(str: string): string {
  return str.split(' ').map((w) => /\p{P}/u.test(w) ? w : w.slice(1, w.length) + w[0] + 'ay').join(' ')
}
function main() {
  const c = new CaseCipher(5)
  console.log('string'.isUpperCase())
  console.log(pigIt('Pig latin is cool!'))
}
main()

export {}