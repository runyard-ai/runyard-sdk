
# IntegrationAccess

What a principal can actually do on an integration, decided as the broker decides.

## Properties

Name | Type
------------ | -------------
`pending` | number
`rows` | [Array&lt;IntegrationAccessRowsInner&gt;](IntegrationAccessRowsInner.md)

## Example

```typescript
import type { IntegrationAccess } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "pending": null,
  "rows": null,
} satisfies IntegrationAccess

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationAccess
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


