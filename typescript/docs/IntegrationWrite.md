
# IntegrationWrite


## Properties

Name | Type
------------ | -------------
`title` | string
`description` | string
`upstream` | string
`base` | string
`spec` | [IntegrationDeclarationSpec](IntegrationDeclarationSpec.md)
`resources` | [{ [key: string]: ResourceType; }](ResourceType.md)
`credential` | [IntegrationDeclarationCredential](IntegrationDeclarationCredential.md)
`git` | [IntegrationDeclarationGit](IntegrationDeclarationGit.md)
`effects` | [IntegrationDeclarationEffects](IntegrationDeclarationEffects.md)
`overrides` | [{ [key: string]: IntegrationOverride; }](IntegrationOverride.md)
`notes` | string
`secret` | string
`specDocument` | string

## Example

```typescript
import type { IntegrationWrite } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
  "title": null,
  "description": null,
  "upstream": null,
  "base": null,
  "spec": null,
  "resources": null,
  "credential": null,
  "git": null,
  "effects": null,
  "overrides": null,
  "notes": null,
  "secret": null,
  "specDocument": null,
} satisfies IntegrationWrite

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationWrite
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


