
# SecurityStep


## Properties

Name | Type
------------ | -------------
`requests` | number
`failed` | number
`refused` | number
`sessions` | number
`start` | Date

## Example

```typescript
import type { SecurityStep } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "requests": null,
  "failed": null,
  "refused": null,
  "sessions": null,
  "start": null,
} satisfies SecurityStep

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SecurityStep
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


