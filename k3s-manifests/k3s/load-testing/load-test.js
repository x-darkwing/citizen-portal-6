import http from 'k6/http';
import { check, sleep, group } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 10 },    // Start with 10 virtual users
    { duration: '2m', target: 200 },    // Ramp up to 200 users over 2 minutes (Load phase)
    { duration: '1m', target: 200 },    // Maintain 200 users for 1 minute
    { duration: '30s', target: 0 },     // Scale down to 0
  ],
  thresholds: {
    // We want to track and assert these performance metrics
    http_req_duration: ['p(95)<500'], // 95% of requests must complete below 500ms
    http_req_failed: ['rate<0.05'],   // API error rate should be less than 5%
    http_reqs: ['count>100'],         // Ensure minimum requests are being made
  },
};

// Target URL configurable via environment variable
const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export default function () {
  // 1. Health Check Endpoint
  group('Health Check', () => {
    const res = http.get(`${BASE_URL}/api/health`);
    check(res, { 'health status is 200': (r) => r.status === 200 });
    sleep(1);
  });

  // 2. Auth Login Endpoint
  group('Auth Login', () => {
    const payload = JSON.stringify({
      email: 'demo@example.com',
      password: 'password123',
    });
    const params = {
      headers: { 'Content-Type': 'application/json' },
    };
    const res = http.post(`${BASE_URL}/api/auth/login`, payload, params);
    
    // Check if it's returning 200. (Since this is a demo, we accept 200, 401, or 400 depending on actual DB state)
    check(res, { 'login responded': (r) => r.status !== 500 });
    sleep(1);
  });

  // 3. Dashboard Endpoint
  group('Dashboard Data', () => {
    const params = {
      headers: { 'Authorization': 'Bearer mock-demo-token' },
    };
    const res = http.get(`${BASE_URL}/api/dashboard`, params);
    check(res, { 'dashboard responded': (r) => r.status !== 500 });
    sleep(1);
  });
}
