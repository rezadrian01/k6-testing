# K6 Load Testing Script

A comprehensive K6 load testing script for stress testing web applications with customizable parameters and HTML reporting.

## 📋 Prerequisites

- **K6** - Load testing tool
- **Windows/macOS/Linux** - Any operating system
- **Internet connection** - For downloading dependencies

## 🚀 Installation

### 1. Install K6

#### Windows (using winget):

```bash
winget install k6
```

#### Windows (using Chocolatey):

```bash
choco install k6
```

#### macOS (using Homebrew):

```bash
brew install k6
```

#### Linux (Ubuntu/Debian):

```bash
sudo gpg -k
sudo gpg --no-default-keyring --keyring /usr/share/keyrings/k6-archive-keyring.gpg --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D69
echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" | sudo tee /etc/apt/sources.list.d/k6.list
sudo apt-get update
sudo apt-get install k6
```

### 2. Verify Installation

```bash
k6 version
```

## 📁 Project Structure

```
K6 Testing/
├── next-auth-load-test.js    # Main test script
├── README.md                 # This file
└── summary.html             # Generated after test run
```

## ⚙️ Configuration

### Basic Configuration

Open `next-auth-load-test.js` and modify the following variables:

1. **Target URL**: Change the `BASE_URL` variable

```javascript
const BASE_URL = "https://your-website.com"; // Replace with your target URL
```

2. **Load Testing Stages**: Modify the `stages` array in `options`

```javascript
export const options = {
  stages: [
    { duration: "5s", target: 30 }, // Ramp up to 30 users in 5 seconds
    { duration: "10s", target: 75 }, // Ramp up to 75 users in 10 seconds
    { duration: "5s", target: 0 }, // Ramp down to 0 users in 5 seconds
  ],
  // ... other options
};
```

3. **Content Validation**: Update the check conditions

```javascript
check(response, {
  "page loaded successfully": (r) => r.status === 200,
  "page contains expected text": (r) =>
    r.body.includes("Your Expected Text Here"), // Change this text
}) || errors.add(1);
```

### Advanced Configuration Options

#### Load Testing Patterns

**Light Load Testing:**

```javascript
stages: [
  { duration: "30s", target: 10 },
  { duration: "1m", target: 10 },
  { duration: "30s", target: 0 },
];
```

**Stress Testing:**

```javascript
stages: [
  { duration: "10s", target: 50 },
  { duration: "30s", target: 100 },
  { duration: "1m", target: 100 },
  { duration: "10s", target: 0 },
];
```

**Spike Testing:**

```javascript
stages: [
  { duration: "5s", target: 10 },
  { duration: "10s", target: 200 }, // Sudden spike
  { duration: "5s", target: 10 },
  { duration: "10s", target: 0 },
];
```

#### Performance Thresholds

Customize performance expectations:

```javascript
thresholds: {
  http_req_duration: ["p(95)<2000"],        // 95% of requests under 2s
  http_req_failed: ["rate<0.1"],            // Error rate under 10%
  checks: ["rate>0.9"],                     // 90% of checks should pass
}
```

## 🏃‍♂️ Running Tests

### 1. Basic Test Run

```bash
k6 run "d:\K6 Testing\next-auth-load-test.js"
```

### 2. Test with Custom Duration

```bash
k6 run --duration 30s "d:\K6 Testing\next-auth-load-test.js"
```

### 3. Test with Custom Virtual Users

```bash
k6 run --vus 10 --duration 1m "d:\K6 Testing\next-auth-load-test.js"
```

### 4. Test with JSON Output

```bash
k6 run --out json=results.json "d:\K6 Testing\next-auth-load-test.js"
```

## 📊 Understanding Results

### Key Metrics

- **http_req_duration**: Response time of HTTP requests
- **http_req_failed**: Percentage of failed HTTP requests
- **checks**: Percentage of successful checks
- **vus**: Number of active virtual users
- **iterations**: Number of completed test iterations

### HTML Report

After each test run, an HTML report (`summary.html`) is automatically generated. Open it in your browser to view:

