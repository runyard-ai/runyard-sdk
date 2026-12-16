
# FailingCalls

The failed requests of one kind, through one broker, to one target, and the last of them.

## Properties

Name | Type
------------ | -------------
`kind` | string
`broker` | string
`target` | string
`failed` | number
`sessions` | number
`lastAt` | Date
`lastId` | string
`action` | string
`status` | number
`error` | string
`outcome` | string

## Example

```typescript
import type { FailingCalls } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "kind": null,
  "broker": null,
  "target": null,
  "failed": null,
  "sessions": null,
  "lastAt": null,
  "lastId": null,
  "action": null,
  "status": null,
  "error": null,
  "outcome": null,
} satisfies FailingCalls

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as FailingCalls
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


