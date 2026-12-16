
# SecurityReport

What went wrong in the sessions over a window (`GET /v1/security`).

## Properties

Name | Type
------------ | -------------
`window` | [CostWindow](CostWindow.md)
`since` | Date
`step` | string
`totals` | [SecurityTally](SecurityTally.md)
`series` | [Array&lt;SecurityStep&gt;](SecurityStep.md)
`refused` | [Array&lt;RefusedTarget&gt;](RefusedTarget.md)
`failing` | [Array&lt;FailingCalls&gt;](FailingCalls.md)
`sessions` | [Array&lt;SessionIncidents&gt;](SessionIncidents.md)

## Example

```typescript
import type { SecurityReport } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "window": null,
  "since": null,
  "step": null,
  "totals": null,
  "series": null,
  "refused": null,
  "failing": null,
  "sessions": null,
} satisfies SecurityReport

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SecurityReport
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


