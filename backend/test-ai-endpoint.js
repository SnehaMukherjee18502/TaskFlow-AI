/**
 * Test script for AI Task Generator
 * Run: node test-ai-endpoint.js
 * 
 * This script tests the AI task generation endpoint with various scenarios
 */

const jwt = require('jsonwebtoken');

const TEST_CONFIG = {
  API_URL: 'http://localhost:5000/api',
  JWT_SECRET: 'supersecretkey123',
  USER_ID: '6a0764fb365fe758d6f2744d',
  GOALS: [
    'Build a full stack portfolio website',
    'Learn machine learning',
    'Deploy a React app to production',
    'Write a technical blog post',
    'Organize home office setup',
  ],
};

// Utility: Generate JWT token
function generateToken() {
  return jwt.sign({ id: TEST_CONFIG.USER_ID }, TEST_CONFIG.JWT_SECRET, {
    expiresIn: '1h',
  });
}

// Utility: Sleep
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Utility: Make API request
async function makeRequest(endpoint, method = 'GET', body = null) {
  const token = generateToken();
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${TEST_CONFIG.API_URL}${endpoint}`, options);
    const data = await response.json();
    return { status: response.status, data };
  } catch (error) {
    return { status: 0, error: error.message };
  }
}

// Test 1: Health Check
async function testHealthCheck() {
  console.log('\n✅ Test 1: Health Check');
  console.log('  Testing: GET /health');
  
  try {
    const response = await fetch('http://localhost:5000/api/health');
    const data = await response.json();
    console.log(`  Status: ${response.status}`);
    console.log(`  Response:`, data);
    return response.status === 200;
  } catch (error) {
    console.log(`  ❌ Error: ${error.message}`);
    return false;
  }
}

// Test 2: Auth Validation
async function testAuthValidation() {
  console.log('\n✅ Test 2: Auth Validation');
  console.log('  Testing: Unauthorized request');
  
  try {
    const response = await fetch(`${TEST_CONFIG.API_URL}/ai/generate-tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ goal: 'Test' }),
    });
    console.log(`  Status: ${response.status}`);
    console.log(`  Expected 401, got ${response.status}`);
    return response.status === 401;
  } catch (error) {
    console.log(`  ❌ Error: ${error.message}`);
    return false;
  }
}

// Test 3: Empty Goal Validation
async function testEmptyGoalValidation() {
  console.log('\n✅ Test 3: Empty Goal Validation');
  console.log('  Testing: POST /ai/generate-tasks with empty goal');
  
  const result = await makeRequest('/ai/generate-tasks', 'POST', { goal: '' });
  console.log(`  Status: ${result.status}`);
  console.log(`  Response:`, result.data);
  return result.status === 400;
}

// Test 4: Task Generation
async function testTaskGeneration(goal) {
  console.log(`\n✅ Task Generation Test: "${goal}"`);
  console.log('  Testing: POST /ai/generate-tasks with valid goal');
  
  const startTime = Date.now();
  const result = await makeRequest('/ai/generate-tasks', 'POST', { goal });
  const duration = Date.now() - startTime;
  
  console.log(`  Status: ${result.status}`);
  console.log(`  Duration: ${duration}ms`);
  
  if (result.error) {
    console.log(`  ❌ Error: ${result.error}`);
    return false;
  }
  
  if (result.status === 200 && Array.isArray(result.data)) {
    console.log(`  ✅ Generated ${result.data.length} tasks:`);
    result.data.forEach((task, i) => {
      console.log(`     ${i + 1}. ${task.title} (${task.priority})`);
    });
    return true;
  } else if (result.status === 500) {
    console.log(`  ❌ Server Error: ${result.data?.message}`);
    return false;
  }
  
  return false;
}

// Main test runner
async function runTests() {
  console.log('🚀 AI Task Generator - Test Suite');
  console.log('==================================\n');
  console.log(`API URL: ${TEST_CONFIG.API_URL}`);
  console.log(`Testing ${TEST_CONFIG.GOALS.length} different goals\n`);

  const results = [];

  // Run sequential tests
  console.log('📋 Pre-flight Checks:');
  results.push(['Health Check', await testHealthCheck()]);
  results.push(['Auth Validation', await testAuthValidation()]);
  results.push(['Empty Goal Validation', await testEmptyGoalValidation()]);

  console.log('\n📝 Task Generation Tests:');
  for (const goal of TEST_CONFIG.GOALS) {
    const success = await testTaskGeneration(goal);
    results.push([goal, success]);
    await sleep(1000); // Rate limiting
  }

  // Summary
  console.log('\n\n📊 Test Summary:');
  console.log('===============');
  const passed = results.filter(r => r[1]).length;
  const total = results.length;
  
  results.forEach(([name, success]) => {
    const icon = success ? '✅' : '❌';
    console.log(`${icon} ${name}`);
  });
  
  console.log(`\nPassed: ${passed}/${total} (${Math.round(passed / total * 100)}%)`);
  
  if (passed === total) {
    console.log('\n🎉 All tests passed! System is ready for production.\n');
  } else {
    console.log('\n⚠️  Some tests failed. Please check the configuration.\n');
  }
}

// Run tests if this is the main module
if (require.main === module) {
  runTests().catch(err => {
    console.error('Test suite failed:', err);
    process.exit(1);
  });
}

module.exports = { makeRequest, generateToken };
