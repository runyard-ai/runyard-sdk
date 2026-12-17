
# IntegrationDeclarationGit

Git over HTTP to its repositories, which no API document describes — a fetch reads, a push changes, a push to the default branch publishes.

## Properties

Name | Type
------------ | -------------
`upstream` | string
`username` | string

## Example

```typescript
import type { IntegrationDeclarationGit } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "upstream": null,
  "username": null,
} satisfies IntegrationDeclarationGit

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationDeclarationGit
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


