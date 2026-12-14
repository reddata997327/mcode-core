import { NodeFileSystem } from "@effect/platform-node"
import { compile, emitEffectImported, emitEffectShape, emitPromise, write } from "@mcode/httpapi-codegen"
import {
  ClientApi,
  clientNamespace,
  deprecatedClientPaths,
  effectOmitEndpoints,
  groupNames,
  promiseOmitEndpoints,
} from "@mcode/protocol/client"
import { Agent } from "@mcode/schema/agent"
import { Artifact } from "@mcode/schema/artifact"
import { Automation } from "@mcode/schema/automation"
import { BlobStore } from "@mcode/schema/blob-store"
import { Command } from "@mcode/schema/command"
import { Config } from "@mcode/schema/config"
import { Credential } from "@mcode/schema/credential"
import { EnvSecret } from "@mcode/schema/env-secret"
import { Event } from "@mcode/schema/event"
import { EventLog } from "@mcode/schema/event-log"
import { FileDiff } from "@mcode/schema/file-diff"
import { FileSystem } from "@mcode/schema/filesystem"
import { Form } from "@mcode/schema/form"
import { Generate } from "@mcode/schema/generate"
import { Instruction } from "@mcode/schema/instruction"
import { InstructionEntry } from "@mcode/schema/instruction-entry"
import { Integration } from "@mcode/schema/integration"
import { Job } from "@mcode/schema/job"
import { Location } from "@mcode/schema/location"
import { Mcp } from "@mcode/schema/mcp"
import { Model } from "@mcode/schema/model"
import { Money } from "@mcode/schema/money"
import { Permission } from "@mcode/schema/permission"
import { PermissionSaved } from "@mcode/schema/permission-saved"
import { Plugin } from "@mcode/schema/plugin"
import { Project } from "@mcode/schema/project"
import { Worktree } from "@mcode/schema/worktree"
import { AgentAttachment, FileAttachment, Prompt, PromptMention } from "@mcode/schema/prompt"
import { PromptInput } from "@mcode/schema/prompt-input"
import { Provider } from "@mcode/schema/provider"
import { Pty } from "@mcode/schema/pty"
import { Push } from "@mcode/schema/push"
import { PtyTicket } from "@mcode/schema/pty-ticket"
import { Question } from "@mcode/schema/question"
import { Reference } from "@mcode/schema/reference"
import { AbsolutePath, RelativePath } from "@mcode/schema/schema"
import { Session } from "@mcode/schema/session"
import { SessionContextUsage } from "@mcode/schema/session-context-usage"
import { SessionMessage } from "@mcode/schema/session-message"
import { SessionInbox } from "@mcode/schema/session-inbox"
import { Shell } from "@mcode/schema/shell"
import { Skill } from "@mcode/schema/skill"
import { Snapshot } from "@mcode/schema/snapshot"
import { UsageLimits } from "@mcode/schema/usage-limits"
import { Vcs } from "@mcode/schema/vcs"
import { WebSearch } from "@mcode/schema/websearch"
import { Workspace } from "@mcode/schema/workspace"
import { Effect, Schema } from "effect"
import { fileURLToPath } from "url"

