
# IntegrationToolCheck


## Properties

Name | Type
------------ | -------------
`meta` | [IntegrationToolMeta](IntegrationToolMeta.md)
`error` | [IntegrationToolError](IntegrationToolError.md)
`review` | [IntegrationToolReview](IntegrationToolReview.md)

## Example

```typescript
import type { IntegrationToolCheck } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "meta": null,
  "error": null,
  "review": null,
} satisfies IntegrationToolCheck

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationToolCheck
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


