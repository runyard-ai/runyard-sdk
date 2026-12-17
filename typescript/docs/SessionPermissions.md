
# SessionPermissions


## Properties

Name | Type
------------ | -------------
`principal` | [Principal](Principal.md)
`mode` | [PermissionMode](PermissionMode.md)
`integrations` | [Array&lt;IntegrationState&gt;](IntegrationState.md)
`requests` | [Array&lt;PermissionRequest&gt;](PermissionRequest.md)

## Example

```typescript
import type { SessionPermissions } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "principal": null,
  "mode": null,
  "integrations": null,
  "requests": null,
} satisfies SessionPermissions

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SessionPermissions
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


