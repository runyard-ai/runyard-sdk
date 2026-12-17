
# IntegrationDeclarationEffects

What each effect means for this system, in a line, for the people who choose and the agents who read.

## Properties

Name | Type
------------ | -------------
`read` | string
`change` | string
`publish` | string
`administer` | string

## Example

```typescript
import type { IntegrationDeclarationEffects } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "read": null,
  "change": null,
  "publish": null,
  "administer": null,
} satisfies IntegrationDeclarationEffects

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationDeclarationEffects
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


