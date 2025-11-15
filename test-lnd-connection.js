// Test LND Connection for x402
// Run with: node test-lnd-connection.js

require('dotenv').config({ path: '.env.local' });
const fs = require('fs');
const path = require('path');

console.log('\n🔍 Testing LND Connection for x402\n');
console.log('=' .repeat(50));

// Check environment variables
console.log('\n1️⃣  Environment Variables:');
console.log('   LND_REST_URL:', process.env.LND_REST_URL || '❌ NOT SET');
console.log('   LND_MACAROON:', process.env.LND_MACAROON ? '✅ SET (hex string)' : '❌ NOT SET');
console.log('   LND_MACAROON_PATH:', process.env.LND_MACAROON_PATH || '❌ NOT SET');
console.log('   NEXT_PUBLIC_LN_RECEIVER_PUBKEY:', process.env.NEXT_PUBLIC_LN_RECEIVER_PUBKEY?.substring(0, 20) + '...' || '❌ NOT SET');

// Check macaroon file
console.log('\n2️⃣  Macaroon File Check:');
if (process.env.LND_MACAROON_PATH) {
  const macaroonPath = process.env.LND_MACAROON_PATH;
  if (fs.existsSync(macaroonPath)) {
    const stats = fs.statSync(macaroonPath);
    console.log('   ✅ File exists:', macaroonPath);
    console.log('   📏 File size:', stats.size, 'bytes');

    // Read and convert to hex
    const macaroonBytes = fs.readFileSync(macaroonPath);
    const macaroonHex = macaroonBytes.toString('hex');
    console.log('   🔑 Hex length:', macaroonHex.length, 'chars');
    console.log('   🔑 Hex preview:', macaroonHex.substring(0, 40) + '...');

    // Set it for x402
    process.env.LND_MACAROON = macaroonHex;
  } else {
    console.log('   ❌ File NOT found:', macaroonPath);
    console.log('   💡 Check if Polar network is running and path is correct');
  }
} else {
  console.log('   ⚠️  LND_MACAROON_PATH not set');
}

// Test x402 invoice generation
console.log('\n3️⃣  Testing x402 Invoice Generation:');
try {
  const { createInvoice } = require('lightning-x402');

  console.log('   ✅ x402 module loaded successfully');

  const receiverPubkey = process.env.NEXT_PUBLIC_LN_RECEIVER_PUBKEY;
  console.log('   📡 Creating invoice with receiver:', receiverPubkey?.substring(0, 20) + '...');

  const invoiceJSON = createInvoice('Test invoice from x402', 2, receiverPubkey);
  const invoice = JSON.parse(invoiceJSON);

  console.log('\n   📄 Invoice Generated:');
  console.log('   ├─ ID:', invoice.id);
  console.log('   ├─ Amount:', invoice.amount_sats, 'sats');
  console.log('   ├─ Receiver Pubkey:', invoice.receiver_pubkey || 'Not set');
  console.log('   ├─ Has BOLT11:', !!invoice.bolt11 ? '✅ YES' : '❌ NO');
  console.log('   ├─ BOLT11 Length:', invoice.bolt11?.length || 0);
  console.log('   └─ BOLT11 Preview:', invoice.bolt11?.substring(0, 50) + '...' || 'Not generated');

  if (!invoice.bolt11 || invoice.bolt11.length < 100) {
    console.log('\n   ⚠️  WARNING: BOLT11 is too short or missing!');
    console.log('   💡 This means x402 could not connect to LND.');
    console.log('   💡 Check:');
    console.log('      - Is Polar running?');
    console.log('      - Is Alice node running?');
    console.log('      - Is LND_REST_URL correct? (https://127.0.0.1:8081)');
    console.log('      - Can you access Alice from Polar UI?');
  } else {
    console.log('\n   ✅ SUCCESS! Real BOLT11 invoice generated from Alice LND!');
  }

} catch (error) {
  console.log('   ❌ Error:', error.message);
  console.log('   Stack:', error.stack);
}

console.log('\n' + '='.repeat(50));
console.log('Test complete!\n');
