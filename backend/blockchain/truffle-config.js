/**
 * ZENO Truffle Configuration
 * Matches Solidity 0.5.0 exactly
 */

const config = {
  networks: {
    development: {
      host: "127.0.0.1",
      port: 7545,            // Ensure this matches your Ganache port
      network_id: "*",       // Match any network id
      gas: 6721975,          // Ganache default limit
    }
  },

  compilers: {
    solc: {
      // We use the exact string to tell Truffle to download this version
      version: "0.5.0",      
      settings: {
        optimizer: {
          enabled: true,
          runs: 200
        }
      }
    }
  }
};

// This export satisfies Node.js v22 (ESM)
export default config;

// This bridge satisfies Truffle CLI (CommonJS)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = config;
}