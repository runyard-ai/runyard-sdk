
# PermissionOperation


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

## Example

```typescript
import type { PermissionOperation } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "method": null,
  "path": null,
  "summary": null,
  "effect": null,
  "why": null,
  "by": null,
} satisfies PermissionOperation

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PermissionOperation
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


