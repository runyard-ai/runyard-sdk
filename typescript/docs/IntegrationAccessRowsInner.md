
# IntegrationAccessRowsInner


## Properties

Name | Type
------------ | -------------
`node` | string
`resource` | string
`kinds` | Array&lt;string&gt;
`what` | string
`operations` | number
`granted` | boolean
`effects` | [{ [key: string]: IntegrationAccessRowsInnerEffectsValue; }](IntegrationAccessRowsInnerEffectsValue.md)

## Example

```typescript
import type { IntegrationAccessRowsInner } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "node": null,
  "resource": null,
  "kinds": null,
  "what": null,
  "operations": null,
  "granted": null,
  "effects": null,
} satisfies IntegrationAccessRowsInner

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationAccessRowsInner
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


