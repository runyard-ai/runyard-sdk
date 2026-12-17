
# CheckIntegrationPolicyRequest


## Properties

Name | Type
------------ | -------------
`policy` | [IntegrationPolicy](IntegrationPolicy.md)
`requests` | [Array&lt;CheckIntegrationPolicyRequestRequestsInner&gt;](CheckIntegrationPolicyRequestRequestsInner.md)

## Example

```typescript
import type { CheckIntegrationPolicyRequest } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "policy": null,
  "requests": null,
} satisfies CheckIntegrationPolicyRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CheckIntegrationPolicyRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


