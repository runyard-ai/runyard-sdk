
# IntegrationAccessRequest


## Properties

Name | Type
------------ | -------------
`policy` | [IntegrationPolicy](IntegrationPolicy.md)
`sessionId` | string

## Example

```typescript
import type { IntegrationAccessRequest } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "policy": null,
  "sessionId": null,
} satisfies IntegrationAccessRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationAccessRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