- Performance graphs
- Detailed metrics
- Check results
- Error analysis

### Sample Output Interpretation

```
checks.........................: 95.00% ✓ 950   ✗ 50
http_req_duration..............: avg=245ms min=89ms med=198ms max=2.1s p(90)=456ms p(95)=612ms
http_req_failed................: 2.50%  ✓ 25    ✗ 975
iterations.....................: 1000   16.666/s
vus............................: 50     min=1    max=50
```

**Good Performance Indicators:**

- ✅ Low `http_req_failed` rate (< 1%)
- ✅ High `checks` success rate (> 95%)
- ✅ Reasonable `http_req_duration` (< 2000ms for p95)

**Performance Issues:**

- ❌ High `http_req_failed` rate (> 5%)
- ❌ Low `checks` success rate (< 90%)
- ❌ High `http_req_duration` (> 3000ms for p95)

## 🔧 Troubleshooting

### Common Issues

1. **High Failure Rate (99%+)**

   - Check if the target URL is accessible
   - Verify authentication requirements
   - Ensure the website allows high traffic

2. **DDoS Protection Triggered**

   - Reduce the number of virtual users
   - Increase sleep time between requests
   - Add realistic headers and user agents

3. **Connection Timeouts**
   - Check network connectivity
   - Verify target server capacity
   - Consider testing during off-peak hours

### Example: Avoiding DDoS Detection

```javascript
// Add realistic headers
const params = {
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  },
};

const response = http.get(`${BASE_URL}`, params);

// Add longer sleep times
sleep(Math.random() * 15 + 10); // 10-25 seconds between requests
```

## 📈 Best Practices

### 1. Start Small

Begin with low virtual user counts and gradually increase:

```javascript
stages: [
  { duration: "30s", target: 5 },
  { duration: "1m", target: 10 },
  { duration: "30s", target: 0 },
];
```

### 2. Test Realistic Scenarios

- Use appropriate sleep times between requests
- Test multiple pages/endpoints
- Simulate real user behavior patterns

### 3. Monitor During Tests

- Watch server resources (CPU, memory, disk)
- Monitor application logs for errors
- Check database performance

### 4. Test Environment Considerations

- **Development**: Use higher loads to find breaking points
- **Staging**: Test with production-like data and configuration
- **Production**: Use minimal loads and coordinate with operations team

## 🛡️ Testing Production Systems

### ⚠️ Important Warnings

- **Always coordinate with your operations team**
- **Start with very low loads**
- **Have a rollback plan ready**
- **Monitor system resources closely**
- **Test during low-traffic periods**

### Production Testing Example

```javascript
export const options = {
  stages: [
    { duration: "2m", target: 2 }, // Very gradual ramp-up
    { duration: "5m", target: 5 }, // Low sustained load
    { duration: "2m", target: 0 }, // Gradual ramp-down
  ],
  thresholds: {
    http_req_duration: ["p(95)<1000"], // Stricter thresholds
    http_req_failed: ["rate<0.01"], // Very low error tolerance
  },
};
```

## 📝 Customization Examples

### Testing Multiple Endpoints

```javascript
const endpoints = ["/", "/about", "/products", "/contact"];

export default function () {
  const endpoint = endpoints[Math.floor(Math.random() * endpoints.length)];
  const response = http.get(`${BASE_URL}${endpoint}`);
  // ... rest of the test
}
```

### API Testing

```javascript
export default function () {
  const payload = JSON.stringify({
    username: "testuser",
    email: "test@example.com",
  });

  const params = {
    headers: {
      "Content-Type": "application/json",
    },
  };

  const response = http.post(`${BASE_URL}/api/users`, payload, params);
  // ... checks
}
```

## 🤝 Contributing

Feel free to modify and extend this script for your specific testing needs. Consider adding:

- Authentication handling
- Database cleanup scripts
- Custom metrics
- Integration with CI/CD pipelines

## 📄 License

This script is provided as-is for educational and testing purposes. Use responsibly and in accordance with your target website's terms of service.

---

**Happy Load Testing! 🚀**
