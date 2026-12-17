
# IntegrationToolInput


## Properties

Name | Type
------------ | -------------
`type` | string
`description` | string
`optional` | boolean
`_default` | any
`_enum` | Array&lt;string&gt;
`items` | string

## Example

```typescript
import type { IntegrationToolInput } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "type": null,
  "description": null,
  "optional": null,
  "_default": null,
  "_enum": null,
  "items": null,
} satisfies IntegrationToolInput

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationToolInput
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


