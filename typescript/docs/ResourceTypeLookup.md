
# ResourceTypeLookup

Its parent found by asking the API, when its id does not say it.

## Properties

Name | Type
------------ | -------------
`call` | string
`at` | string
`type` | string

## Example

```typescript
import type { ResourceTypeLookup } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "call": null,
  "at": null,
  "type": null,
} satisfies ResourceTypeLookup

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ResourceTypeLookup
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


