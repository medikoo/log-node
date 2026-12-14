"use strict";

const { join } = require("path");
const { includeIgnoreFile } = require("eslint/config");
const node8Config = require("eslint-config-medikoo/node/8");

module.exports = [
	includeIgnoreFile(join(__dirname, ".gitignore")), ...node8Config,
	{ rules: { "id-length": "off", "no-bitwise": "off" } }
];
