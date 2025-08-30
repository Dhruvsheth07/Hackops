const { ethers } = require('ethers');
const HydrogenCreditToken = require('../artifacts/contracts/HydrogenCreditToken.sol/HydrogenCreditToken.json');

class BlockchainService {
  constructor() {
    this.provider = null;
    this.contract = null;
    this.signer = null;
    this.isInitialized = false;
  }

  /**
   * Initialize blockchain service
   */
  async initialize() {
    try {
      // Initialize provider
      if (process.env.NODE_ENV === 'development') {
        // Use local hardhat network
        this.provider = new ethers.JsonRpcProvider('http://127.0.0.1:8545');
      } else {
        // Use Infura or other provider
        this.provider = new ethers.JsonRpcProvider(process.env.INFURA_URL);
      }

      // Initialize signer
      this.signer = new ethers.Wallet(process.env.PRIVATE_KEY, this.provider);

      // Initialize contract
      const contractAddress = process.env.CONTRACT_ADDRESS;
      if (!contractAddress) {
        throw new Error('CONTRACT_ADDRESS not found in environment variables');
      }

      this.contract = new ethers.Contract(
        contractAddress,
        HydrogenCreditToken.abi,
        this.signer
      );

      this.isInitialized = true;
      console.log('✅ Blockchain service initialized');
      console.log('📋 Contract address:', contractAddress);
      console.log('👤 Signer address:', this.signer.address);

    } catch (error) {
      console.error('❌ Failed to initialize blockchain service:', error);
      throw error;
    }
  }

  /**
   * Mint a new hydrogen credit
   */
  async mintCredit(creditData) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      const {
        to,
        amount,
        productionDate,
        certificationDate,
        expiryDate,
        productionMethod,
        energySource,
        carbonIntensity,
        location,
        facility,
        certification
      } = creditData;

      console.log('🪙 Minting credit...', { to, amount, productionMethod });

      const tx = await this.contract.mintCredit(
        to,
        ethers.parseUnits(amount.toString(), 0), // Convert to wei
        Math.floor(productionDate.getTime() / 1000),
        Math.floor(certificationDate.getTime() / 1000),
        Math.floor(expiryDate.getTime() / 1000),
        productionMethod,
        energySource,
        carbonIntensity,
        JSON.stringify(location),
        JSON.stringify(facility),
        JSON.stringify(certification)
      );

      const receipt = await tx.wait();
      console.log('✅ Credit minted successfully');
      console.log('📋 Transaction hash:', receipt.hash);
      console.log('⛽ Gas used:', receipt.gasUsed.toString());

      // Get the token ID from the event
      const mintEvent = receipt.logs.find(log => {
        try {
          return this.contract.interface.parseLog(log);
        } catch {
          return false;
        }
      });

      let tokenId = null;
      if (mintEvent) {
        const parsedLog = this.contract.interface.parseLog(mintEvent);
        tokenId = parsedLog.args.tokenId;
      }

