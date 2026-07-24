// =============================
// Contract Address
// =============================

const contractAddress = "0xa23d7bb51828befc6e064db2cc221c365d4fa0bc";


// =============================
// Contract ABI
// =============================

const contractABI = [
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_id",
				"type": "uint256"
			}
		],
		"name": "getItem",
		"outputs": [
			{ "internalType": "uint256", "name": "", "type": "uint256" },
			{ "internalType": "string", "name": "", "type": "string" },
			{ "internalType": "string", "name": "", "type": "string" },
			{ "internalType": "string", "name": "", "type": "string" },
			{ "internalType": "address", "name": "", "type": "address" },
			{ "internalType": "bool", "name": "", "type": "bool" }
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "itemCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "items",
		"outputs": [
			{ "internalType": "uint256", "name": "id", "type": "uint256" },
			{ "internalType": "string", "name": "itemName", "type": "string" },
			{ "internalType": "string", "name": "description", "type": "string" },
			{ "internalType": "string", "name": "location", "type": "string" },
			{ "internalType": "address", "name": "owner", "type": "address" },
			{ "internalType": "bool", "name": "isFound", "type": "bool" }
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_id",
				"type": "uint256"
			}
		],
		"name": "markItemAsFound",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_itemName",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_description",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_location",
				"type": "string"
			}
		],
		"name": "reportLostItem",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	}
];


// =============================
// Blockchain Variables
// =============================

let provider;
let signer;
let contract;


// =============================
// Connect Wallet Function
// =============================

async function connectWallet() {

	try {

		if (!window.ethereum) {
			alert("Please install MetaMask.");
			return;
		}

		await window.ethereum.request({
			method: "eth_requestAccounts"
		});

		provider = new ethers.providers.Web3Provider(window.ethereum);

		signer = provider.getSigner();

		contract = new ethers.Contract(
			contractAddress,
			contractABI,
			signer
		);

		alert("Wallet Connected Successfully!");

	} catch (error) {

		console.log(error);
		alert("Failed to connect wallet.");

	}
}


// =============================
// Report Lost Item
// =============================

async function reportItem() {

	try {

		const name = document.getElementById("itemName").value;
		const description = document.getElementById("description").value;
		const location = document.getElementById("location").value;

		const tx = await contract.reportLostItem(
			name,
			description,
			location
		);

		await tx.wait();

		alert("Item Reported Successfully!");

	} catch (error) {

		console.log(error);
		alert("Failed to report item.");

	}
}


// =============================
// Get Item Details
// =============================

async function getItem() {

	try {

		const id = document.getElementById("itemID").value;

		const item = await contract.getItem(id);

		document.getElementById("displayID").innerText = item[0];
		document.getElementById("displayName").innerText = item[1];
		document.getElementById("displayDescription").innerText = item[2];
		document.getElementById("displayLocation").innerText = item[3];
		document.getElementById("displayOwner").innerText = item[4];
		document.getElementById("displayStatus").innerText = item[5];

	} catch (error) {

		console.log(error);
		alert("Failed to fetch item details.");

	}
}


// =============================
// Mark Item As Found
// =============================

async function markFound() {

	try {

		const id = document.getElementById("foundID").value;

		const tx = await contract.markItemAsFound(id);

		await tx.wait();

		alert("Item Marked As Found!");

	} catch (error) {

		console.log(error);
		alert("Failed to update item status.");

	}
}


// =============================
// Button Event Listeners
// =============================

document.getElementById("connectWallet").onclick = connectWallet;

document.getElementById("reportButton").onclick = reportItem;

document.getElementById("getButton").onclick = getItem;

document.getElementById("foundButton").onclick = markFound;