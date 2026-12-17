
# IntegrationToolDetail


## Properties

Name | Type
------------ | -------------
`integration` | string
`name` | string
`version` | number
`meta` | [IntegrationToolMeta](IntegrationToolMeta.md)
`savedAt` | Date
`savedBy` | string
`note` | string
`findings` | number
`source` | string
`review` | [IntegrationToolReview](IntegrationToolReview.md)
`versions` | [Array&lt;IntegrationToolVersion&gt;](IntegrationToolVersion.md)
`latest` | number

## Example

```typescript
import type { IntegrationToolDetail } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "integration": null,
  "name": null,
  "version": null,
  "meta": null,
  "savedAt": null,
  "savedBy": null,
  "note": null,
  "findings": null,
  "source": null,
  "review": null,
  "versions": null,
  "latest": null,
} satisfies IntegrationToolDetail

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationToolDetail
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


