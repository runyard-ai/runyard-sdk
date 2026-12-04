
# ConnectAppSource

`release`: named by the release (`--apps-file`), and changed only by another; `console`: registered by an admin, here; `platform`: declared by the platform (`PUT /v1/connect/apps/{appId}`), and changed or removed only by it.

## Properties

Name | Type
------------ | -------------

## Example

```typescript
import type { ConnectAppSource } from '@runyard-ai/runyard-sdk'

// TODO: Update the object below with actual values
const example = {
} satisfies ConnectAppSource

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ConnectAppSource
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


