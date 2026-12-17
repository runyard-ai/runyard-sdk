
# IntegrationToolRunCallsInner


## Properties

Name | Type
------------ | -------------
`method` | string
`path` | string
`operation` | string
`summary` | string
`effect` | string
`resource` | string
`query` | string
`body` | string
`verdict` | string
`reason` | string
`status` | number
`ms` | number

## Example

```typescript
import type { IntegrationToolRunCallsInner } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "method": null,
  "path": null,
  "operation": null,
  "summary": null,
  "effect": null,
  "resource": null,
  "query": null,
  "body": null,
  "verdict": null,
  "reason": null,
  "status": null,
  "ms": null,
} satisfies IntegrationToolRunCallsInner

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationToolRunCallsInner
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


