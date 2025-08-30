const { ethers } = require("hardhat");

async function main() {
  console.log("🚀 Deploying HydrogenCreditToken contract...");

  // Get the contract factory
  const HydrogenCreditToken = await ethers.getContractFactory("HydrogenCreditToken");

  // Deploy the contract
  const hydrogenCreditToken = await HydrogenCreditToken.deploy(
    "Green Hydrogen Credit Token",
    "H2C"
  );

  await hydrogenCreditToken.waitForDeployment();

  const contractAddress = await hydrogenCreditToken.getAddress();
  console.log("✅ HydrogenCreditToken deployed to:", contractAddress);

  // Get deployer address
  const [deployer] = await ethers.getSigners();
  console.log("👤 Deployer address:", deployer.address);

  // Verify deployment
  console.log("🔍 Verifying deployment...");
  
  const name = await hydrogenCreditToken.name();
  const symbol = await hydrogenCreditToken.symbol();
  const totalCredits = await hydrogenCreditToken.totalCredits();
  
  console.log("📋 Contract Details:");
  console.log("   Name:", name);
  console.log("   Symbol:", symbol);
  console.log("   Total Credits:", totalCredits.toString());
  console.log("   Admin Role:", await hydrogenCreditToken.hasRole(await hydrogenCreditToken.ADMIN_ROLE(), deployer.address));

  // Save deployment info
  const deploymentInfo = {
    contractAddress: contractAddress,
    deployerAddress: deployer.address,
    network: network.name,
    timestamp: new Date().toISOString(),
    contractName: "HydrogenCreditToken",
    contractSymbol: "H2C"
  };

  console.log("📄 Deployment Info:", JSON.stringify(deploymentInfo, null, 2));

  // Instructions for next steps
  console.log("\n📝 Next Steps:");
  console.log("1. Update your .env file with CONTRACT_ADDRESS=" + contractAddress);
  console.log("2. Assign roles to users using the assignRole function");
  console.log("3. Start minting credits with the mintCredit function");
  console.log("4. Test the contract functionality");

  return {
    contractAddress,
    deployerAddress: deployer.address,
    deploymentInfo
  };
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
