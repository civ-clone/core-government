"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlayerGovernment = void 0;
const AvailableGovernmentRegistry_1 = require("./AvailableGovernmentRegistry");
const DataObject_1 = require("@civ-clone/core-data-object/DataObject");
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const Availability_1 = require("./Rules/Availability");
const Changed_1 = require("./Rules/Changed");
class PlayerGovernment extends DataObject_1.DataObject {
    constructor(player, availableGovernmentRegistry = AvailableGovernmentRegistry_1.instance, rulesRegistry = RuleRegistry_1.instance) {
        super();
        this._government = null;
        this._player = player;
        this._availableGovernmentRegistry = availableGovernmentRegistry;
        this._rulesRegistry = rulesRegistry;
        this.addKey('available', 'current');
    }
    available() {
        return this._availableGovernmentRegistry.filter((GovernmentType) => this._rulesRegistry
            .get(Availability_1.default)
            .some((rule) => rule.validate(GovernmentType, this._player)));
    }
    current() {
        return this._government;
    }
    is(...governments) {
        return governments.some((Government) => this._government instanceof Government);
    }
    player() {
        return this._player;
    }
    set(government) {
        const previous = this._government;
        this._government = government;
        this._rulesRegistry.process(Changed_1.default, this._player, government, previous);
    }
}
exports.PlayerGovernment = PlayerGovernment;
PlayerGovernment.transient = [
    '_availableGovernmentRegistry',
    '_rulesRegistry',
];
exports.default = PlayerGovernment;
//# sourceMappingURL=PlayerGovernment.js.map