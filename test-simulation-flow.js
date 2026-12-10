/**
 * Test script for verifying complete simulation flow
 * Requirements: 3.1, 3.4, 6.1, 6.5, 2.2
 * 
 * This script tests:
 * 1. Start/stop functionality works correctly
 * 2. Machines update metrics every 3-10 seconds
 * 3. Ghost agents send messages when health < 30%
 * 4. At least one failure occurs every 60 seconds
 */

const { SimulationEngine } = require('./src/lib/simulation/SimulationEngine.ts');
const { MachineSimulator } = require('./src/lib/simulation/MachineSimulator.ts');
const { GhostAgentSimulator } = require('./src/lib/simulation/GhostAgentSimulator.ts');

// Test configuration
const config = {
  initialMachines: 3,
  machineTypes: ['motor', 'conveyor', 'lamp'],
  failureRate: 0.3,
  repairRate: 0.5,
  updateInterval: 5000,
};

let testResults = {
  startStop: false,
  metricsUpdate: false,
  ghostMessages: false,
  failureRate: false,
};

let updateCount = 0;
let lastUpdateTime = Date.now();
let updateIntervals = [];
let ghostMessagesReceived = [];
let failureEvents = [];

// Create simulation engine
console.log('Creating simulation engine...');
const engine = new SimulationEngine(config, (state) => {
  const now = Date.now();
  const interval = now - lastUpdateTime;
  
  if (updateCount > 0) {
    updateIntervals.push(interval);
    console.log(`Update ${updateCount}: Interval = ${interval}ms`);
  }
  
  lastUpdateTime = now;
  updateCount++;
  
  // Check for ghost messages
  if (state.messages.length > ghostMessagesReceived.length) {
    const newMessages = state.messages.slice(ghostMessagesReceived.length);
    newMessages.forEach(msg => {
      console.log(`Ghost message: ${msg.ghostName} - ${msg.content}`);
      ghostMessagesReceived.push(msg);
    });
  }
  
  // Check for failures
  state.machines.forEach((machine) => {
    if (machine.status === 'failed' || machine.status === 'error') {
      const existing = failureEvents.find(f => f.machineId === machine.id && f.status === machine.status);
      if (!existing) {
        console.log(`Failure detected: ${machine.name} - Status: ${machine.status}, Health: ${machine.metrics.health}%`);
        failureEvents.push({
          machineId: machine.id,
          status: machine.status,
          health: machine.metrics.health,
          timestamp: now,
        });
      }
    }
  });
});

// Test 1: Start/Stop functionality
console.log('\n=== Test 1: Start/Stop Functionality ===');
console.log('Starting simulation...');
engine.start();

setTimeout(() => {
  const state = engine.getState();
  if (state.status === 'running') {
    console.log('✓ Simulation started successfully');
    testResults.startStop = true;
  } else {
    console.log('✗ Simulation failed to start');
  }
  
  console.log('Stopping simulation...');
  engine.stop();
  
  setTimeout(() => {
    const stoppedState = engine.getState();
    if (stoppedState.status === 'stopped') {
      console.log('✓ Simulation stopped successfully');
    } else {
      console.log('✗ Simulation failed to stop');
      testResults.startStop = false;
    }
    
    // Restart for remaining tests
    console.log('\nRestarting simulation for remaining tests...');
    engine.start();
  }, 1000);
}, 2000);

// Test 2: Metrics update every 3-10 seconds
setTimeout(() => {
  console.log('\n=== Test 2: Metrics Update Interval ===');
  console.log(`Total updates: ${updateCount}`);
  console.log(`Update intervals: ${updateIntervals.map(i => `${i}ms`).join(', ')}`);
  
  const validIntervals = updateIntervals.filter(i => i >= 3000 && i <= 10000);
  const percentValid = (validIntervals.length / updateIntervals.length) * 100;
  
  console.log(`Valid intervals (3-10s): ${validIntervals.length}/${updateIntervals.length} (${percentValid.toFixed(1)}%)`);
  
  if (percentValid >= 80) {
    console.log('✓ Metrics update within expected interval');
    testResults.metricsUpdate = true;
  } else {
    console.log('✗ Metrics update interval outside expected range');
  }
}, 35000);

// Test 3: Ghost messages when health < 30%
setTimeout(() => {
  console.log('\n=== Test 3: Ghost Agent Messages ===');
  console.log(`Total ghost messages: ${ghostMessagesReceived.length}`);
  
  const repairMessages = ghostMessagesReceived.filter(m => m.type === 'repair');
  console.log(`Repair messages: ${repairMessages.length}`);
  
  if (repairMessages.length > 0) {
    console.log('✓ Ghost agents sent repair messages');
    testResults.ghostMessages = true;
  } else {
    console.log('⚠ No repair messages received (machines may be healthy)');
    // Check if any machine had health < 30%
    const state = engine.getState();
    let lowHealthDetected = false;
    state.machines.forEach(machine => {
      if (machine.metrics.health < 30) {
        lowHealthDetected = true;
      }
    });
    
    if (!lowHealthDetected) {
      console.log('  Note: No machines reached critical health (<30%)');
      testResults.ghostMessages = true; // Pass if no critical health
    }
  }
}, 40000);

// Test 4: At least one failure every 60 seconds
setTimeout(() => {
  console.log('\n=== Test 4: Failure Rate ===');
  console.log(`Total failure events: ${failureEvents.length}`);
  
  failureEvents.forEach((event, index) => {
    console.log(`  ${index + 1}. Machine ${event.machineId} - ${event.status} (Health: ${event.health}%)`);
  });
  
  if (failureEvents.length >= 1) {
    console.log('✓ At least one failure occurred');
    testResults.failureRate = true;
  } else {
    console.log('✗ No failures detected in 60 seconds');
  }
  
  // Stop simulation
  engine.stop();
  
  // Print final results
  console.log('\n=== Test Results Summary ===');
  console.log(`Start/Stop Functionality: ${testResults.startStop ? '✓ PASS' : '✗ FAIL'}`);
  console.log(`Metrics Update Interval: ${testResults.metricsUpdate ? '✓ PASS' : '✗ FAIL'}`);
  console.log(`Ghost Agent Messages: ${testResults.ghostMessages ? '✓ PASS' : '✗ FAIL'}`);
  console.log(`Failure Rate: ${testResults.failureRate ? '✓ PASS' : '✗ FAIL'}`);
  
  const allPassed = Object.values(testResults).every(result => result === true);
  console.log(`\nOverall: ${allPassed ? '✓ ALL TESTS PASSED' : '✗ SOME TESTS FAILED'}`);
  
  process.exit(allPassed ? 0 : 1);
}, 65000);

console.log('Test will run for 65 seconds...');
console.log('Monitoring simulation behavior...\n');
