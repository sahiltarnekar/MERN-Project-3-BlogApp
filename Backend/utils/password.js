const bcrypt = require("bcryptjs");
exports.plainToHash = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

exports.hashToplain = async (password, hash_pass) => {
  // compare the plain password with the hashed password
  return await bcrypt.compare(password, hash_pass);
};
