
# Permissions

PROTOTYPE. What the session\'s agent may do through the integrations, by effect: a profile\'s, kept by the sessions it starts. Sent in a session\'s spec it replaces the profile\'s, and only a person holding `profiles.write` may send it there: anyone else — a session or a token above all — is refused (`403`). 

## Properties

Name | Type
------------ | -------------
`mode` | [PermissionMode](PermissionMode.md)
`integrations` | [{ [key: string]: IntegrationPolicy; }](IntegrationPolicy.md)

## Example

```typescript
import type { Permissions } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "mode": null,
  "integrations": null,
} satisfies Permissions

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Permissions
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


