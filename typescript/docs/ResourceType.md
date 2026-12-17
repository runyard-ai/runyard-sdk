
# ResourceType

A type of resource. Read from the API document\'s paths; declared, it corrects the type of its name (no `from`: a parent, a lookup, a label) or takes the place of the one on the same paths. 

## Properties

Name | Type
------------ | -------------
`kind` | string
`inferred` | boolean
`corrected` | boolean
`label` | string
`example` | string
`id` | string
`parent` | string
`lookup` | [ResourceTypeLookup](ResourceTypeLookup.md)
`from` | Array&lt;string&gt;
`_in` | string
`ignoreCase` | boolean

## Example

```typescript
import type { ResourceType } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "kind": null,
  "inferred": null,
  "corrected": null,
  "label": null,
  "example": null,
  "id": null,
  "parent": null,
  "lookup": null,
  "from": null,
  "_in": null,
  "ignoreCase": null,
} satisfies ResourceType

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ResourceType
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


