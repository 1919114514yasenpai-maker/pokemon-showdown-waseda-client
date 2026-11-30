var Config = Config || {};

Config.version = "0.11.2";

Config.bannedwords = [];

Config.whitelist = [
	'wikipedia.org',
	'wikimedia.org',
	'wiktionary.org',
	'github.com',
	'railway.app',
	'web.app',
	'firebaseapp.com'
];

Config.defaultserver = {
	id: 'waseda',
	host: 'web-production-e51b720b.up.railway.app',
	port: 443,
	httpport: 443,
	altport: 80,
	registered: true
};

Config.rooms = [];
