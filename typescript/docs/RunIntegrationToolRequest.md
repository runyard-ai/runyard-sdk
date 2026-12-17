
# RunIntegrationToolRequest


## Properties

Name | Type
------------ | -------------
`source` | string
`input` | { [key: string]: any; }
`live` | boolean

## Example

```typescript
import type { RunIntegrationToolRequest } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "source": null,
  "input": null,
  "live": null,
} satisfies RunIntegrationToolRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as RunIntegrationToolRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


