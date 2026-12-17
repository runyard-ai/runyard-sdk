
# IntegrationOverride


## Properties

Name | Type
------------ | -------------
`effect` | [PermissionEffect](PermissionEffect.md)
`why` | string
`when` | [Array&lt;IntegrationCondition&gt;](IntegrationCondition.md)

## Example

```typescript
import type { IntegrationOverride } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "effect": null,
  "why": null,
  "when": null,
} satisfies IntegrationOverride

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationOverride
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


