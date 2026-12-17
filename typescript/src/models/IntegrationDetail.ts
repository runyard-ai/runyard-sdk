/* tslint:disable */
/* eslint-disable */
/**
 * runyard-agents
 * **Open a session, talk to it, watch what it does, and let it start others.**  A session is a conversation with a harness — Claude Code or Codex — running in a sandbox of its own. This server makes the sandbox (through runyard-sandboxes), starts the harness in it, keeps the transcript, and serves it to whoever asks: a chat UI, a console, a scheduler, a GitHub App, or another session.  It is the API workspace-platform\'s chat is adapted to: everything it does about conversations — sessions, sub-agents, background tasks, the session\'s task list, brokers, MCP connectors, sessions started by code and the lineage between them — and nothing else. Widgets, workflows, objects and the rest of workspace-platform are not here, and are not meant to be.  ### One session, one sandbox  Every session has a sandbox of its own, with its own resources, and no two sessions ever share one. There is no \"box\" to create first, no machine-wide setting to size: `cpus`, `memory` and `disk` are fields of the session, defaulted by the server (or the session\'s harness) and capped by it.  A session\'s disk outlives its sandbox. A session nobody talks to is put to **sleep**: its sandbox is released and its disk kept, and the next turn wakes it on a new one. So a session costs a machine only while it is working, and a thousand dormant ones cost a thousand disks.  ### Two liveness domains  `session.state` is its harness\'s (`idle`, `generating`, …); `session.sandbox.state` is the machine\'s (`booting`, `ready`, `released`, …). They are separate because they fail separately — a harness that crashed in a healthy sandbox is relaunched; a sandbox that is gone takes a running harness with it — and a caller that conflates them shows a person the wrong thing.  ### The caller names what it creates  A session is created with `PUT /v1/sessions/{sessionId}`, the id chosen by the caller, and so are profiles, brokers, MCP connectors and triggers. A lost response to a create is retried with the same id, and the second request finds the first\'s session rather than making a second one on a second machine. The same request again is `200`; a different one is `409 spec_conflict`. Turns are idempotent the same way, by `turnId`.  ### The transcript lives here, append-only  The server holds every event of every session, numbered by `seq`, and nothing is ever rewritten: editing an earlier message is a `rewound` event saying which events no longer count, followed by the new ones. A reader that kept its place keeps it. Presentation state — what a person has seen, what they pinned — is not stored; `labels` are the caller\'s escape hatch.  ### Streams, not webhooks  Events are read from a cursor: `GET …/events?from=<seq>&follow=true` is chunked `application/x-ndjson`, one event per line, held open while following. A reader that fell behind what is kept gets `409 gapped` naming the window, never a silent jump. The account\'s sessions change on one feed, `GET /v1/changes`, read the same way: it is how a chat UI keeps its list without polling every session. The one WebSocket is a session\'s terminal.  There are no outbound webhooks. Inbound ones — a trigger\'s hook — are.  ### Lineage  Every session says where it came from: a person (`source: user`), a caller with a key (`api`), another session\'s harness (`session`, with its `parentId`), a fork (`fork`, with `branchedFrom`) or a trigger\'s firing (`trigger`, with the trigger and the firing). `rootId` and `depth` are kept so that a tree is one query away, and `GET …/lineage` is that tree.  ### Brokers and MCP connectors keep the credentials out  Nothing that reaches a sandbox carries a secret. A **broker** is an API the session reaches through this server — GitHub, egress, tunnels, a model provider — with the credential held here; an **MCP connector** is an MCP server, its token or OAuth grant held here, served to the session through a broker of its own. Which ones a session gets is a field of the session.  ### One workspace  A server serves one **workspace**: its sessions, triggers, profiles, providers, brokers, MCP connectors, people, keys, usage and activity. What the workspace itself is comes from how the server is started, never from this API: its name and title (`--workspace`, `--workspace-title`), the runyard-sandboxes server it works on — the workspace\'s own (`--sandboxes`), reached with a key that reaches every sandbox there (`--sandboxes-key-file`, read at every start) — its owner (`--owner`) and its policy (`--policy-file`). `GET /v1/info` says them, but the key.  ### People, and what is whose  Everything is somebody\'s: every session, key, provider, profile, broker, MCP connector and trigger has an `owner`, the person who made it — for a session, whom it is for.  A person is a **member** or an **admin** of the workspace. An admin sees and changes everything in it; a member has the chat: their own sessions and those shared with them, which they read and do not steer. What a person *uses* — the provider a session runs on, the profile it starts from, its brokers and MCP connectors — is their own, or one its owner lets them use (`everyone`, `users`), admin or not. A key does no more than its owner, and a session calling through its brokers no more than its owner, over its own tree alone. Every key is made by a person: none is made for a session. What a person is missing is said in `GET /v1/self/notices`.  A person comes into the workspace by an admin\'s invitation, signing in with Google or the OpenID provider, or by being put in it by address (`PUT /v1/users/{userEmail}`), and signs in with Google, the OpenID provider or the password the password file holds for their address. The workspace\'s owner (`--owner`) is an admin of it from the start, always, and is never removed.  ### The UIs, and this reference  The chat is served at every path not under `/v1/` or `/console/`, and the console at every path under `/console/`: both route by the path (no `#`), so any page of either is an address to share or reload. This document is `GET /v1/openapi.yaml`, and rendered to read at `GET /v1/docs`.  ### What is deliberately not here  - **Tool approval prompts.** The session runs unattended inside its   sandbox; what it may reach outside it is what its brokers reach. - **A process and shell API.** The terminal is the one door into the   sandbox besides the session, and files the one way to move bytes. - **Widgets, workflows, objects, templates as UI.** Not conversations. - **Presentation state.** Pins, unread markers and drafts are the UI\'s. 
 *
 * The version of the OpenAPI document: 0.1.0
 * 
 *
 * NOTE: This class is auto generated by OpenAPI Generator (https://openapi-generator.tech).
 * https://openapi-generator.tech
 * Do not edit the class manually.
 */

