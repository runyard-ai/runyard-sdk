
# IntegrationToolReview


## Properties

Name | Type
------------ | -------------
`calls` | [Array&lt;IntegrationToolReviewedCall&gt;](IntegrationToolReviewedCall.md)
`findings` | [Array&lt;IntegrationToolReviewFindingsInner&gt;](IntegrationToolReviewFindingsInner.md)

## Example

```typescript
import type { IntegrationToolReview } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "calls": null,
  "findings": null,
} satisfies IntegrationToolReview

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationToolReview
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


