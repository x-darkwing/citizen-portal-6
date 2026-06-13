#!/bin/bash

# Configuration
TEST_SCRIPT="./load-test.js"
NAMESPACE="production"
TARGET_URL="http://localhost:3000" # NOTE: Change this to your actual demo Ingress URL if external (e.g. https://api.yourdomain.com)

echo "=========================================================="
echo "          CivicLink Auto-Scaling Live Demo"
echo "=========================================================="
echo ""
echo "1. Current Initial State (Baseline):"
kubectl get pods -n $NAMESPACE -l app=backend
echo ""
echo "Current HPA Status:"
kubectl get hpa backend-hpa -n $NAMESPACE
echo ""
echo "Press ENTER when you are ready to start the load test..."
read -r

echo "🚀 Starting k6 load test in the background..."
echo "Targeting: $TARGET_URL"
echo "k6 results are writing to -> k6-results.log"

# Run k6 in the background
export BASE_URL=$TARGET_URL
k6 run $TEST_SCRIPT > k6-results.log 2>&1 &
K6_PID=$!

function cleanup {
  echo ""
  echo "=========================================================="
  echo "🛑 Stopping k6 load test (PID: $K6_PID)..."
  kill $K6_PID 2>/dev/null
  echo "Test stopped."
  echo "You can now observe the pods scaling back down to baseline."
  echo "Note: K8s deliberately waits for the stabilization window (120s) before bringing pods down."
  echo "=========================================================="
  exit 0
}

# Ensure k6 stops if script is aborted manually
trap cleanup SIGINT SIGTERM

echo ""
echo "Load test triggered successfully (ramp up to 200 users initiated)."
echo "Opening live split-view of HPA and active Pods."
echo "Press Ctrl+C to terminate load test and see scale-down."
echo ""
sleep 2

# Watch the HPA and Pods every 2 seconds
watch -n 2 "echo '=== HPA Metric Status (CPU / Memory) ===' && kubectl get hpa backend-hpa -n $NAMESPACE && echo '' && echo '=== Live Backend Pods ===' && kubectl get pods -n $NAMESPACE -l app=backend"
