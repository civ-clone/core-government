"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Changed = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
/**
 * A player's government set: the one it has now, and the one it had before (`null` for its first). The same government
 * set again is one of these too, so a rule that needs a real change compares the two.
 */
class Changed extends Rule_1.default {
}
exports.Changed = Changed;
exports.default = Changed;
//# sourceMappingURL=Changed.js.map