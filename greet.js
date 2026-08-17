// A tiny greeting helper.

function greet(name) {
	return `Hello, ${name || 'World'}!`;
}

if (require.main === module) {
	console.log(greet('GitHub'));
}

if (typeof module !== 'undefined' && module.exports) {
	module.exports = { greet };
}
