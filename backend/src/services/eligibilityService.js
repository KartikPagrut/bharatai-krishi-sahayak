function checkEligibility(farmer, scheme) {
  if (farmer.landSize <= scheme.eligibility.landMax) {
    return true;
  }
  return false;
}

module.exports = { checkEligibility };
