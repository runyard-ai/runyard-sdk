
# Integration


## Properties

Name | Type
------------ | -------------
`name` | string
`title` | string
`resourceLabel` | string
`resourceExample` | string
`resourceTypes` | [Array&lt;IntegrationResourceType&gt;](IntegrationResourceType.md)
`pending` | number
`description` | string
`upstream` | string
`credentialSet` | boolean
`unscoped` | number
`tools` | number
`effectText` | { [key: string]: string; }
`effects` | [Array&lt;IntegrationEffect&gt;](IntegrationEffect.md)

## Example

```typescript
import type { Integration } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "title": null,
  "resourceLabel": null,
  "resourceExample": null,
  "resourceTypes": null,
  "pending": null,
  "description": null,
  "upstream": null,
  "credentialSet": null,
  "unscoped": null,
  "tools": null,
  "effectText": null,
  "effects": null,
} satisfies Integration

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Integration
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


