
# PermissionRequest


## Properties

Name | Type
------------ | -------------
`id` | string
`sessionId` | string
`sessionTitle` | string
`kind` | string
`integration` | string
`effect` | [PermissionEffect](PermissionEffect.md)
`resource` | string
`operation` | [PermissionOperation](PermissionOperation.md)
`detail` | string
`reason` | string
`state` | [PermissionRequestState](PermissionRequestState.md)
`createdAt` | Date
`decidedAt` | Date
`decidedBy` | string

## Example

```typescript
import type { PermissionRequest } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "sessionId": null,
  "sessionTitle": null,
  "kind": null,
  "integration": null,
  "effect": null,
  "resource": null,
  "operation": null,
  "detail": null,
  "reason": null,
  "state": null,
  "createdAt": null,
  "decidedAt": null,
  "decidedBy": null,
} satisfies PermissionRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PermissionRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


