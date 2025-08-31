const isUppercaseASCII = (ch) => ch >= 'A' && ch <= 'Z'
String.prototype.isUpperCase = function() {
	return String(this) === this.toUpperCase()
	// return String(this).split('').every(isUppercaseASCII)
}
function CaseCipher(shift) {
	this.shift = shift	
}
CaseCipher.prototype.encode = function(str) {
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
CaseCipher.prototype.decode = function(str) {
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
function main() {
	console.log('TEST'.isUpperCase())
	const c = new CaseCipher(5)
	console.log(c.encode('Codewars'))
	console.log(c.encode('Codewars Rules'))
	console.log(c.decode(c.encode('Codewars')))
}
main()
