
# RefusedTarget

A name or an address sandboxes tried to reach and were refused.

## Properties

Name | Type
------------ | -------------
`kind` | string
`target` | string
`reason` | string
`hits` | number
`sessions` | number
`lastAt` | Date

## Example

```typescript
import type { RefusedTarget } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "kind": null,
  "target": example.com,
  "reason": null,
  "hits": null,
  "sessions": null,
  "lastAt": null,
} satisfies RefusedTarget

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as RefusedTarget
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


