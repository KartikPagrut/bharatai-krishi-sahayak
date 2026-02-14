const Scheme = require("../models/Schema");

async function retrieveSchemes(query) {
  const schemes = await Scheme.find({
    $text: { $search: query }
  });

  return schemes;
}

module.exports = { retrieveSchemes };
