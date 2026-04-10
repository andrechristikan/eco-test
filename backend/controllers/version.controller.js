const config = require('../config');

exports.version = async (_req, res) => {
  const result = {
    name: config.appName,
    version: config.appVersion,
    env: config.nodeEnv,
  };

  return res
    .status(200)
    .json({ success: true, msg: 'Version info retrieved', data: result }); 
};
