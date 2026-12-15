
# CostUsed

What everything together used: each quantity held, times the hours it was held, whatever it is priced at — metered when nothing is priced too.

## Properties

Name | Type
------------ | -------------
`vcpuHours` | number
`memoryGiBHours` | number
`diskGiBHours` | number
`tunnelHours` | number

## Example

```typescript
import type { CostUsed } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "vcpuHours": null,
  "memoryGiBHours": null,
  "diskGiBHours": null,
  "tunnelHours": null,
} satisfies CostUsed

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CostUsed
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


