
# IntegrationToolMeta


## Properties

Name | Type
------------ | -------------
`title` | string
`description` | string
`input` | [{ [key: string]: IntegrationToolInput; }](IntegrationToolInput.md)
`effect` | string
`resource` | string
`computed` | boolean
`calls` | Array&lt;string&gt;
`order` | Array&lt;string&gt;

## Example

```typescript
import type { IntegrationToolMeta } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "title": null,
  "description": null,
  "input": null,
  "effect": null,
  "resource": null,
  "computed": null,
  "calls": null,
  "order": null,
} satisfies IntegrationToolMeta

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationToolMeta
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


