const mockData = require('../services/mockData.service');

exports.healthz = async (_req, res) => {
  return res.status(200).json({ status: 'ok' });
};

exports.readyz = async (_req, res) => {
  const state = mockData.getServiceState();

  if (!state.initialized) {
    return res.status(503).json({
      success: false,
      message: 'Service is not ready',
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Service is ready',
  });
};
