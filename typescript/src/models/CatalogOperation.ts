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
import type { PermissionEffect } from './PermissionEffect.js';
import {
    PermissionEffectFromJSON,
    PermissionEffectFromJSONTyped,
    PermissionEffectToJSON,
    PermissionEffectToJSONTyped,
} from './PermissionEffect.js';
import type { IntegrationCondition } from './IntegrationCondition.js';
import {
    IntegrationConditionFromJSON,
    IntegrationConditionFromJSONTyped,
    IntegrationConditionToJSON,
    IntegrationConditionToJSONTyped,
} from './IntegrationCondition.js';

/**
 * 
 * @export
 * @interface CatalogOperation
 */
export interface CatalogOperation {
    /**
     * 
     */
    id: string;
    /**
     * 
     */
    method: string;
    /**
     * 
     */
    path: string;
    /**
     * 
     */
    summary?: string;
    /**
     * 
     */
    effect: PermissionEffect;
    /**
     * 
     */
    why?: string;
    /**
     * How it was classified.
     */
    by: CatalogOperationByEnum;
    /**
     * Whether a request of it names a resource a policy can scope it to.
     */
    scoped: boolean;
    /**
     * The type of resource it acts on.
     */
    type?: string;
    /**
     * It creates or lists resources of its type in their parent: `POST /repos/{owner}/{repo}/issues`.
     */
    within?: boolean;
    /**
     * New to its API document and not accepted yet; blocked whatever a policy says.
     */
    pending?: boolean;
    /**
     * When it was first seen, when pending.
     */
    since?: Date;
    /**
     * 
     */
    when?: Array<IntegrationCondition>;
}


/**
 * @export
 */
export const CatalogOperationByEnum = {
    Rule: 'rule',
    Review: 'review',
} as const;
export type CatalogOperationByEnum = typeof CatalogOperationByEnum[keyof typeof CatalogOperationByEnum];


/**
 * Check if a given object implements the CatalogOperation interface.
 */
export function instanceOfCatalogOperation(value: object): value is CatalogOperation {
    if (!('id' in value) || value['id'] === undefined) return false;
    if (!('method' in value) || value['method'] === undefined) return false;
    if (!('path' in value) || value['path'] === undefined) return false;
    if (!('effect' in value) || value['effect'] === undefined) return false;
    if (!('by' in value) || value['by'] === undefined) return false;
    if (!('scoped' in value) || value['scoped'] === undefined) return false;
    return true;
}

export function CatalogOperationFromJSON(json: any): CatalogOperation {
    return CatalogOperationFromJSONTyped(json, false);
}

export function CatalogOperationFromJSONTyped(json: any, ignoreDiscriminator: boolean): CatalogOperation {
    if (json == null) {
        return json;
    }
    return {
        
        'id': json['id'],
        'method': json['method'],
        'path': json['path'],
        'summary': json['summary'] == null ? undefined : json['summary'],
        'effect': PermissionEffectFromJSON(json['effect']),
        'why': json['why'] == null ? undefined : json['why'],
        'by': json['by'],
        'scoped': json['scoped'],
        'type': json['type'] == null ? undefined : json['type'],
        'within': json['within'] == null ? undefined : json['within'],
        'pending': json['pending'] == null ? undefined : json['pending'],
        'since': json['since'] == null ? undefined : (parseDateTime(json['since'])),
        'when': json['when'] == null ? undefined : ((json['when'] as Array<any>).map(IntegrationConditionFromJSON)),
    };
}

export function CatalogOperationToJSON(json: any): CatalogOperation {
    return CatalogOperationToJSONTyped(json, false);
}

export function CatalogOperationToJSONTyped(value?: CatalogOperation | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
        return value;
    }

    return {
        
        'id': value['id'],
        'method': value['method'],
        'path': value['path'],
        'summary': value['summary'],
        'effect': PermissionEffectToJSON(value['effect']),
        'why': value['why'],
        'by': value['by'],
        'scoped': value['scoped'],
        'type': value['type'],
        'within': value['within'],
        'pending': value['pending'],
        'since': value['since'] == null ? value['since'] : serializeDateTime(value['since']),
        'when': value['when'] == null ? undefined : ((value['when'] as Array<any>).map(IntegrationConditionToJSON)),
    };
}