      return {
        success: true,
        transactionHash: receipt.hash,
        tokenId: tokenId,
        gasUsed: receipt.gasUsed.toString(),
        blockNumber: receipt.blockNumber
      };

    } catch (error) {
      console.error('❌ Failed to mint credit:', error);
      throw error;
    }
  }

  /**
   * Transfer credit ownership
   */
  async transferCredit(from, to, tokenId) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      console.log('🔄 Transferring credit...', { from, to, tokenId });

      const tx = await this.contract.transferCredit(from, to, tokenId);
      const receipt = await tx.wait();

      console.log('✅ Credit transferred successfully');
      console.log('📋 Transaction hash:', receipt.hash);

      return {
        success: true,
        transactionHash: receipt.hash,
        gasUsed: receipt.gasUsed.toString(),
        blockNumber: receipt.blockNumber
      };

    } catch (error) {
      console.error('❌ Failed to transfer credit:', error);
      throw error;
    }
  }

  /**
   * Retire a credit
   */
  async retireCredit(tokenId, reason) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      console.log('🔥 Retiring credit...', { tokenId, reason });

      const tx = await this.contract.retireCredit(tokenId, reason);
      const receipt = await tx.wait();

      console.log('✅ Credit retired successfully');
      console.log('📋 Transaction hash:', receipt.hash);

      return {
        success: true,
        transactionHash: receipt.hash,
        gasUsed: receipt.gasUsed.toString(),
        blockNumber: receipt.blockNumber
      };

    } catch (error) {
      console.error('❌ Failed to retire credit:', error);
      throw error;
    }
  }

  /**
   * Assign role to user
   */
  async assignRole(userAddress, role) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      console.log('👤 Assigning role...', { userAddress, role });

      const tx = await this.contract.assignRole(userAddress, role);
      const receipt = await tx.wait();

      console.log('✅ Role assigned successfully');
      console.log('📋 Transaction hash:', receipt.hash);

      return {
        success: true,
        transactionHash: receipt.hash,
        gasUsed: receipt.gasUsed.toString(),
        blockNumber: receipt.blockNumber
      };

    } catch (error) {
      console.error('❌ Failed to assign role:', error);
      throw error;
    }
  }

  /**
   * Get credit metadata from blockchain
   */
  async getCreditMetadata(tokenId) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      const metadata = await this.contract.getCreditMetadata(tokenId);
      
      return {
        amount: ethers.formatUnits(metadata.amount, 0),
        productionDate: new Date(metadata.productionDate * 1000),
        certificationDate: new Date(metadata.certificationDate * 1000),
        expiryDate: new Date(metadata.expiryDate * 1000),
        productionMethod: metadata.productionMethod,
        energySource: metadata.energySource,
        carbonIntensity: metadata.carbonIntensity,
        location: JSON.parse(metadata.location),
        facility: JSON.parse(metadata.facility),
        certification: JSON.parse(metadata.certification),
        isRetired: metadata.isRetired,
        retirementReason: metadata.retirementReason
      };

    } catch (error) {
      console.error('❌ Failed to get credit metadata:', error);
      throw error;
    }
  }

  /**
   * Get total credits minted
   */
  async getTotalCredits() {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      const total = await this.contract.totalCredits();
      return total.toString();
    } catch (error) {
      console.error('❌ Failed to get total credits:', error);
      throw error;
    }
  }

  /**
   * Check if credit is expired
   */
  async isExpired(tokenId) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      return await this.contract.isExpired(tokenId);
    } catch (error) {
      console.error('❌ Failed to check if credit is expired:', error);
      throw error;
    }
  }

  /**
   * Check if credit is retired
   */
  async isRetired(tokenId) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      return await this.contract.isRetired(tokenId);
    } catch (error) {
      console.error('❌ Failed to check if credit is retired:', error);
      throw error;
    }
  }

  /**
   * Get user role
   */
  async getUserRole(userAddress) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      return await this.contract.getUserRole(userAddress);
    } catch (error) {
      console.error('❌ Failed to get user role:', error);
      throw error;
    }
  }

  /**
   * Get contract balance
   */
  async getContractBalance() {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      const balance = await this.provider.getBalance(this.contract.target);
      return ethers.formatEther(balance);
    } catch (error) {
      console.error('❌ Failed to get contract balance:', error);
      throw error;
    }
  }

  /**
   * Get signer balance
   */
  async getSignerBalance() {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      const balance = await this.provider.getBalance(this.signer.address);
      return ethers.formatEther(balance);
    } catch (error) {
      console.error('❌ Failed to get signer balance:', error);
      throw error;
    }
  }

  /**
   * Get network information
   */
  async getNetworkInfo() {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      const network = await this.provider.getNetwork();
      const blockNumber = await this.provider.getBlockNumber();
      
      return {
        chainId: network.chainId,
        name: network.name,
        blockNumber: blockNumber.toString()
      };
    } catch (error) {
      console.error('❌ Failed to get network info:', error);
      throw error;
    }
  }
}

module.exports = new BlockchainService();