import { mapValues, parseDate, parseDateTime, serializeDate, serializeDateTime } from '../runtime.js';
import type { IntegrationDeclarationEffects } from './IntegrationDeclarationEffects.js';
import {
    IntegrationDeclarationEffectsFromJSON,
    IntegrationDeclarationEffectsFromJSONTyped,
    IntegrationDeclarationEffectsToJSON,
    IntegrationDeclarationEffectsToJSONTyped,
} from './IntegrationDeclarationEffects.js';
import type { IntegrationDeclarationGit } from './IntegrationDeclarationGit.js';
import {
    IntegrationDeclarationGitFromJSON,
    IntegrationDeclarationGitFromJSONTyped,
    IntegrationDeclarationGitToJSON,
    IntegrationDeclarationGitToJSONTyped,
} from './IntegrationDeclarationGit.js';
import type { IntegrationDeclarationSpec } from './IntegrationDeclarationSpec.js';
import {
    IntegrationDeclarationSpecFromJSON,
    IntegrationDeclarationSpecFromJSONTyped,
    IntegrationDeclarationSpecToJSON,
    IntegrationDeclarationSpecToJSONTyped,
} from './IntegrationDeclarationSpec.js';
import type { CatalogOperation } from './CatalogOperation.js';
import {
    CatalogOperationFromJSON,
    CatalogOperationFromJSONTyped,
    CatalogOperationToJSON,
    CatalogOperationToJSONTyped,
} from './CatalogOperation.js';
import type { IntegrationOverride } from './IntegrationOverride.js';
import {
    IntegrationOverrideFromJSON,
    IntegrationOverrideFromJSONTyped,
    IntegrationOverrideToJSON,
    IntegrationOverrideToJSONTyped,
} from './IntegrationOverride.js';
import type { ResourceType } from './ResourceType.js';
import {
    ResourceTypeFromJSON,
    ResourceTypeFromJSONTyped,
    ResourceTypeToJSON,
    ResourceTypeToJSONTyped,
} from './ResourceType.js';
import type { IntegrationReview } from './IntegrationReview.js';
import {
    IntegrationReviewFromJSON,
    IntegrationReviewFromJSONTyped,
    IntegrationReviewToJSON,
    IntegrationReviewToJSONTyped,
} from './IntegrationReview.js';
import type { IntegrationDeclarationCredential } from './IntegrationDeclarationCredential.js';
import {
    IntegrationDeclarationCredentialFromJSON,
    IntegrationDeclarationCredentialFromJSONTyped,
    IntegrationDeclarationCredentialToJSON,
    IntegrationDeclarationCredentialToJSONTyped,
} from './IntegrationDeclarationCredential.js';

/**
 * 
 * @export
 * @interface IntegrationDetail
 */
export interface IntegrationDetail {
    /**
     * 
     */
    title: string;
    /**
     * 
     */
    description?: string;
    /**
     * Where its API is: `https://api.github.com`. From the document when left out, and then kept: a document fetched again that names another server is not followed there.
     */
    upstream?: string;
    /**
     * The path its API is under, at the upstream and at the broker. From the document when left out, and kept as `upstream` is.
     */
    base?: string;
    /**
     * 
     */
    spec?: IntegrationDeclarationSpec;
    /**
     * Corrections to the types of resource read from its API document, by name.
     */
    resources?: { [key: string]: ResourceType; };
    /**
     * 
     */
    credential: IntegrationDeclarationCredential;
    /**
     * 
     */
    git?: IntegrationDeclarationGit;
    /**
     * 
     */
    effects?: IntegrationDeclarationEffects;
    /**
     * The review, by operation id.
     */
    overrides?: { [key: string]: IntegrationOverride; };
    /**
     * What its agents are told of it besides.
     */
    notes?: string;
    /**
     * 
     */
    name: string;
    /**
     * 
     */
    credentialSet: boolean;
    /**
     * The document's: `openapi`, `swagger` or `discovery`.
     */
    format: string;
    /**
     * 
     */
    fetchedAt?: Date;
    /**
     * 
     */
    operations: Array<CatalogOperation>;
    /**
     * What the server could not make sense of.
     */
    warnings: Array<string>;
    /**
     * Its types of resource new to its document, or not where they were accepted in its tree: the operations on them are blocked until a person accepts them.
     */
    pendingTypes?: Array<string>;
    /**
     * Its types of resource as they are, read from the document and corrected by `resources`.
     */
    types?: { [key: string]: ResourceType; };
    /**
     * 
     */
    review?: IntegrationReview;
}

