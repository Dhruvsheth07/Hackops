// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/Counters.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

/**
 * @title HydrogenCreditToken
 * @dev ERC721 token representing hydrogen credits with role-based access control
 */
contract HydrogenCreditToken is ERC721, AccessControl, Pausable, ReentrancyGuard {
    using Counters for Counters.Counter;
    using Strings for uint256;

    // Role definitions
    bytes32 public constant PRODUCER_ROLE = keccak256("PRODUCER_ROLE");
    bytes32 public constant CERTIFIER_ROLE = keccak256("CERTIFIER_ROLE");
    bytes32 public constant BUYER_ROLE = keccak256("BUYER_ROLE");
    bytes32 public constant AUDITOR_ROLE = keccak256("AUDITOR_ROLE");
    bytes32 public constant ADMIN_ROLE = keccak256("ADMIN_ROLE");

    // Token counter
    Counters.Counter private _tokenIds;

    // Credit metadata structure
    struct CreditMetadata {
        uint256 amount;           // Amount in kg
        uint256 productionDate;   // Unix timestamp
        uint256 certificationDate; // Unix timestamp
        uint256 expiryDate;       // Unix timestamp
        string productionMethod;  // e.g., "electrolysis", "steam_methane_reforming"
        string energySource;      // e.g., "renewable", "nuclear"
        uint8 carbonIntensity;    // gCO2e/kg H2 (0-100)
        string location;          // JSON string with location data
        string facility;          // JSON string with facility data
        string certification;     // JSON string with certification data
        bool isRetired;           // Whether credit has been retired
        string retirementReason;  // Reason for retirement
    }

    // Mapping from token ID to metadata
    mapping(uint256 => CreditMetadata) public creditMetadata;

    // Mapping from address to role
    mapping(address => bytes32) public userRoles;

    // Events
    event CreditMinted(
        uint256 indexed tokenId,
        address indexed producer,
        address indexed certifier,
        uint256 amount,
        uint256 productionDate
    );

    event CreditTransferred(
        uint256 indexed tokenId,
        address indexed from,
        address indexed to,
        uint256 amount
    );

    event CreditRetired(
        uint256 indexed tokenId,
        address indexed owner,
        string reason
    );

    event UserRoleAssigned(
        address indexed user,
        bytes32 indexed role
    );

    event UserRoleRevoked(
        address indexed user,
        bytes32 indexed role
    );

    // Modifiers
    modifier onlyRole(bytes32 role) {
        require(hasRole(role, msg.sender) || hasRole(ADMIN_ROLE, msg.sender), 
                "HydrogenCreditToken: insufficient permissions");
        _;
    }

    modifier onlyTokenOwner(uint256 tokenId) {
        require(ownerOf(tokenId) == msg.sender || hasRole(ADMIN_ROLE, msg.sender), 
                "HydrogenCreditToken: not token owner");
        _;
    }

    modifier creditNotRetired(uint256 tokenId) {
        require(!creditMetadata[tokenId].isRetired, 
                "HydrogenCreditToken: credit already retired");
        _;
    }

    modifier creditNotExpired(uint256 tokenId) {
        require(creditMetadata[tokenId].expiryDate > block.timestamp, 
                "HydrogenCreditToken: credit expired");
        _;
    }

    /**
     * @dev Constructor
     * @param name Token name
     * @param symbol Token symbol
     */
    constructor(
        string memory name,
        string memory symbol
    ) ERC721(name, symbol) {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(ADMIN_ROLE, msg.sender);
    }

    /**
     * @dev Mint a new hydrogen credit (only certifiers can mint)
     * @param to Address to mint the credit to
     * @param amount Amount of hydrogen in kg
     * @param productionDate Unix timestamp of production
     * @param certificationDate Unix timestamp of certification
     * @param expiryDate Unix timestamp of expiry
     * @param productionMethod Method of production
     * @param energySource Source of energy
     * @param carbonIntensity Carbon intensity in gCO2e/kg H2
     * @param location JSON string with location data
     * @param facility JSON string with facility data
     * @param certification JSON string with certification data
     * @return tokenId The ID of the newly minted token
     */
    function mintCredit(
        address to,
        uint256 amount,
        uint256 productionDate,
        uint256 certificationDate,
        uint256 expiryDate,
        string memory productionMethod,
        string memory energySource,
        uint8 carbonIntensity,
        string memory location,
        string memory facility,
        string memory certification
    ) external onlyRole(CERTIFIER_ROLE) whenNotPaused nonReentrant returns (uint256) {
        require(to != address(0), "HydrogenCreditToken: invalid recipient");
        require(amount > 0, "HydrogenCreditToken: amount must be positive");
        require(productionDate <= block.timestamp, "HydrogenCreditToken: production date in future");
        require(certificationDate <= block.timestamp, "HydrogenCreditToken: certification date in future");
        require(expiryDate > block.timestamp, "HydrogenCreditToken: expiry date in past");
        require(carbonIntensity <= 100, "HydrogenCreditToken: invalid carbon intensity");

        _tokenIds.increment();
        uint256 newTokenId = _tokenIds.current();

        _safeMint(to, newTokenId);

        creditMetadata[newTokenId] = CreditMetadata({
            amount: amount,
            productionDate: productionDate,
            certificationDate: certificationDate,
            expiryDate: expiryDate,
            productionMethod: productionMethod,
            energySource: energySource,
            carbonIntensity: carbonIntensity,
            location: location,
            facility: facility,
            certification: certification,
            isRetired: false,
            retirementReason: ""
        });

        emit CreditMinted(newTokenId, to, msg.sender, amount, productionDate);
        return newTokenId;
    }

    /**
     * @dev Transfer credit ownership (only token owner or admin)
     * @param from Current owner
     * @param to New owner
     * @param tokenId Token ID to transfer
     */
    function transferCredit(
        address from,
        address to,
        uint256 tokenId
    ) external onlyTokenOwner(tokenId) creditNotRetired(tokenId) creditNotExpired(tokenId) whenNotPaused nonReentrant {
        require(to != address(0), "HydrogenCreditToken: invalid recipient");
        require(from != to, "HydrogenCreditToken: cannot transfer to self");

        _transfer(from, to, tokenId);
        emit CreditTransferred(tokenId, from, to, creditMetadata[tokenId].amount);
    }

    /**
     * @dev Retire a credit (burn it to prevent double counting)
     * @param tokenId Token ID to retire
     * @param reason Reason for retirement
     */
    function retireCredit(
        uint256 tokenId,
        string memory reason
    ) external onlyTokenOwner(tokenId) creditNotRetired(tokenId) whenNotPaused nonReentrant {
        require(bytes(reason).length > 0, "HydrogenCreditToken: retirement reason required");

        creditMetadata[tokenId].isRetired = true;
        creditMetadata[tokenId].retirementReason = reason;

        _burn(tokenId);
        emit CreditRetired(tokenId, msg.sender, reason);
    }

    /**
     * @dev Assign role to user (only admin)
     * @param user Address to assign role to
     * @param role Role to assign
     */
    function assignRole(address user, bytes32 role) external onlyRole(ADMIN_ROLE) {
        require(user != address(0), "HydrogenCreditToken: invalid user address");
        require(role != bytes32(0), "HydrogenCreditToken: invalid role");

        _grantRole(role, user);
        userRoles[user] = role;
        emit UserRoleAssigned(user, role);
    }

    /**
     * @dev Revoke role from user (only admin)
     * @param user Address to revoke role from
     * @param role Role to revoke
     */
    function revokeRole(address user, bytes32 role) external onlyRole(ADMIN_ROLE) {
        require(user != address(0), "HydrogenCreditToken: invalid user address");

        _revokeRole(role, user);
        userRoles[user] = bytes32(0);
        emit UserRoleRevoked(user, role);
    }

    /**
     * @dev Get credit metadata
     * @param tokenId Token ID
     * @return metadata Credit metadata
     */
    function getCreditMetadata(uint256 tokenId) external view returns (CreditMetadata memory) {
        require(_exists(tokenId), "HydrogenCreditToken: token does not exist");
        return creditMetadata[tokenId];
    }

    /**
     * @dev Get total number of credits minted
     * @return Total number of credits
     */
    function totalCredits() external view returns (uint256) {
        return _tokenIds.current();
    }

    /**
     * @dev Check if credit is expired
     * @param tokenId Token ID
     * @return True if expired
     */
    function isExpired(uint256 tokenId) external view returns (bool) {
        require(_exists(tokenId), "HydrogenCreditToken: token does not exist");
        return creditMetadata[tokenId].expiryDate <= block.timestamp;
    }

    /**
     * @dev Check if credit is retired
     * @param tokenId Token ID
     * @return True if retired
     */
    function isRetired(uint256 tokenId) external view returns (bool) {
        require(_exists(tokenId), "HydrogenCreditToken: token does not exist");
        return creditMetadata[tokenId].isRetired;
    }

    /**
     * @dev Get user role
     * @param user User address
     * @return Role of the user
     */
    function getUserRole(address user) external view returns (bytes32) {
        return userRoles[user];
    }

    /**
     * @dev Pause contract (only admin)
     */
    function pause() external onlyRole(ADMIN_ROLE) {
        _pause();
    }

    /**
     * @dev Unpause contract (only admin)
     */
    function unpause() external onlyRole(ADMIN_ROLE) {
        _unpause();
    }

    /**
     * @dev Override _beforeTokenTransfer to add custom logic
     */
    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 firstTokenId,
        uint256 batchSize
    ) internal virtual override {
        super._beforeTokenTransfer(from, to, firstTokenId, batchSize);
        
        // Check if credit is retired
        if (from != address(0)) { // Not minting
            require(!creditMetadata[firstTokenId].isRetired, 
                    "HydrogenCreditToken: cannot transfer retired credit");
        }
    }

    /**
     * @dev Override supportsInterface
     */
    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, AccessControl)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }

    /**
     * @dev Override tokenURI to return metadata
     */
    function tokenURI(uint256 tokenId) public view virtual override returns (string memory) {
        require(_exists(tokenId), "HydrogenCreditToken: token does not exist");
        
        return string(abi.encodePacked(
            "data:application/json;base64,",
            _base64Encode(bytes(_generateMetadata(tokenId)))
        ));
    }

    /**
     * @dev Generate metadata JSON for token
     */
    function _generateMetadata(uint256 tokenId) internal view returns (string memory) {
        CreditMetadata memory metadata = creditMetadata[tokenId];
        
        return string(abi.encodePacked(
            '{"name":"Hydrogen Credit #', tokenId.toString(), '",',
            '"description":"Green Hydrogen Credit Token",',
            '"attributes":[',
            '{"trait_type":"Amount","value":"', metadata.amount.toString(), ' kg"},',
            '{"trait_type":"Production Method","value":"', metadata.productionMethod, '"},',
            '{"trait_type":"Energy Source","value":"', metadata.energySource, '"},',
            '{"trait_type":"Carbon Intensity","value":"', _uint8ToString(metadata.carbonIntensity), ' gCO2e/kg"},',
            '{"trait_type":"Production Date","value":"', metadata.productionDate.toString(), '"},',
            '{"trait_type":"Certification Date","value":"', metadata.certificationDate.toString(), '"},',
            '{"trait_type":"Expiry Date","value":"', metadata.expiryDate.toString(), '"},',
            '{"trait_type":"Retired","value":"', metadata.isRetired ? "true" : "false", '"}',
            ']}'
        ));
    }

    /**
     * @dev Convert uint8 to string
     */
    function _uint8ToString(uint8 value) internal pure returns (string memory) {
        if (value == 0) return "0";
        
        uint8 temp = value;
        uint8 digits;
        while (temp != 0) {
            digits++;
            temp /= 10;
        }
        
        bytes memory buffer = new bytes(digits);
        while (value != 0) {
            digits -= 1;
            buffer[digits] = bytes1(uint8(48 + uint8(value % 10)));
            value /= 10;
        }
        return string(buffer);
    }

    /**
     * @dev Base64 encoding function
     */
    function _base64Encode(bytes memory data) internal pure returns (string memory) {
        string memory table = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        uint256 len = data.length;
        if (len == 0) return "";

        uint256 encodedLen = 4 * ((len + 2) / 3);
        bytes memory result = new bytes(encodedLen);

        uint256 i = 0;
        uint256 j = 0;

        while (i < len) {
            uint256 a = i < len ? uint8(data[i++]) : 0;
            uint256 b = i < len ? uint8(data[i++]) : 0;
            uint256 c = i < len ? uint8(data[i++]) : 0;

            uint256 triple = (a << 16) + (b << 8) + c;

            result[j++] = bytes1(table[triple >> 18 & 0x3F]);
            result[j++] = bytes1(table[triple >> 12 & 0x3F]);
            result[j++] = bytes1(table[triple >> 6 & 0x3F]);
            result[j++] = bytes1(table[triple & 0x3F]);
        }

        // Adjust padding
        while (j > 0 && result[j - 1] == "=") {
            j--;
        }

        return string(result);
    }
}
