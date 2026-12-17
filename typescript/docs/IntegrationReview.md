
# IntegrationReview


## Properties

Name | Type
------------ | -------------
`pending` | number
`removed` | Array&lt;string&gt;
`at` | Date
`by` | string

## Example

```typescript
import type { IntegrationReview } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "pending": null,
  "removed": null,
  "at": null,
  "by": null,
} satisfies IntegrationReview

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationReview
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


