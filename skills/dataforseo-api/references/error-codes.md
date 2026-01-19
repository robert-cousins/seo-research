# DataForSEO API Error Codes Reference

Complete reference for DataForSEO API v3 error codes and handling strategies.

## Status Code Structure

DataForSEO uses 5-digit status codes:
- **2xxxx**: Success
- **4xxxx**: Client errors
- **5xxxx**: Server errors

## Success Codes

### 20000 - OK
**Description**: Request completed successfully

**Action**: Process result data

**Example**:
```json
{
  "status_code": 20000,
  "status_message": "Ok.",
  "tasks": [{
    "status_code": 20000,
    "result": [{ /* data */ }]
  }]
}
```

## Client Error Codes (4xxxx)

### 40000 - General Error
**Description**: Unspecified client error

**Common Causes**:
- Invalid request format
- Missing required parameters
- Malformed JSON

**Action**: Check request structure and parameters

### 40100 - Authentication Failed
**Description**: Invalid API credentials

**Common Causes**:
- Wrong login or password
- Expired credentials
- Incorrect authentication header

**Action**:
- Verify credentials in settings
- Check environment variables
- Test with `/appendix/user_data` endpoint

**Do NOT retry**

### 40101 - Insufficient Balance
**Description**: Account balance too low for request

**Action**:
- Display error to user
- Check balance with `/appendix/user_data`
- Request user to add funds

**Do NOT retry**

### 40102 - Task Limit Exceeded
**Description**: Too many tasks in single request

**Common Causes**:
- Exceeded max tasks per request (typically 100)

**Action**:
- Split request into smaller batches
- Retry with reduced task count

### 40300 - Rate Limit Exceeded
**Description**: Too many requests per second

**Common Causes**:
- Exceeded plan's requests per second limit
- Too many concurrent connections

**Action**:
- Implement exponential backoff
- Wait 1-5 seconds and retry
- Reduce request frequency

**Retry**: Yes, with backoff

**Example Handling**:
```javascript
if (response.status_code === 40300) {
  await sleep(2000); // Wait 2 seconds
  return retry(request);
}
```

### 40301 - Invalid Parameter
**Description**: Parameter value is invalid

**Common Causes**:
- Invalid location_code
- Unsupported language_code
- Out-of-range values

**Action**:
- Validate parameters before request
- Check parameter documentation
- Use `/appendix/locations` and `/appendix/languages` for valid values

**Do NOT retry** (fix parameters first)

### 40302 - Required Parameter Missing
**Description**: Required parameter not provided

**Action**:
- Check endpoint documentation
- Add missing required parameters

**Do NOT retry** (fix request first)

### 40400 - Not Found
**Description**: Endpoint or resource not found

**Common Causes**:
- Wrong endpoint URL
- Invalid search engine in path
- Typo in endpoint name

**Action**:
- Verify endpoint path
- Check search engine is supported

### 40401 - Forbidden
**Description**: Access to resource denied

**Common Causes**:
- Plan doesn't include endpoint access
- Restricted feature

**Action**:
- Check plan limitations
- Contact DataForSEO support

## Server Error Codes (5xxxx)

### 50000 - Internal Server Error
**Description**: DataForSEO server encountered an error

**Action**:
- Retry with exponential backoff
- If persists, contact support

**Retry**: Yes (max 3 attempts)

### 50100 - Service Unavailable
**Description**: Service temporarily unavailable

**Common Causes**:
- Maintenance
- High load
- Temporary outage

**Action**:
- Wait and retry
- Check DataForSEO status page

**Retry**: Yes (max 3 attempts)

## Network Errors

### Connection Timeout
**Description**: Request took too long

**Common Causes**:
- Slow network
- Large dataset
- Server processing time

**Action**:
- Increase timeout to 30-60 seconds
- Retry request
- Use task_post for large queries

**Retry**: Yes

### Connection Refused
**Description**: Cannot connect to API

**Common Causes**:
- Network issues
- DNS problems
- Firewall blocking

**Action**:
- Check internet connection
- Verify API endpoint URL
- Check firewall settings

**Retry**: Yes (2-3 attempts)

## Error Handling Strategy

### Retry Logic

```javascript
const RETRYABLE_CODES = [40300, 50000, 50100];
const NON_RETRYABLE_CODES = [40100, 40101, 40301, 40302];

async function handleError(response, attempt, maxRetries) {
  const code = response.status_code;

  // Success
  if (code === 20000) {
    return response;
  }

  // Non-retryable errors
  if (NON_RETRYABLE_CODES.includes(code)) {
    throw new Error(`${code}: ${response.status_message}`);
  }

  // Retryable errors
  if (RETRYABLE_CODES.includes(code) && attempt < maxRetries) {
    const delay = Math.pow(2, attempt) * 1000; // Exponential backoff
    await sleep(delay);
    return retry(request, attempt + 1);
  }

  // Max retries exceeded
  throw new Error(`${code}: ${response.status_message} (max retries exceeded)`);
}
```

