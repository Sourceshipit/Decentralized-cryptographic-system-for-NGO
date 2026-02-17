// -------------------------
// TYPES
// -------------------------

export interface Donation {
  id: string;
  donorName: string;
  donationType: "Money" | "Food" | "Clothing";
  amount: string;
  timestamp: string;
  previousHash: string;
  currentHash: string;
}

// -------------------------
// SIMPLE HASH FUNCTION
// (Demo blockchain style)
// -------------------------

export function generateHash(input: string): string {
  let hash = 0;

  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }

  return Math.abs(hash).toString(16).padStart(16, "0");
}

// -------------------------
// CREATE BLOCK
// -------------------------

export function createDonationBlock(
  donation: Omit<Donation, "id" | "timestamp" | "previousHash" | "currentHash">,
  previousHash: string
): Donation {

  const id = Math.random().toString(36).substring(7);
  const timestamp = new Date().toISOString();

  const blockData =
    donation.donorName +
    donation.donationType +
    donation.amount +
    timestamp +
    previousHash;

  const currentHash = generateHash(blockData);

  return {
    id,
    donorName: donation.donorName,
    donationType: donation.donationType,
    amount: donation.amount,
    timestamp,
    previousHash,
    currentHash,
  };
}

// -------------------------
// GET ALL DONATIONS
// -------------------------

export function getDonations(): Donation[] {

  const stored = localStorage.getItem("ngo_donations");

  if (stored) {
    return JSON.parse(stored);
  }

  // Genesis block
  const genesisBlock: Donation = {
    id: "genesis",
    donorName: "System Genesis",
    donationType: "Money",
    amount: "0",
    timestamp: "2024-01-01T00:00:00.000Z",
    previousHash: "0000000000000000",
    currentHash: generateHash("genesis"),
  };

  const sampleDonations: Omit<Donation, "id" | "timestamp" | "previousHash" | "currentHash">[] = [
    { donorName: "John Smith", donationType: "Money", amount: "500" },
    { donorName: "Sarah Johnson", donationType: "Food", amount: "25 kg" },
    { donorName: "Michael Chen", donationType: "Clothing", amount: "15 items" },
    { donorName: "Emily Davis", donationType: "Money", amount: "1000" },
    { donorName: "David Wilson", donationType: "Food", amount: "50 kg" },
  ];

  const blocks: Donation[] = [genesisBlock];

  sampleDonations.forEach(d => {
    const prev = blocks[blocks.length - 1];
    const newBlock = createDonationBlock(d, prev.currentHash);
    blocks.push(newBlock);
  });

  localStorage.setItem("ngo_donations", JSON.stringify(blocks));

  return blocks;
}

// -------------------------
// ADD DONATION
// -------------------------

export function addDonation(
  donation: Omit<Donation, "id" | "timestamp" | "previousHash" | "currentHash">
): Donation {

  const donations = getDonations();
  const previousBlock = donations[donations.length - 1];

  const newBlock = createDonationBlock(donation, previousBlock.currentHash);

  donations.push(newBlock);

  localStorage.setItem("ngo_donations", JSON.stringify(donations));

  return newBlock;
}

// -------------------------
// VERIFY HASH
// -------------------------

export function verifyDonation(hash: string): Donation | null {

  const donations = getDonations();

  return donations.find(d => d.currentHash === hash) || null;
}

// -------------------------
// DELETE DONATION
// -------------------------

export function deleteDonation(id: string): boolean {

  const donations = getDonations();
  const initialLength = donations.length;

  const filtered = donations.filter(d => d.id !== id);

  if (filtered.length === initialLength) {
    return false; // Not found
  }

  localStorage.setItem("ngo_donations", JSON.stringify(filtered));
  return true;
}

// -------------------------
// ANALYTICS
// -------------------------

export function getAnalytics() {

  const donations = getDonations().filter(d => d.id !== "genesis");

  const totalDonors = new Set(donations.map(d => d.donorName)).size;
  const totalDonations = donations.length;

  let moneyCollected = 0;
  let foodDistributed = 0;
  let clothesDistributed = 0;

  donations.forEach(d => {

    const value = parseFloat(d.amount) || 0;

    if (d.donationType === "Money") moneyCollected += value;
    if (d.donationType === "Food") foodDistributed += value;
    if (d.donationType === "Clothing") clothesDistributed += value;
  });

  const distributionData = [
    { name: "Money", value: donations.filter(d => d.donationType === "Money").length },
    { name: "Food", value: donations.filter(d => d.donationType === "Food").length },
    { name: "Clothing", value: donations.filter(d => d.donationType === "Clothing").length },
  ];

  return {
    totalDonations,
    totalDonors,
    moneyCollected,
    foodDistributed,
    clothesDistributed,
    distributionData,
    recentDonations: donations.slice(-10).reverse(),
  };
}
