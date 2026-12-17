
# IntegrationToolRun


## Properties

Name | Type
------------ | -------------
`resource` | string
`result` | any
`calls` | [Array&lt;IntegrationToolRunCallsInner&gt;](IntegrationToolRunCallsInner.md)
`logs` | Array&lt;string&gt;
`error` | [IntegrationToolError](IntegrationToolError.md)
`ms` | number

## Example

```typescript
import type { IntegrationToolRun } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "resource": null,
  "result": null,
  "calls": null,
  "logs": null,
  "error": null,
  "ms": null,
} satisfies IntegrationToolRun

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationToolRun
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