### Exponential Backoff

Recommended backoff delays:

- **Attempt 1**: 1 second
- **Attempt 2**: 2 seconds
- **Attempt 3**: 4 seconds
- **Max attempts**: 3

### User-Facing Error Messages

Translate error codes to helpful messages:

| Code | User Message |
|------|-------------|
| 40100 | "Authentication failed. Please check your DataForSEO credentials in settings." |
| 40101 | "Insufficient account balance. Please add funds to your DataForSEO account." |
| 40300 | "Rate limit exceeded. Waiting before retry..." |
| 40301 | "Invalid parameter: {param}. Please check your input." |
| 40302 | "Missing required parameter: {param}." |
| 50000 | "DataForSEO server error. Retrying..." |
| 50100 | "Service temporarily unavailable. Retrying..." |

## Task-Level vs Request-Level Errors

### Request-Level Error

Entire request failed (no tasks processed):

```json
{
  "status_code": 40100,
  "status_message": "Authentication failed",
  "tasks": []
}
```

**Action**: Handle at request level

### Task-Level Error

Request succeeded, but specific tasks failed:

```json
{
  "status_code": 20000,
  "status_message": "Ok.",
  "tasks": [{
    "status_code": 40301,
    "status_message": "Invalid location_code",
    "result": null
  }, {
    "status_code": 20000,
    "status_message": "Ok.",
    "result": [{ /* success */ }]
  }]
}
```

**Action**: Process successful tasks, report failed tasks to user

### Batch Error Handling

```javascript
function processBatchResponse(response) {
  const successful = [];
  const failed = [];

  response.tasks.forEach((task, index) => {
    if (task.status_code === 20000) {
      successful.push({ index, result: task.result });
    } else {
      failed.push({
        index,
        code: task.status_code,
        message: task.status_message
      });
    }
  });

  return { successful, failed };
}
```

## Logging Best Practices

### Log All Errors

```javascript
{
  timestamp: new Date().toISOString(),
  endpoint: '/keywords_data/google/search_volume/live',
  status_code: 40301,
  status_message: 'Invalid location_code',
  request: { /* sanitized request */ },
  retryAttempt: 0
}
```

### Sanitize Sensitive Data

Never log credentials:

```javascript
function sanitizeRequest(request) {
  const safe = { ...request };
  delete safe.headers.Authorization;
  return safe;
}
```

## Common Error Scenarios

### Scenario 1: Authentication Fails on First Use

**Symptoms**: 40100 error immediately

**Diagnosis**:
1. Check credentials are set
2. Verify no typos in login/password
3. Test with curl:
   ```bash
   curl -u "login:password" https://api.dataforseo.com/v3/appendix/user_data
   ```

**Resolution**: Update credentials in settings

### Scenario 2: Works Initially, Then Fails with 40101

**Symptoms**: Successful requests, then sudden 40101

**Diagnosis**: Account balance depleted

**Resolution**:
1. Check balance: `/appendix/user_data`
2. Add funds to account
3. Implement balance warnings

### Scenario 3: Intermittent 40300 Errors

**Symptoms**: Works sometimes, fails with rate limit

**Diagnosis**: Too many concurrent requests

**Resolution**:
1. Implement request queue
2. Add delays between requests
3. Use batch requests when possible

### Scenario 4: 50000 on Large Queries

**Symptoms**: Small queries work, large ones fail

**Diagnosis**: Timeout or server overload

**Resolution**:
1. Reduce batch size
2. Use task_post instead of live
3. Increase timeout to 60 seconds

## Testing Error Handling

### Test Cases

1. **Invalid credentials**: Test with wrong password
2. **Missing parameters**: Omit required fields
3. **Invalid parameters**: Use invalid location_code
4. **Rate limiting**: Send rapid requests
5. **Network timeout**: Set very low timeout
6. **Batch errors**: Mix valid and invalid tasks

### Mock Responses

Create mock error responses for testing:

```javascript
const mockErrors = {
  authFailed: { status_code: 40100, status_message: "Authentication failed" },
  rateLimited: { status_code: 40300, status_message: "Rate limit exceeded" },
  invalidParam: { status_code: 40301, status_message: "Invalid location_code" }
};
```

## Support and Debugging

### DataForSEO Support

- **Email**: support@dataforseo.com
- **Documentation**: https://docs.dataforseo.com/v3/
- **Status Page**: https://status.dataforseo.com/

### Debug Checklist

1. ✓ Credentials correct in settings?
2. ✓ Account has sufficient balance?
3. ✓ Parameters valid for endpoint?
4. ✓ Request format matches documentation?
5. ✓ Rate limits respected?
6. ✓ Network connectivity OK?
7. ✓ Timeout set appropriately?

Use this reference to implement robust error handling that gracefully manages all DataForSEO API error scenarios.
