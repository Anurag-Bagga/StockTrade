const {model} = require("mongoose");

const {PositionsSchema} = require("../Schema/PositonsSchema");

const PositionsModel = new model("Position",PositionsSchema);

module.exports = {PositionsModel};