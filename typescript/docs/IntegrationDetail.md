
# IntegrationDetail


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
`name` | string
`credentialSet` | boolean
`format` | string
`fetchedAt` | Date
`operations` | [Array&lt;CatalogOperation&gt;](CatalogOperation.md)
`warnings` | Array&lt;string&gt;
`pendingTypes` | Array&lt;string&gt;
`types` | [{ [key: string]: ResourceType; }](ResourceType.md)
`review` | [IntegrationReview](IntegrationReview.md)

## Example

```typescript
import type { IntegrationDetail } from '@runyard-ai/runyard-sdk'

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
  "name": null,
  "credentialSet": null,
  "format": null,
  "fetchedAt": null,
  "operations": null,
  "warnings": null,
  "pendingTypes": null,
  "types": null,
  "review": null,
} satisfies IntegrationDetail

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as IntegrationDetail
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


