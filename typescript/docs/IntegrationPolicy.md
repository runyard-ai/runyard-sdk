
# IntegrationPolicy


## Properties

Name | Type
------------ | -------------
`resources` | Array&lt;string&gt;
`grants` | [Array&lt;PolicyGrant&gt;](PolicyGrant.md)
`read` | [PermissionDecisionValue](PermissionDecisionValue.md)
`change` | [PermissionDecisionValue](PermissionDecisionValue.md)
`publish` | [PermissionDecisionValue](PermissionDecisionValue.md)
`administer` | [PermissionDecisionValue](PermissionDecisionValue.md)
`blocked` | [PolicyBlock](PolicyBlock.md)

## Example

```typescript
import type { IntegrationPolicy } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "resources": null,
  "grants": null,
  "read": null,
  "change": null,
  "publish": null,
  "administer": null,
  "blocked": null,
} satisfies IntegrationPolicy

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationPolicy
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


