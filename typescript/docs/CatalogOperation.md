
# CatalogOperation


## Properties

Name | Type
------------ | -------------
`id` | string
`method` | string
`path` | string
`summary` | string
`effect` | [PermissionEffect](PermissionEffect.md)
`why` | string
`by` | string
`scoped` | boolean
`type` | string
`within` | boolean
`pending` | boolean
`since` | Date
`when` | [Array&lt;IntegrationCondition&gt;](IntegrationCondition.md)

## Example

```typescript
import type { CatalogOperation } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "method": null,
  "path": null,
  "summary": null,
  "effect": null,
  "why": null,
  "by": null,
  "scoped": null,
  "type": null,
  "within": null,
  "pending": null,
  "since": null,
  "when": null,
} satisfies CatalogOperation

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CatalogOperation
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