/**
 * Check if a given object implements the IntegrationDetail interface.
 */
export function instanceOfIntegrationDetail(value: object): value is IntegrationDetail {
    if (!('title' in value) || value['title'] === undefined) return false;
    if (!('credential' in value) || value['credential'] === undefined) return false;
    if (!('name' in value) || value['name'] === undefined) return false;
    if (!('credentialSet' in value) || value['credentialSet'] === undefined) return false;
    if (!('format' in value) || value['format'] === undefined) return false;
    if (!('operations' in value) || value['operations'] === undefined) return false;
    if (!('warnings' in value) || value['warnings'] === undefined) return false;
    return true;
}

export function IntegrationDetailFromJSON(json: any): IntegrationDetail {
    return IntegrationDetailFromJSONTyped(json, false);
}

export function IntegrationDetailFromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationDetail {
    if (json == null) {
        return json;
    }
    return {
        
        'title': json['title'],
        'description': json['description'] == null ? undefined : json['description'],
        'upstream': json['upstream'] == null ? undefined : json['upstream'],
        'base': json['base'] == null ? undefined : json['base'],
        'spec': json['spec'] == null ? undefined : IntegrationDeclarationSpecFromJSON(json['spec']),
        'resources': json['resources'] == null ? undefined : (mapValues(json['resources'], ResourceTypeFromJSON)),
        'credential': IntegrationDeclarationCredentialFromJSON(json['credential']),
        'git': json['git'] == null ? undefined : IntegrationDeclarationGitFromJSON(json['git']),
        'effects': json['effects'] == null ? undefined : IntegrationDeclarationEffectsFromJSON(json['effects']),
        'overrides': json['overrides'] == null ? undefined : (mapValues(json['overrides'], IntegrationOverrideFromJSON)),
        'notes': json['notes'] == null ? undefined : json['notes'],
        'name': json['name'],
        'credentialSet': json['credentialSet'],
        'format': json['format'],
        'fetchedAt': json['fetchedAt'] == null ? undefined : (parseDateTime(json['fetchedAt'])),
        'operations': ((json['operations'] as Array<any>).map(CatalogOperationFromJSON)),
        'warnings': json['warnings'],
        'pendingTypes': json['pendingTypes'] == null ? undefined : json['pendingTypes'],
        'types': json['types'] == null ? undefined : (mapValues(json['types'], ResourceTypeFromJSON)),
        'review': json['review'] == null ? undefined : IntegrationReviewFromJSON(json['review']),
    };
}

export function IntegrationDetailToJSON(json: any): IntegrationDetail {
    return IntegrationDetailToJSONTyped(json, false);
}

export function IntegrationDetailToJSONTyped(value?: IntegrationDetail | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
        return value;
    }

    return {
        
        'title': value['title'],
        'description': value['description'],
        'upstream': value['upstream'],
        'base': value['base'],
        'spec': IntegrationDeclarationSpecToJSON(value['spec']),
        'resources': value['resources'] == null ? undefined : (mapValues(value['resources'], ResourceTypeToJSON)),
        'credential': IntegrationDeclarationCredentialToJSON(value['credential']),
        'git': IntegrationDeclarationGitToJSON(value['git']),
        'effects': IntegrationDeclarationEffectsToJSON(value['effects']),
        'overrides': value['overrides'] == null ? undefined : (mapValues(value['overrides'], IntegrationOverrideToJSON)),
        'notes': value['notes'],
        'name': value['name'],
        'credentialSet': value['credentialSet'],
        'format': value['format'],
        'fetchedAt': value['fetchedAt'] == null ? value['fetchedAt'] : serializeDateTime(value['fetchedAt']),
        'operations': ((value['operations'] as Array<any>).map(CatalogOperationToJSON)),
        'warnings': value['warnings'],
        'pendingTypes': value['pendingTypes'],
        'types': value['types'] == null ? undefined : (mapValues(value['types'], ResourceTypeToJSON)),
        'review': IntegrationReviewToJSON(value['review']),
    };
}

