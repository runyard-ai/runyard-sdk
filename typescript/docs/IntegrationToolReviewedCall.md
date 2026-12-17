
# IntegrationToolReviewedCall


## Properties

Name | Type
------------ | -------------
`call` | string
`operations` | [Array&lt;IntegrationToolReviewedCallOperationsInner&gt;](IntegrationToolReviewedCallOperationsInner.md)
`effect` | string
`problem` | string
`level` | string

## Example

```typescript
import type { IntegrationToolReviewedCall } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "call": null,
  "operations": null,
  "effect": null,
  "problem": null,
  "level": null,
} satisfies IntegrationToolReviewedCall

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationToolReviewedCall
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


