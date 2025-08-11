import http from "k6/http";
import { check, sleep } from "k6";
import { Counter } from "k6/metrics";
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

// Configure test options
export const options = {
  stages: [
    { duration: "5s", target: 100 },
    { duration: "20s", target: 1000 },
    { duration: "20s", target: 5000 },
    { duration: "10s", target: 1000 },
    { duration: "5s", target: 0 },
  ],
  thresholds: {
    http_req_duration: ["p(95)<2000"],
  },
};

// Error counter
const errors = new Counter("errors");

// Set your application base URL
const BASE_URL = "http://localhost:3000";

export default function () {
  const response = http.get(`${BASE_URL}`);

  // check(response, {
  //   "page loaded successfully": (r) => r.status === 200,
  //   "page contains 'Selesai Ujian' text": (r) =>
  //     r.body.includes("Selesai Ujian"),
  // }) || errors.add(1);

  sleep(Math.random() * 10 + 5);
}

export function handleSummary(data) {
  return {
    "summary.html": htmlReport(data),
  };
}
