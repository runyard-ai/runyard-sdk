
# IntegrationTool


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

## Example

```typescript
import type { IntegrationTool } from '@runyard-ai/runyard-sdk'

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
} satisfies IntegrationTool

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationTool
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


