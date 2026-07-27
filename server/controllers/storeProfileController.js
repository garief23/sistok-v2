const { StoreProfile } = require("../models/index.js");
const asyncHandler = require("../utils/asyncHandler.js");

// Singleton settings row (id=1), used to populate the printed receipt
// header on the frontend. Created lazily on first GET if missing.
const get = asyncHandler(async (req, res) => {
  let profile = await StoreProfile.findOne();
  if (!profile) {
    profile = await StoreProfile.create({
      storeName: "SISTOK STORE",
      address: "Jl. Raya Digital No. 123, Bandung",
      phone: "(022) 8000-9000",
    });
  }
  res.json(profile);
});

const update = asyncHandler(async (req, res) => {
  let profile = await StoreProfile.findOne();
  const { storeName, address, phone } = req.body;
  if (!profile) {
    profile = await StoreProfile.create({ storeName, address, phone });
  } else {
    await profile.update({ storeName, address, phone });
  }
  res.json(profile);
});

module.exports = { get, update };
