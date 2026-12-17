
# EffectState


## Properties

Name | Type
------------ | -------------
`effect` | [PermissionEffect](PermissionEffect.md)
`decision` | [PermissionDecisionValue](PermissionDecisionValue.md)
`source` | [PermissionSource](PermissionSource.md)
`grantedBy` | string
`operations` | number

## Example

```typescript
import type { EffectState } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "effect": null,
  "decision": null,
  "source": null,
  "grantedBy": null,
  "operations": null,
} satisfies EffectState

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as EffectState
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


