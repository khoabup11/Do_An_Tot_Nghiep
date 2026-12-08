require('dotenv').config();
const paypal = require('@paypal/checkout-server-sdk');

function testPayPalConfig() {
  console.log('🔍 ===== Testing PayPal Configuration =====\n');
  
  // 1. Kiểm tra env variables
  const clientId = process.env.PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;
  const environment = process.env.PAYPAL_ENVIRONMENT || 'sandbox';
  const exchangeRate = process.env.USD_TO_VND_RATE || '25000';
  
  console.log('1. Environment Variables:');
  console.log('   PAYPAL_CLIENT_ID:', clientId ? `${clientId.substring(0, 20)}... (length: ${clientId.length})` : '❌ MISSING');
  console.log('   PAYPAL_CLIENT_SECRET:', clientSecret ? `${clientSecret.substring(0, 20)}... (length: ${clientSecret.length})` : '❌ MISSING');
  console.log('   PAYPAL_ENVIRONMENT:', environment);
  console.log('   USD_TO_VND_RATE:', exchangeRate);
  
  // Kiểm tra Client ID và Secret có giống nhau không
  if (clientId && clientSecret && clientId === clientSecret) {
    console.log('\n⚠️  WARNING: Client ID và Client Secret GIỐNG NHAU!');
    console.log('   Đây là lỗi cấu hình. Client ID và Secret phải khác nhau.');
    console.log('   Vui lòng lấy lại credentials từ PayPal Developer Dashboard.\n');
  }
  
  if (!clientId || !clientSecret) {
    console.log('\n❌ ERROR: Missing PayPal credentials!');
    console.log('   Vui lòng thêm vào file server/.env:');
    console.log('   PAYPAL_CLIENT_ID=your-client-id');
    console.log('   PAYPAL_CLIENT_SECRET=your-secret');
    return;
  }
  
  if (clientId.length < 20 || clientSecret.length < 20) {
    console.log('\n⚠️  WARNING: Client ID hoặc Secret quá ngắn (< 20 ký tự)');
    console.log('   Có thể credentials không hợp lệ.');
  }
  
  // 2. Kiểm tra tạo client
  console.log('\n2. Testing PayPal Client Creation:');
  try {
    let paypalEnvironment;
    if (environment === 'live') {
      paypalEnvironment = new paypal.core.LiveEnvironment(clientId, clientSecret);
      console.log('   Environment: Live (Production)');
    } else {
      paypalEnvironment = new paypal.core.SandboxEnvironment(clientId, clientSecret);
      console.log('   Environment: Sandbox (Test)');
    }
    
    const client = new paypal.core.PayPalHttpClient(paypalEnvironment);
    console.log('   ✅ Client created successfully');
    
    console.log('\n✅ PayPal configuration is VALID!');
    console.log('\n💡 Next steps:');
    console.log('   1. Restart server: npm run dev');
    console.log('   2. Test payment on checkout page');
    console.log('   3. Check console logs for [PayPal] messages');
    
  } catch (err) {
    console.log('\n❌ ERROR creating PayPal client:');
    console.log('   Message:', err.message);
    
    if (err.message.includes('Invalid credentials') || err.message.includes('401')) {
      console.log('\n💡 Possible fixes:');
      console.log('   1. Kiểm tra Client ID và Secret có đúng không');
      console.log('   2. Đảm bảo đang dùng Sandbox credentials với PAYPAL_ENVIRONMENT=sandbox');
      console.log('   3. Hoặc Live credentials với PAYPAL_ENVIRONMENT=live');
      console.log('   4. Lấy lại credentials từ: https://developer.paypal.com/');
    } else if (err.message.includes('Network') || err.message.includes('ECONNREFUSED')) {
      console.log('\n💡 Possible fixes:');
      console.log('   1. Kiểm tra internet connection');
      console.log('   2. Kiểm tra firewall không chặn PayPal API');
      console.log('   3. Thử lại sau vài phút');
    } else {
      console.log('   Stack:', err.stack);
    }
  }
  
  console.log('\n==========================================\n');
}

testPayPalConfig();

