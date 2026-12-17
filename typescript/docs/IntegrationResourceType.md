
# IntegrationResourceType

One of an integration\'s types of resource, as a list of them shows it.

## Properties

Name | Type
------------ | -------------
`name` | string
`label` | string
`example` | string
`parent` | string
`kind` | string
`inferred` | boolean

## Example

```typescript
import type { IntegrationResourceType } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "label": null,
  "example": null,
  "parent": null,
  "kind": null,
  "inferred": null,
} satisfies IntegrationResourceType

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationResourceType
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


