
# IntegrationToolVersion


## Properties

Name | Type
------------ | -------------
`version` | number
`savedAt` | Date
`savedBy` | string
`note` | string

## Example

```typescript
import type { IntegrationToolVersion } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "version": null,
  "savedAt": null,
  "savedBy": null,
  "note": null,
} satisfies IntegrationToolVersion

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationToolVersion
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


