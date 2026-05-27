module.exports = {
  default: {
    require: ['tests/support/*.ts', 'tests/step-definitions/*.ts'],
    requireModule: ['ts-node/register'],
    format: ['progress']
  }
};