const promiseContract = compile(ClientApi, {
  groupNames,
  omitEndpoints: promiseOmitEndpoints,
  namespace: clientNamespace,
  aliases: deprecatedClientPaths,
})
const effectContract = compile(ClientApi, {
  groupNames,
  omitEndpoints: effectOmitEndpoints,
  namespace: clientNamespace,
  aliases: deprecatedClientPaths,
})
const effectTypeReferences = [
  ...namespaceTypes("Agent", "@mcode/schema/agent", Agent),
  ...namespaceTypes("Artifact", "@mcode/schema/artifact", Artifact),
  ...namespaceTypes("BlobStore", "@mcode/schema/blob-store", BlobStore),
  ...namespaceTypes("Automation", "@mcode/schema/automation", Automation),
  ...namespaceTypes("Command", "@mcode/schema/command", Command),
  ...namespaceTypes("Config", "@mcode/schema/config", Config),
  ...namespaceTypes("Credential", "@mcode/schema/credential", Credential),
  ...namespaceTypes("EnvSecret", "@mcode/schema/env-secret", EnvSecret),
  ...namespaceTypes("Event", "@mcode/schema/event", Event),
  ...namespaceTypes("EventLog", "@mcode/schema/event-log", EventLog),
  ...namespaceTypes("FileDiff", "@mcode/schema/file-diff", FileDiff),
  ...namespaceTypes("FileSystem", "@mcode/schema/filesystem", FileSystem),
  ...namespaceTypes("Form", "@mcode/schema/form", Form),
  ...namespaceTypes("Generate", "@mcode/schema/generate", Generate),
  ...namespaceTypes("Instruction", "@mcode/schema/instruction", Instruction),
  ...namespaceTypes("InstructionEntry", "@mcode/schema/instruction-entry", InstructionEntry),
  ...namespaceTypes("Integration", "@mcode/schema/integration", Integration),
  ...namespaceTypes("Job", "@mcode/schema/job", Job),
  typeReference("Location.PublicRef", "@mcode/schema/location", Location.PublicRef),
  typeReference("Location.PublicInfo", "@mcode/schema/location", Location.PublicInfo),
  ...namespaceTypes("Mcp", "@mcode/schema/mcp", Mcp),
  ...namespaceTypes("Model", "@mcode/schema/model", Model),
  ...namespaceTypes("Money", "@mcode/schema/money", Money),
  ...namespaceTypes("Permission", "@mcode/schema/permission", Permission),
  ...namespaceTypes("PermissionSaved", "@mcode/schema/permission-saved", PermissionSaved),
  ...namespaceTypes("Plugin", "@mcode/schema/plugin", Plugin),
  ...namespaceTypes("Project", "@mcode/schema/project", Project),
  ...namespaceTypes("Worktree", "@mcode/schema/worktree", Worktree),
  ...namespaceTypes("PromptInput", "@mcode/schema/prompt-input", PromptInput),
  ...namespaceTypes("Provider", "@mcode/schema/provider", Provider),
  ...namespaceTypes("Pty", "@mcode/schema/pty", Pty),
  ...namespaceTypes("Push", "@mcode/schema/push", Push),
  ...namespaceTypes("PtyTicket", "@mcode/schema/pty-ticket", PtyTicket),
  ...namespaceTypes("Question", "@mcode/schema/question", Question),
  ...namespaceTypes("Reference", "@mcode/schema/reference", Reference),
  ...namespaceTypes("Session", "@mcode/schema/session", Session),
  ...namespaceTypes("SessionContextUsage", "@mcode/schema/session-context-usage", SessionContextUsage),
  ...namespaceTypes("SessionMessage", "@mcode/schema/session-message", SessionMessage),
  ...namespaceTypes("SessionInbox", "@mcode/schema/session-inbox", SessionInbox),
  ...namespaceTypes("Shell", "@mcode/schema/shell", Shell),
  ...namespaceTypes("Skill", "@mcode/schema/skill", Skill),
  ...namespaceTypes("Snapshot", "@mcode/schema/snapshot", Snapshot),
  ...namespaceTypes("UsageLimits", "@mcode/schema/usage-limits", UsageLimits),
  ...namespaceTypes("Vcs", "@mcode/schema/vcs", Vcs),
  ...namespaceTypes("WebSearch", "@mcode/schema/websearch", WebSearch),
  ...namespaceTypes("Workspace", "@mcode/schema/workspace", Workspace),
  typeReference("Prompt", "@mcode/schema/prompt", Prompt),
  typeReference("PromptMention", "@mcode/schema/prompt", PromptMention),
  typeReference("FileAttachment", "@mcode/schema/prompt", FileAttachment),
  typeReference("AgentAttachment", "@mcode/schema/prompt", AgentAttachment),
  typeReference("AbsolutePath", "@mcode/schema/schema", AbsolutePath),
  typeReference("RelativePath", "@mcode/schema/schema", RelativePath),
]

await Effect.runPromise(
  Effect.all(
    [
      write(
        emitPromise(promiseContract, {
          mutableOutputs: true,
        }),
        fileURLToPath(new URL("../src/promise/generated", import.meta.url)),
      ),
      write(
        emitEffectImported(effectContract, {
          module: "../../contract",
          api: "ClientApi",
          shapeModule: "../api/api.js",
        }),
        fileURLToPath(new URL("../src/effect/generated", import.meta.url)),
      ),
      write(
        emitEffectShape(effectContract, {
          typeReferences: effectTypeReferences,
          outputTypes: {
            "event.subscribe": {
              name: "OpenCodeEvent",
              import: 'import type { OpenCodeEvent } from "@mcode/protocol/groups/event"',
            },
          },
        }),
        fileURLToPath(new URL("../src/effect/api", import.meta.url)),
      ),
    ],
    { concurrency: 3, discard: true },
  ).pipe(Effect.provide(NodeFileSystem.layer)),
)

function namespaceTypes(namespace: string, module: string, values: object) {
  return Object.entries(values).flatMap(([name, schema]) =>
    Schema.isSchema(schema) ? [typeReference(`${namespace}.${name}`, module, schema)] : [],
  )
}

function typeReference(name: string, module: string, schema: Schema.Top) {
  return {
    schema,
    name,
    import: `import type { ${name.split(".")[0]} } from ${JSON.stringify(module)}`,
  }
}
