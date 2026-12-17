
# PolicyCheck


## Properties

Name | Type
------------ | -------------
`method` | string
`path` | string
`operation` | string
`summary` | string
`effect` | [PermissionEffect](PermissionEffect.md)
`why` | string
`type` | string
`target` | string
`chain` | Array&lt;string&gt;
`decision` | string
`grant` | number
`at` | string
`reason` | string

## Example

```typescript
import type { PolicyCheck } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "method": null,
  "path": null,
  "operation": null,
  "summary": null,
  "effect": null,
  "why": null,
  "type": null,
  "target": null,
  "chain": null,
  "decision": null,
  "grant": null,
  "at": null,
  "reason": null,
} satisfies PolicyCheck

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PolicyCheck
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


